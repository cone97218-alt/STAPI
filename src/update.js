// STAPI Remote Hot-Reload Engine (IndexedDB primary cache + SHA-pinned multi-CDN race).
import { host, RUNTIME_KEY } from './host.js';

export const REPO_OWNER = 'cone97218-alt';
export const REPO_NAME = 'STAPI';
export const REPO = `${REPO_OWNER}/${REPO_NAME}`;
export const BRANCH = 'main';
export const BUNDLE_PATH = 'dist/stapi.bundle.js';
export const VERSION_PATH = 'dist/version.json';

const IDB_NAME = 'stapi_db';
const IDB_STORE = 'kv';
const KEY_CODE = 'loader_bundle_code';
const KEY_HASH = 'loader_bundle_hash';
const LS_HASH_KEY = 'stapi_loader_hash';

const META = (typeof globalThis !== 'undefined' && globalThis.__STAPI_META__) || {
    version: '1.0.0',
    buildHash: 'dev',
    buildTime: '',
};

let state = {
    local: META.version || '1.0.0',
    buildHash: META.buildHash || 'dev',
    remote: '',
    remoteHash: '',
    updatable: false,
    busy: false,
    checked: false,
    deferred: false,
    error: '',
};

let reloadInFlight = false;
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

async function idbSet(key, val) {
    try {
        const db = await openDB();
        await new Promise((resolve, reject) => {
            const tx = db.transaction(IDB_STORE, 'readwrite');
            tx.objectStore(IDB_STORE).put(val, key);
            tx.oncomplete = () => resolve();
            tx.onerror = () => reject(tx.error);
        });
    } catch {}
}

// Pure Promise timeout race (no cross-iframe AbortSignal).
function fetchText(url, timeoutMs = 6500) {
    return new Promise((resolve, reject) => {
        let done = false;
        const timer = host.setTimeout(() => {
            if (done) return;
            done = true;
            reject(new Error('请求超时'));
        }, timeoutMs);
        host.fetch(url, { cache: 'no-store' })
            .then(res => {
                if (!res.ok) throw new Error(`HTTP ${res.status}`);
                return res.text();
            })
            .then(text => {
                if (done) return;
                done = true;
                host.clearTimeout(timer);
                resolve(text);
            })
            .catch(err => {
                if (done) return;
                done = true;
                host.clearTimeout(timer);
                reject(err);
            });
    });
}

function firstFulfilled(promises) {
    return new Promise((resolve, reject) => {
        let pending = promises.length;
        let firstErr = null;
        if (!pending) return reject(new Error('empty'));
        promises.forEach(p => {
            Promise.resolve(p).then(resolve, err => {
                if (!firstErr) firstErr = err;
                pending -= 1;
                if (pending === 0) reject(firstErr || new Error('所有镜像节点均不可用'));
            });
        });
    });
}

async function resolveSha() {
    try {
        const raw = await fetchText(`https://api.github.com/repos/${REPO}/commits/${BRANCH}?t=${Date.now()}`, 4000);
        const json = JSON.parse(raw);
        if (json && typeof json.sha === 'string' && json.sha.length >= 7) return json.sha;
    } catch {}
    return null;
}

function cdnUrls(relPath, ref) {
    const bust = ref === BRANCH ? `?t=${Date.now()}` : '';
    return [
        `https://fastly.jsdelivr.net/gh/${REPO}@${ref}/${relPath}${bust}`,
        `https://gcore.jsdelivr.net/gh/${REPO}@${ref}/${relPath}${bust}`,
        `https://testingcf.jsdelivr.net/gh/${REPO}@${ref}/${relPath}${bust}`,
        `https://cdn.jsdelivr.net/gh/${REPO}@${ref}/${relPath}${bust}`,
        `https://raw.githubusercontent.com/${REPO}/${ref}/${relPath}${bust}`,
    ];
}

async function fetchRemote(relPath, sha) {
    if (sha) {
        return firstFulfilled(cdnUrls(relPath, sha).map(u => fetchText(u, 6500)));
    }
    try {
        return await fetchText(
            `https://raw.githubusercontent.com/${REPO}/${BRANCH}/${relPath}?t=${Date.now()}`,
            4500,
        );
    } catch {
        host.fetch(`https://purge.jsdelivr.net/gh/${REPO}@${BRANCH}/${relPath}`).catch(() => {});
        return firstFulfilled(cdnUrls(relPath, BRANCH).slice(0, 4).map(u => fetchText(u, 6500)));
    }
}

