// Lightweight passive usage tracker: intercepts ST chat-completion responses via res.clone(),
// records tokens / cache hits / speed / estimated cost in IndexedDB, and auto-deducts manual wallets.
import { host, onCleanup } from './host.js';
import { store } from './store.js';
import { st } from './st.js';
import { isActiveInST } from './sync.js';

const IDB_NAME = 'stapi_db';
const IDB_STORE = 'kv';
const KEY_RECORDS = 'usage_records_v1';
const MAX_RECORDS = 300;
const USD_TO_CNY = 7.2;

// Reference per-1M token pricing (fallback when user hasn't set custom unit prices).
const REF_PRICING = [
    [/deepseek-reasoner|deepseek-r1/i, { in: 4, cache: 1, out: 16, currency: 'CNY' }],
    [/deepseek/i, { in: 2, cache: 0.5, out: 8, currency: 'CNY' }],
    [/claude-.*opus/i, { in: 15, cache: 1.5, out: 75, currency: 'USD' }],
    [/claude-.*sonnet/i, { in: 3, cache: 0.3, out: 15, currency: 'USD' }],
    [/claude-.*haiku/i, { in: 0.8, cache: 0.08, out: 4, currency: 'USD' }],
    [/gemini-2\.5-pro|gemini-pro/i, { in: 1.25, cache: 0.31, out: 10, currency: 'USD' }],
    [/gemini-.*flash/i, { in: 0.15, cache: 0.04, out: 0.6, currency: 'USD' }],
    [/gpt-4o-mini|gpt-4\.1-mini|gpt-4\.1-nano/i, { in: 0.15, cache: 0.075, out: 0.6, currency: 'USD' }],
    [/gpt-4o|gpt-4\.1|gpt-5/i, { in: 2.5, cache: 1.25, out: 10, currency: 'USD' }],
    [/\bo1\b|\bo3\b|\bo4\b/i, { in: 10, cache: 2.5, out: 40, currency: 'USD' }],
    [/grok-3-mini/i, { in: 0.3, cache: 0.08, out: 0.5, currency: 'USD' }],
    [/grok/i, { in: 3, cache: 0.75, out: 15, currency: 'USD' }],
    [/kimi|moonshot/i, { in: 4, cache: 1, out: 16, currency: 'CNY' }],
    [/qwen/i, { in: 2, cache: 0.5, out: 6, currency: 'CNY' }],
    [/glm/i, { in: 1, cache: 0.25, out: 4, currency: 'CNY' }],
];

let records = [];
let loaded = false;
const listeners = new Set();

function emit() {
    for (const fn of listeners) {
        try { fn(); } catch {}
    }
}

function openDB() {
    return new Promise((resolve, reject) => {
        try {
            const idb = host.indexedDB || window.indexedDB;
            if (!idb) return reject(new Error('IndexedDB unavailable'));
            const req = idb.open(IDB_NAME, 1);
            req.onupgradeneeded = () => {
                if (!req.result.objectStoreNames.contains(IDB_STORE)) {
                    req.result.createObjectStore(IDB_STORE);
                }
            };
            req.onsuccess = () => resolve(req.result);
            req.onerror = () => reject(req.error);
        } catch (err) {
            reject(err);
        }
    });
}

async function loadRecords() {
    if (loaded) return records;
    loaded = true;
    try {
        const db = await openDB();
        const saved = await new Promise((resolve, reject) => {
            const tx = db.transaction(IDB_STORE, 'readonly');
            const req = tx.objectStore(IDB_STORE).get(KEY_RECORDS);
            req.onsuccess = () => resolve(req.result);
            req.onerror = () => reject(req.error);
        });
        if (Array.isArray(saved)) records = saved.slice(-MAX_RECORDS);
    } catch {}
    emit();
    return records;
}

async function saveRecords() {
    try {
        const db = await openDB();
        await new Promise((resolve, reject) => {
            const tx = db.transaction(IDB_STORE, 'readwrite');
            tx.objectStore(IDB_STORE).put(records.slice(-MAX_RECORDS), KEY_RECORDS);
            tx.oncomplete = () => resolve();
            tx.onerror = () => reject(tx.error);
        });
    } catch {}
}

