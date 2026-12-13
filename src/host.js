// Tavern Helper (iframe) host bridge, CSS injection, and idempotent cleanup lifecycle.
import styleCss from '../style.css';

export const RUNTIME_KEY = Symbol.for('stapi-runtime');
export const STYLE_ID = 'stapi-style';

export const host = (typeof globalThis !== 'undefined' && globalThis.__STAPI_HOST__)
    || (typeof window !== 'undefined' ? (window.parent && window.parent !== window ? window.parent : window) : globalThis);

export const doc = host.document;

export const hostAbort = new (host.AbortController || AbortController)();
export const hostSignal = hostAbort.signal;

const cleanups = [];
let cleaned = false;

export function onCleanup(fn) {
    if (typeof fn === 'function') cleanups.push(fn);
}

/** Dynamically imports a SillyTavern host ESM module (e.g. '/scripts/secrets.js'). */
export function hostImport(path) {
    try {
        const importer = host.Function('p', 'return import(new URL(p, location.href).href)');
        return importer(path);
    } catch (err) {
        return Promise.reject(err);
    }
}

export function getStyleCss() {
    return styleCss;
}

export function injectHostStyles() {
    let el = doc.getElementById(STYLE_ID);
    if (!el) {
        el = doc.createElement('style');
        el.id = STYLE_ID;
        doc.head.append(el);
    }
    el.textContent = styleCss;
    onCleanup(() => {
        try { doc.getElementById(STYLE_ID)?.remove(); } catch {}
    });
}

export function runCleanup() {
    if (cleaned) return;
    cleaned = true;
    try { hostAbort.abort(); } catch {}
    for (let i = cleanups.length - 1; i >= 0; i--) {
        try { cleanups[i](); } catch (err) { console.warn('[STAPI] cleanup error', err); }
    }
    cleanups.length = 0;
}

export function registerRuntime(api = {}) {
    let prevState = null;
    try {
        const prev = host[RUNTIME_KEY];
        if (prev && typeof prev.cleanup === 'function') {
            prevState = typeof prev.getState === 'function' ? prev.getState() : null;
            prev.cleanup();
        }
    } catch (err) {
        console.warn('[STAPI] previous runtime cleanup failed', err);
    }
    const runtime = {
        ...api,
        cleanup: runCleanup,
    };
    host[RUNTIME_KEY] = runtime;
    return prevState;
}
