// Lightweight passive usage tracker: streams res.clone().body to capture TTFT,
// reasoning/thinking tokens & hit rate, per-model breakdown, input/output cost,
// DeepSeek off-peak pricing, per-call wallets, and custom per-model pricing.
import { host, onCleanup } from './host.js';
import { store } from './store.js';
import { st } from './st.js';
import { isActiveInST } from './sync.js';

const IDB_NAME = 'stapi_db';
const IDB_STORE = 'kv';
const KEY_RECORDS = 'usage_records_v1';
const MAX_RECORDS = 400;
const USD_TO_CNY = 7.2;

export const USAGE_METRIC_DEFS = [
    { id: 'cost', label: '总消耗' },
    { id: 'tokens', label: '总 Token' },
    { id: 'cache', label: '缓存命中' },
    { id: 'speed', label: '平均速率' },
    { id: 'duration', label: '平均耗时' },
    { id: 'ttft', label: '首字速度' },
    { id: 'reasoning', label: '思维链 Token' },
    { id: 'reasoningHit', label: '思维链统计' },
    { id: 'inputCost', label: '输入费用' },
    { id: 'outputCost', label: '输出费用' },
];

export const DEFAULT_USAGE_METRICS = ['cost', 'tokens', 'cache', 'speed'];

// Built-in per-1M token reference pricing (CNY or USD).
const REF_PRICING = [
    // DeepSeek official standard (off-peak 00:30-08:30 Beijing time discount applied dynamically)
    [/deepseek-reasoner|deepseek-r1/i, { in: 4, cache: 1, out: 16, currency: 'CNY', dsDiscount: 0.25 }],
    [/deepseek-chat|deepseek-v3|deepseek/i, { in: 2, cache: 0.5, out: 8, currency: 'CNY', dsDiscount: 0.5 }],
    [/claude-.*opus/i, { in: 15, cache: 1.5, out: 75, currency: 'USD' }],
    [/claude-.*sonnet/i, { in: 3, cache: 0.3, out: 15, currency: 'USD' }],
    [/claude-.*haiku/i, { in: 0.8, cache: 0.08, out: 4, currency: 'USD' }],
    [/gemini-2\.5-pro|gemini-.*pro/i, { in: 1.25, cache: 0.31, out: 10, currency: 'USD' }],
    [/gemini-.*flash/i, { in: 0.15, cache: 0.04, out: 0.6, currency: 'USD' }],
    [/gpt-4o-mini|gpt-4\.1-mini|gpt-4\.1-nano|gpt-5-mini/i, { in: 0.15, cache: 0.075, out: 0.6, currency: 'USD' }],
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

/** Checks if current time is in DeepSeek off-peak window (00:30 - 08:30 UTC+8). */
function isDeepSeekOffPeak(ts = Date.now()) {
    const utcMin = (Math.floor(ts / 60000) + 8 * 60) % 1440;
    return utcMin >= 30 && utcMin < 510;
}

/** Parses custom per-model rules like "sonnet:3/15, deepseek-r1:4/16" */
function matchCustomModelPrice(model, rulesText, defaultCurrency) {
    if (!rulesText || !model) return null;
    const m = String(model).toLowerCase();
    const parts = String(rulesText).split(/[,;\n]+/).map(s => s.trim()).filter(Boolean);
    for (const part of parts) {
        const hit = part.match(/^([^:：]+)[:：]\s*([0-9.]+)\s*\/\s*([0-9.]+)(?:\s*\/\s*([0-9.]+))?$/);
        if (!hit) continue;
        const key = hit[1].trim().toLowerCase();
        if (!key || !m.includes(key)) continue;
        const inp = parseFloat(hit[2]);
        const out = parseFloat(hit[3]);
        const cache = hit[4] != null ? parseFloat(hit[4]) : inp * 0.25;
        if (Number.isFinite(inp) && Number.isFinite(out)) {
            return { in: inp, cache: Number.isFinite(cache) ? cache : inp * 0.25, out, currency: defaultCurrency };
        }
    }
    return null;
}

export function estimatePrice(model, profile, ts = Date.now()) {
    const mb = profile?.manualBalance;
    const baseCur = mb?.currency === 'USD' ? 'USD' : 'CNY';

    // 1. Per-model custom price rules on this profile win first.
    const customModel = matchCustomModelPrice(model, mb?.modelPrices, baseCur);
    if (customModel) return customModel;

    // 2. Profile-level custom input/output prices.
    if (mb && (mb.inputPrice != null || mb.outputPrice != null)) {
        const inp = mb.inputPrice ?? 2;
        const out = mb.outputPrice ?? inp * 3;
        return { in: inp, cache: inp * 0.25, out, currency: baseCur };
    }

    // 3. Built-in reference pricing table (with DeepSeek off-peak awareness for official endpoint).
    const m = String(model || '');
    const isOfficialDs = /api\.deepseek\.com/i.test(profile?.url || '');
    for (const [re, price] of REF_PRICING) {
        if (re.test(m)) {
            if (isOfficialDs && price.dsDiscount && isDeepSeekOffPeak(ts)) {
                return {
                    in: price.in * price.dsDiscount,
                    cache: price.cache * price.dsDiscount,
                    out: price.out * price.dsDiscount,
                    currency: price.currency,
                };
            }
            return { in: price.in, cache: price.cache, out: price.out, currency: price.currency };
        }
    }
    return { in: 2, cache: 0.5, out: 8, currency: baseCur };
}

function calcCostSplit(inputTokens, cachedTokens, outputTokens, price) {
    const uncached = Math.max(0, inputTokens - cachedTokens);
    const inputCost = (uncached * price.in + cachedTokens * price.cache) / 1e6;
    const outputCost = (outputTokens * price.out) / 1e6;
    return { inputCost, outputCost, totalCost: inputCost + outputCost };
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
    const reasoning = Number(
        u.completion_tokens_details?.reasoning_tokens
        ?? u.output_tokens_details?.reasoning_tokens
        ?? u.reasoning_tokens
        ?? u.thoughtsTokenCount
        ?? 0,
    );
    if (!(input > 0 || output > 0)) return null;
    return {
        input: Math.max(0, Math.round(input)),
        cached: Math.max(0, Math.min(Math.round(cached), Math.round(input))),
        output: Math.max(0, Math.round(output)),
        reasoning: Math.max(0, Math.round(reasoning)),
        model: String(obj.model || obj.message?.model || '').trim(),
    };
}

function detectReasoningInChunk(obj) {
    if (!obj || typeof obj !== 'object') return false;
    const delta = obj.choices?.[0]?.delta;
    const msg = obj.choices?.[0]?.message;
    if (delta?.reasoning_content || delta?.reasoning || msg?.reasoning_content || msg?.reasoning) return true;
    const text = delta?.content || msg?.content || obj.delta?.thinking || '';
    if (typeof text === 'string' && /<think>|<thinking>/i.test(text)) return true;
    if (obj.delta?.type === 'thinking_delta' || obj.content_block?.type === 'thinking') return true;
    return false;
}

function hasVisibleTokenInChunk(obj) {
    if (!obj || typeof obj !== 'object') return false;
    const delta = obj.choices?.[0]?.delta;
    if (delta && (delta.content || delta.reasoning_content || delta.reasoning)) return true;
    if (obj.delta?.text || obj.delta?.thinking) return true;
    if (obj.choices?.[0]?.message?.content) return true;
    return false;
}

/** Reads cloned response stream incrementally to capture accurate TTFT + reasoning + usage. */
async function inspectResponseStream(res, startedAt) {
    let ttftMs = 0;
    let sawReasoning = false;
    let foundModel = '';
    let finalUsage = null;
    let reasoningChars = 0;

    const processJson = obj => {
        if (!obj || typeof obj !== 'object') return;
        if (!foundModel && (obj.model || obj.message?.model)) {
            foundModel = String(obj.model || obj.message?.model).trim();
        }
        if (!ttftMs && hasVisibleTokenInChunk(obj)) {
            ttftMs = Math.max(1, Date.now() - startedAt);
        }
        if (detectReasoningInChunk(obj)) {
            sawReasoning = true;
            const rText = obj.choices?.[0]?.delta?.reasoning_content
                || obj.choices?.[0]?.delta?.reasoning
                || obj.choices?.[0]?.message?.reasoning_content
                || obj.delta?.thinking
                || '';
            if (typeof rText === 'string') reasoningChars += rText.length;
        }
        const u = extractUsageFromObject(obj);
        if (u) finalUsage = u;
    };

    const contentType = String(res.headers?.get?.('content-type') || '').toLowerCase();
    if (res.body && typeof res.body.getReader === 'function' && contentType.includes('event-stream')) {
        const reader = res.body.getReader();
        const decoder = new TextDecoder('utf-8');
        let buf = '';
        while (true) {
            const { value, done } = await reader.read();
            if (done) break;
            buf += decoder.decode(value, { stream: true });
            const lines = buf.split(/\r?\n/);
            buf = lines.pop() || '';
            for (const rawLine of lines) {
                const line = rawLine.trim();
                if (!line.startsWith('data:')) continue;
                const payload = line.slice(5).trim();
                if (!payload || payload === '[DONE]') continue;
                try { processJson(JSON.parse(payload)); } catch {}
            }
        }
        if (buf.trim().startsWith('data:')) {
            const payload = buf.trim().slice(5).trim();
            if (payload && payload !== '[DONE]') {
                try { processJson(JSON.parse(payload)); } catch {}
            }
        }
    } else {
        const text = await res.text();
        const trimmed = text.trim();
        if (trimmed.startsWith('{')) {
            try { processJson(JSON.parse(trimmed)); } catch {}
        } else {
            for (const rawLine of text.split(/\r?\n/)) {
                const line = rawLine.trim();
                if (!line.startsWith('data:')) continue;
                const payload = line.slice(5).trim();
                if (!payload || payload === '[DONE]') continue;
                try { processJson(JSON.parse(payload)); } catch {}
            }
        }
    }

    if (!finalUsage) return null;
    const durationMs = Math.max(1, Date.now() - startedAt);
    const reasoningTokens = finalUsage.reasoning || (sawReasoning && reasoningChars > 0 ? Math.max(1, Math.round(reasoningChars / 2.2)) : 0);
    return {
        input: finalUsage.input,
        cached: finalUsage.cached,
        output: finalUsage.output,
        reasoning: reasoningTokens,
        hasReasoning: sawReasoning || reasoningTokens > 0,
        model: finalUsage.model || foundModel,
        durationMs,
        ttftMs: ttftMs || durationMs,
    };
}

function recordUsage({ input, cached, output, reasoning, hasReasoning, model, durationMs, ttftMs }) {
    const now = Date.now();
    const activeProfile = store.profiles.find(p => isActiveInST(p)) || null;
    const info = st.currentChannelInfo(activeProfile?.name || '');
    const finalModel = model || info.model || 'unknown';
    const price = estimatePrice(finalModel, activeProfile, now);
    const { inputCost, outputCost, totalCost } = calcCostSplit(input, cached, output, price);
    const genSec = Math.max(0.1, (durationMs - Math.min(ttftMs || 0, durationMs * 0.85)) / 1000);
    const tokPerSec = output > 0 ? +(output / genSec).toFixed(1) : 0;

    const entry = {
        at: now,
        profileId: activeProfile?.id || '',
        channel: info.channel || '未连接',
        model: finalModel,
        input,
        cached,
        output,
        reasoning: reasoning || 0,
        hasReasoning: !!hasReasoning,
        durationMs: Math.round(durationMs),
        ttftMs: Math.round(ttftMs || 0),
        tokPerSec,
        inputCost: +inputCost.toFixed(6),
        outputCost: +outputCost.toFixed(6),
        cost: +totalCost.toFixed(6),
        currency: price.currency,
    };

    records.push(entry);
    if (records.length > MAX_RECORDS) records = records.slice(-MAX_RECORDS);
    saveRecords();

    // Auto-deduct from manual wallet (supports CNY, USD, and per-call CALLS!).
    if (activeProfile?.manualBalance && Number.isFinite(activeProfile.manualBalance.amount)) {
        const walletCur = activeProfile.manualBalance.currency || 'CNY';
        if (walletCur === 'CALLS') {
            activeProfile.manualBalance.amount = Math.max(0, Math.round(activeProfile.manualBalance.amount - 1));
        } else {
            let delta = totalCost;
            if (price.currency === 'USD' && walletCur === 'CNY') delta = totalCost * USD_TO_CNY;
            else if (price.currency === 'CNY' && walletCur === 'USD') delta = totalCost / USD_TO_CNY;
            activeProfile.manualBalance.amount = Math.max(0, +(activeProfile.manualBalance.amount - delta).toFixed(4));
        }
        activeProfile.manualBalance.updatedAt = now;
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
            inspectResponseStream(res.clone(), startedAt)
                .then(parsed => { if (parsed) recordUsage(parsed); })
                .catch(() => {});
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
    if (currency === 'CALLS') return `${Math.round(v)} 次`;
    const sym = currency === 'USD' ? '$' : '¥';
    if (v === 0) return `${sym}0.00`;
    if (v < 0.01) return `${sym}${v.toFixed(4)}`;
    return `${sym}${v.toFixed(2)}`;
}

export function formatMixedCost(cny, usd) {
    if (cny > 0 && usd > 0) return `${formatCost(cny, 'CNY')} + ${formatCost(usd, 'USD')}`;
    if (usd > 0) return formatCost(usd, 'USD');
    return formatCost(cny, 'CNY');
}

export function summarizeUsage(range = 'today', modelFilter = '') {
    const now = new Date();
    let since = 0;
    if (range === 'today') {
        since = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
    } else if (range === '7d') {
        since = Date.now() - 7 * 86400000;
    } else if (range === 'month') {
        since = new Date(now.getFullYear(), now.getMonth(), 1).getTime();
    }

    const isLast = range === 'last';
    const cleanFilter = String(modelFilter || '').trim();
    const availableModels = [];
    const seenModels = new Set();
    for (let i = records.length - 1; i >= 0; i--) {
        const m = records[i]?.model;
        if (m && !seenModels.has(m)) {
            seenModels.add(m);
            availableModels.push(m);
        }
    }

    const rangePool = since ? records.filter(r => r.at >= since) : records;
    const modelPool = cleanFilter ? rangePool.filter(r => (r.model || 'unknown') === cleanFilter) : rangePool;
    const filtered = isLast ? (modelPool.length ? [modelPool[modelPool.length - 1]] : []) : modelPool;
    const byModelSource = isLast ? records : rangePool;
    let inputTokens = 0;
    let cachedTokens = 0;
    let outputTokens = 0;
    let reasoningTokens = 0;
    let reasoningHits = 0;
    let reasoningMisses = 0;
    let speedSum = 0;
    let speedCount = 0;
    let durSum = 0;
    let durCount = 0;
    let ttftSum = 0;
    let ttftCount = 0;
    let costCny = 0;
    let costUsd = 0;
    let inputCostCny = 0;
    let inputCostUsd = 0;
    let outputCostCny = 0;
    let outputCostUsd = 0;
    const byChannelMap = new Map();
    const byModelMap = new Map();

    for (const r of filtered) {
        inputTokens += r.input || 0;
        cachedTokens += r.cached || 0;
        outputTokens += r.output || 0;
        reasoningTokens += r.reasoning || 0;
        if (r.hasReasoning || (r.reasoning || 0) > 0) reasoningHits++;
        else reasoningMisses++;

        if (r.tokPerSec > 0) { speedSum += r.tokPerSec; speedCount++; }
        if (r.durationMs > 0) { durSum += r.durationMs; durCount++; }
        if (r.ttftMs > 0) { ttftSum += r.ttftMs; ttftCount++; }

        const inC = r.inputCost != null ? r.inputCost : (r.cost || 0) * 0.4;
        const outC = r.outputCost != null ? r.outputCost : (r.cost || 0) * 0.6;
        if (r.currency === 'USD') {
            costUsd += r.cost || 0;
            inputCostUsd += inC;
            outputCostUsd += outC;
        } else {
            costCny += r.cost || 0;
            inputCostCny += inC;
            outputCostCny += outC;
        }

        // Per-channel aggregation
        const chKey = r.profileId || r.channel || '未命名';
        const curCh = byChannelMap.get(chKey) || {
            key: chKey,
            profileId: r.profileId || '',
            channel: r.channel || '未命名',
            count: 0,
            tokens: 0,
            costCny: 0,
            costUsd: 0,
        };
        curCh.count++;
        curCh.tokens += (r.input || 0) + (r.output || 0);
        if (r.currency === 'USD') curCh.costUsd += r.cost || 0;
        else curCh.costCny += r.cost || 0;
        byChannelMap.set(chKey, curCh);
    }

    for (const r of byModelSource) {
        // Per-model aggregation
        const mKey = r.model || 'unknown';
        const curM = byModelMap.get(mKey) || {
            model: mKey,
            count: 0,
            inputTokens: 0,
            cachedTokens: 0,
            outputTokens: 0,
            reasoningTokens: 0,
            reasoningHits: 0,
            speedSum: 0,
            speedCount: 0,
            durSum: 0,
            durCount: 0,
            costCny: 0,
            costUsd: 0,
        };
        curM.count++;
        curM.inputTokens += r.input || 0;
        curM.cachedTokens += r.cached || 0;
        curM.outputTokens += r.output || 0;
        curM.reasoningTokens += r.reasoning || 0;
        if (r.hasReasoning || (r.reasoning || 0) > 0) curM.reasoningHits++;
        if (r.tokPerSec > 0) { curM.speedSum += r.tokPerSec; curM.speedCount++; }
        if (r.durationMs > 0) { curM.durSum += r.durationMs; curM.durCount++; }
        if (r.currency === 'USD') curM.costUsd += r.cost || 0;
        else curM.costCny += r.cost || 0;
        byModelMap.set(mKey, curM);
    }

    const totalTokens = inputTokens + outputTokens;
    const cacheRate = inputTokens > 0 ? Math.round((cachedTokens / inputTokens) * 100) : 0;
    const avgTokPerSec = speedCount > 0 ? +(speedSum / speedCount).toFixed(1) : 0;
    const avgDurationSec = durCount > 0 ? +(durSum / durCount / 1000).toFixed(1) : 0;
    const avgTtftSec = ttftCount > 0 ? +(ttftSum / ttftCount / 1000).toFixed(2) : 0;

    const byChannel = [...byChannelMap.values()].sort((a, b) => (b.costCny + b.costUsd * USD_TO_CNY) - (a.costCny + a.costUsd * USD_TO_CNY));
    const byModel = [...byModelMap.values()]
        .map(m => ({
            ...m,
            totalTokens: m.inputTokens + m.outputTokens,
            cacheRate: m.inputTokens > 0 ? Math.round((m.cachedTokens / m.inputTokens) * 100) : 0,
            avgTokPerSec: m.speedCount > 0 ? +(m.speedSum / m.speedCount).toFixed(1) : 0,
            avgDurationSec: m.durCount > 0 ? +(m.durSum / m.durCount / 1000).toFixed(1) : 0,
        }))
        .sort((a, b) => (b.costCny + b.costUsd * USD_TO_CNY) - (a.costCny + a.costUsd * USD_TO_CNY) || b.count - a.count);

    return {
        isLast,
        lastRecord: filtered.length ? filtered[filtered.length - 1] : null,
        availableModels,
        count: filtered.length,
        inputTokens,
        cachedTokens,
        outputTokens,
        reasoningTokens,
        reasoningHits,
        reasoningMisses,
        totalTokens,
        cacheRate,
        avgTokPerSec,
        avgDurationSec,
        avgTtftSec,
        costCny,
        costUsd,
        inputCostCny,
        inputCostUsd,
        outputCostCny,
        outputCostUsd,
        byChannel,
        byModel,
        recent: [...filtered].reverse().slice(0, 30),
    };
}