export function estimatePrice(model, profile) {
    const mb = profile?.manualBalance;
    if (mb && (mb.inputPrice != null || mb.outputPrice != null)) {
        const inp = mb.inputPrice ?? 2;
        const out = mb.outputPrice ?? inp * 3;
        return { in: inp, cache: inp * 0.25, out, currency: mb.currency || 'CNY' };
    }
    const m = String(model || '');
    for (const [re, price] of REF_PRICING) {
        if (re.test(m)) return price;
    }
    return { in: 2, cache: 0.5, out: 8, currency: mb?.currency || 'CNY' };
}

function calcCost(inputTokens, cachedTokens, outputTokens, price) {
    const uncached = Math.max(0, inputTokens - cachedTokens);
    return (uncached * price.in + cachedTokens * price.cache + outputTokens * price.out) / 1e6;
}

function extractUsageFromObject(obj) {
    if (!obj || typeof obj !== 'object') return null;
    const u = obj.usage || obj.message?.usage || obj.usageMetadata;
    if (!u || typeof u !== 'object') return null;
    const input = Number(u.prompt_tokens ?? u.input_tokens ?? u.promptTokenCount ?? 0);
    const output = Number(u.completion_tokens ?? u.output_tokens ?? u.candidatesTokenCount ?? 0);
    const cached = Number(
        u.prompt_cache_hit_tokens
        ?? u.prompt_tokens_details?.cached_tokens
        ?? u.cache_read_input_tokens
        ?? u.cachedContentTokenCount
        ?? 0,
    );
    if (!(input > 0 || output > 0)) return null;
    return {
        input: Math.max(0, Math.round(input)),
        cached: Math.max(0, Math.min(Math.round(cached), Math.round(input))),
        output: Math.max(0, Math.round(output)),
        model: String(obj.model || obj.message?.model || '').trim(),
    };
}

function parseUsageFromText(text) {
    if (!text) return null;
    const trimmed = text.trim();
    if (trimmed.startsWith('{')) {
        try {
            const parsed = JSON.parse(trimmed);
            const hit = extractUsageFromObject(parsed);
            if (hit) return hit;
        } catch {}
    }
    // Parse SSE stream lines backwards so the final chunk with usage wins.
    const lines = text.split(/\r?\n/);
    let foundModel = '';
    for (let i = lines.length - 1; i >= 0; i--) {
        const line = lines[i].trim();
        if (!line.startsWith('data:')) continue;
        const payload = line.slice(5).trim();
        if (!payload || payload === '[DONE]') continue;
        try {
            const obj = JSON.parse(payload);
            if (!foundModel && obj.model) foundModel = String(obj.model);
            const hit = extractUsageFromObject(obj);
            if (hit) {
                if (!hit.model && foundModel) hit.model = foundModel;
                return hit;
            }
        } catch {}
    }
    return null;
}

function recordUsage({ input, cached, output, model, durationMs }) {
    const activeProfile = store.profiles.find(p => isActiveInST(p)) || null;
    const info = st.currentChannelInfo(activeProfile?.name || '');
    const finalModel = model || info.model || 'unknown';
    const price = estimatePrice(finalModel, activeProfile);
    const cost = calcCost(input, cached, output, price);
    const tokPerSec = durationMs > 120 && output > 0 ? +(output / (durationMs / 1000)).toFixed(1) : 0;

    const entry = {
        at: Date.now(),
        profileId: activeProfile?.id || '',
        channel: info.channel || '未连接',
        model: finalModel,
        input,
        cached,
        output,
        durationMs: Math.round(durationMs),
        tokPerSec,
        cost: +cost.toFixed(6),
        currency: price.currency,
    };

    records.push(entry);
    if (records.length > MAX_RECORDS) records = records.slice(-MAX_RECORDS);
    saveRecords();

    // Auto-deduct from manual wallet if configured on the active profile.
    if (activeProfile?.manualBalance && Number.isFinite(activeProfile.manualBalance.amount)) {
        const walletCur = activeProfile.manualBalance.currency || 'CNY';
        let delta = cost;
        if (price.currency === 'USD' && walletCur === 'CNY') delta = cost * USD_TO_CNY;
        else if (price.currency === 'CNY' && walletCur === 'USD') delta = cost / USD_TO_CNY;
        activeProfile.manualBalance.amount = Math.max(0, +(activeProfile.manualBalance.amount - delta).toFixed(4));
        activeProfile.manualBalance.updatedAt = Date.now();
        store.save();
    }

    emit();
}