function bundleBuildHash(code) {
    const head = String(code || '').slice(0, 320);
    const m = /STAPI Bundle[^\n]*\|\s*build\s+([0-9a-f]{6,40})/i.exec(head);
    return m ? m[1].toLowerCase() : '';
}

export function updateState() {
    return { ...state };
}

export function onUpdateState(fn) {
    listeners.add(fn);
    return () => listeners.delete(fn);
}

export function updateBadges() {
    // Keep menu entry clean ("API") with an optional subtle dot when an update is available.
    const item = host.document.getElementById('avm_menu_entry');
    if (item) item.classList.toggle('is-updatable', !!state.updatable);
}

export function initUpdates() {
    // Background silent check shortly after startup; never blocks UI.
    host.setTimeout(() => {
        checkForUpdates({ silent: true }).catch(() => {});
    }, 3500);
}

export async function checkForUpdates({ silent = false } = {}) {
    if (state.busy) return updateState();
    state = { ...state, busy: true, error: '' };
    emit();
    try {
        const sha = await resolveSha();
        const verRaw = await fetchRemote(VERSION_PATH, sha);
        const ver = JSON.parse(verRaw);
        const remoteHash = String(ver?.buildHash || '').toLowerCase();
        const remoteVer = String(ver?.version || '');
        const localHash = String(state.buildHash || '').toLowerCase();
        const updatable = !!(remoteHash && localHash && localHash !== 'dev' && remoteHash !== localHash);
        state = {
            ...state,
            busy: false,
            checked: true,
            deferred: false,
            remote: remoteVer ? `${remoteVer}+${remoteHash.slice(0, 7)}` : remoteHash.slice(0, 7),
            remoteHash,
            updatable,
            error: '',
        };
        updateBadges();
        emit();
        return updateState();
    } catch (err) {
        state = {
            ...state,
            busy: false,
            checked: !silent,
            deferred: silent,
            error: silent ? '' : (err?.message || String(err)),
        };
        emit();
        return updateState();
    }
}

export async function reloadNow({ silentIfSame = false } = {}) {
    if (reloadInFlight) return false;
    reloadInFlight = true;
    state = { ...state, busy: true, error: '' };
    emit();
    try {
        const sha = await resolveSha();
        const verRaw = await fetchRemote(VERSION_PATH, sha);
        const ver = JSON.parse(verRaw);
        const remoteHash = String(ver?.buildHash || '').toLowerCase();
        const localHash = String(state.buildHash || '').toLowerCase();

        if (silentIfSame && remoteHash && localHash && remoteHash === localHash) {
            state = { ...state, busy: false, checked: true, updatable: false, remoteHash };
            emit();
            return false;
        }

        const code = await fetchRemote(BUNDLE_PATH, sha);
        if (!code || code.length < 200 || !code.includes('STAPI Bundle')) {
            throw new Error('远端脚本内容异常');
        }
        const actualHash = bundleBuildHash(code);
        if (remoteHash && actualHash && actualHash !== remoteHash) {
            throw new Error(`版本校验不一致 (${actualHash} ≠ ${remoteHash})`);
        }

        const finalHash = actualHash || remoteHash;
        const prevHash = localHash;
        const wasOpen = !!host[RUNTIME_KEY]?.getState?.()?.wasOpen;

        // Persist cache asynchronously (never block execution on storage quota).
        idbSet(KEY_CODE, code).catch(() => {});
        idbSet(KEY_HASH, finalHash).catch(() => {});
        try { host.localStorage?.setItem(LS_HASH_KEY, finalHash); } catch {}

        // Clean up old runtime and execute the fresh bundle in-place.
        host.__STAPI_RESTORE_OPEN__ = wasOpen;
        const fn = new Function(code);
        fn();

        if (prevHash && finalHash && prevHash !== finalHash) {
            host.toastr?.success?.(`热更新完成：${prevHash.slice(0, 7)} → ${finalHash.slice(0, 7)}`, 'STAPI', { timeOut: 2600 });
        } else {
            host.toastr?.success?.(`已重新加载最新版本 (${finalHash.slice(0, 7) || state.local})`, 'STAPI', { timeOut: 2000 });
        }
        return true;
    } catch (err) {
        const msg = err?.message || String(err);
        state = { ...state, busy: false, error: msg };
        emit();
        host.toastr?.error?.(`热更新失败：${msg}`, 'STAPI');
        return false;
    } finally {
        reloadInFlight = false;
    }
}

export async function runUpdate() {
    return reloadNow({ silentIfSame: false });
}

export function showChangelog() {
    const url = `https://github.com/${REPO}/commits/${BRANCH}`;
    try { host.open(url, '_blank', 'noopener'); } catch {}
}