function isGenerationRequest(input, init) {
    const method = String(init?.method || (input instanceof Request ? input.method : 'GET')).toUpperCase();
    if (method !== 'POST') return false;
    const url = typeof input === 'string' ? input : (input?.url || '');
    return /\/api\/backends\/chat-completions\/generate|\/chat\/completions(?:\?|$)/i.test(url);
}

export function initUsage() {
    loadRecords();
    const origFetch = host.fetch;
    if (typeof origFetch !== 'function') return;
    const wrappedFetch = function (input, init) {
        if (!isGenerationRequest(input, init)) {
            return origFetch.apply(this, arguments);
        }
        const startedAt = Date.now();
        const promise = origFetch.apply(this, arguments);
        promise.then(res => {
            if (!res || !res.ok || typeof res.clone !== 'function') return;
            const cloned = res.clone();
            cloned.text().then(text => {
                const parsed = parseUsageFromText(text);
                if (parsed) {
                    recordUsage({ ...parsed, durationMs: Date.now() - startedAt });
                }
            }).catch(() => {});
        }).catch(() => {});
        return promise;
    };
    host.fetch = wrappedFetch;
    onCleanup(() => {
        if (host.fetch === wrappedFetch) host.fetch = origFetch;
    });
}

export function onUsageChange(fn) {
    listeners.add(fn);
    return () => listeners.delete(fn);
}

export function clearUsageRecords() {
    records = [];
    saveRecords();
    emit();
}

export function formatTokens(n) {
    const v = Number(n) || 0;
    if (v >= 1e6) return `${(v / 1e6).toFixed(2)}M`;
    if (v >= 1e3) return `${(v / 1e3).toFixed(1)}K`;
    return String(Math.round(v));
}

export function formatCost(amount, currency = 'CNY') {
    const v = Number(amount) || 0;
    const sym = currency === 'USD' ? '$' : '¥';
    if (v === 0) return `${sym}0.00`;
    if (v < 0.01) return `${sym}${v.toFixed(4)}`;
    return `${sym}${v.toFixed(2)}`;
}

export function summarizeUsage(range = 'today') {
    const now = new Date();
    let since = 0;
    if (range === 'today') {
        since = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
    } else if (range === '7d') {
        since = Date.now() - 7 * 86400000;
    } else if (range === 'month') {
        since = new Date(now.getFullYear(), now.getMonth(), 1).getTime();
    }

    const filtered = since ? records.filter(r => r.at >= since) : records;
    let inputTokens = 0;
    let cachedTokens = 0;
    let outputTokens = 0;
    let speedSum = 0;
    let speedCount = 0;
    let costCny = 0;
    let costUsd = 0;
    const byChannelMap = new Map();

    for (const r of filtered) {
        inputTokens += r.input || 0;
        cachedTokens += r.cached || 0;
        outputTokens += r.output || 0;
        if (r.tokPerSec > 0) {
            speedSum += r.tokPerSec;
            speedCount++;
        }
        if (r.currency === 'USD') costUsd += r.cost || 0;
        else costCny += r.cost || 0;

        const key = r.profileId || r.channel || '未命名';
        const cur = byChannelMap.get(key) || {
            key,
            profileId: r.profileId || '',
            channel: r.channel || '未命名',
            count: 0,
            tokens: 0,
            costCny: 0,
            costUsd: 0,
        };
        cur.count++;
        cur.tokens += (r.input || 0) + (r.output || 0);
        if (r.currency === 'USD') cur.costUsd += r.cost || 0;
        else cur.costCny += r.cost || 0;
        byChannelMap.set(key, cur);
    }

    const totalTokens = inputTokens + outputTokens;
    const cacheRate = inputTokens > 0 ? Math.round((cachedTokens / inputTokens) * 100) : 0;
    const avgTokPerSec = speedCount > 0 ? +(speedSum / speedCount).toFixed(1) : 0;
    const byChannel = [...byChannelMap.values()].sort((a, b) => (b.costCny + b.costUsd * USD_TO_CNY) - (a.costCny + a.costUsd * USD_TO_CNY));

    return {
        count: filtered.length,
        inputTokens,
        cachedTokens,
        outputTokens,
        totalTokens,
        cacheRate,
        avgTokPerSec,
        costCny,
        costUsd,
        byChannel,
        recent: [...filtered].reverse().slice(0, 30),
    };
}
