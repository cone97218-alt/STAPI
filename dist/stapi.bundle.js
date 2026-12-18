// STAPI Bundle | build b021d91d28 | v1.2.0 | 2026-12-18T12:25:27.759Z
// Repo: https://github.com/cone97218-alt/STAPI
(function (__iframeWindow) {
  'use strict';
  const __host = (__iframeWindow.parent && __iframeWindow.parent !== __iframeWindow)
    ? __iframeWindow.parent
    : __iframeWindow;

  __host.__STAPI_HOST__ = __host;
  __host.__STAPI_META__ = {"version":"1.2.0","buildHash":"b021d91d28","buildTime":"2026-12-18T12:25:27.759Z"};

  if (__iframeWindow !== __host) {
    try {
      __iframeWindow.addEventListener('unload', function () {
        try { __host[Symbol.for('stapi-runtime')]?.cleanup?.(); } catch {}
      }, { once: true });
    } catch {}
  }

  // Bind browser globals inside this bundle to the SillyTavern host window.
  const window = __host;
  const globalThis = __host;
  const document = __host.document;
  const location = __host.location;
  const localStorage = __host.localStorage;
  const sessionStorage = __host.sessionStorage;
  const navigator = __host.navigator;
  const fetch = __host.fetch.bind(__host);
  const getComputedStyle = __host.getComputedStyle.bind(__host);
  const matchMedia = __host.matchMedia.bind(__host);
  const requestAnimationFrame = __host.requestAnimationFrame.bind(__host);
  const cancelAnimationFrame = __host.cancelAnimationFrame.bind(__host);
  const setTimeout = __host.setTimeout.bind(__host);
  const clearTimeout = __host.clearTimeout.bind(__host);
  const setInterval = __host.setInterval.bind(__host);
  const clearInterval = __host.clearInterval.bind(__host);
  const MutationObserver = __host.MutationObserver;
  const ResizeObserver = __host.ResizeObserver;
  const AbortController = __host.AbortController;
  const Event = __host.Event;
  const CustomEvent = __host.CustomEvent;
  const Option = __host.Option;
  const Element = __host.Element;
  const HTMLElement = __host.HTMLElement;
  const HTMLInputElement = __host.HTMLInputElement;
  const HTMLTextAreaElement = __host.HTMLTextAreaElement;
  const HTMLSelectElement = __host.HTMLSelectElement;
  const HTMLDialogElement = __host.HTMLDialogElement;
  const Node = __host.Node;
  const CSS = __host.CSS;
  const SillyTavern = __host.SillyTavern;
  const jQuery = __host.jQuery;
  const toastr = __host.toastr;

(() => {
  // style.css
  var style_default = `/* API 管理器 · API Vault. Theme tokens inherit into independently mounted surfaces. */\r
\r
:root[data-avm-theme="light"] {\r
    --avm-theme-scheme: light;\r
    --avm-theme-bg: #f8fafc;\r
    --avm-theme-fg: #1d293d;\r
    --avm-theme-muted: #4d5d74;\r
    --avm-theme-faint: #e4ebf5;\r
    --avm-theme-line: #ccd8e8;\r
    --avm-theme-surface: #edf2f8;\r
    --avm-theme-input: #fff;\r
    --avm-theme-accent: #3656af;\r
    --avm-theme-accent-soft: #dce6fc;\r
    --avm-theme-primary-hover: #28468f;\r
    --avm-theme-ok: #197044;\r
    --avm-theme-warn: #865100;\r
    --avm-theme-danger: #a92d39;\r
    --avm-theme-shadow: 0 18px 50px #1d365536, 0 2px 8px #1d36551a;\r
}\r
\r
:root[data-avm-theme="dark"] {\r
    --avm-theme-scheme: dark;\r
    --avm-theme-bg: #151c29;\r
    --avm-theme-fg: #edf1fa;\r
    --avm-theme-muted: #aebad0;\r
    --avm-theme-faint: #29354a;\r
    --avm-theme-line: #3a4861;\r
    --avm-theme-surface: #202b3e;\r
    --avm-theme-input: #192334;\r
    --avm-theme-accent: #a9bcff;\r
    --avm-theme-accent-soft: #303d60;\r
    --avm-theme-accent-ink: #131e38;\r
    --avm-theme-primary-hover: #c4d0ff;\r
    --avm-theme-ok: #83d8aa;\r
    --avm-theme-warn: #efbe6d;\r
    --avm-theme-danger: #ff9d9b;\r
    --avm-theme-danger-ink: #31171c;\r
}\r
\r
:root:is([data-avm-theme="light"], [data-avm-theme="dark"]) {\r
    --avm-theme-filter: none;\r
    --avm-theme-text-shadow: none;\r
}\r
\r
.avm-root {\r
    --avm-fg: var(--avm-theme-fg, var(--SmartThemeBodyColor, #e8e6e3));\r
    --avm-muted: var(--avm-theme-muted, color-mix(in srgb, var(--avm-fg) 58%, transparent));\r
    --avm-faint: var(--avm-theme-faint, color-mix(in srgb, var(--avm-fg) 10%, transparent));\r
    --avm-line: var(--avm-theme-line, color-mix(in srgb, var(--avm-fg) 14%, transparent));\r
    --avm-bg: var(--avm-theme-bg, var(--SmartThemeBlurTintColor, rgba(23, 23, 28, 0.92)));\r
    --avm-surface: var(--avm-theme-surface, color-mix(in srgb, var(--avm-fg) 5%, transparent));\r
    --avm-input-bg: var(--avm-theme-input, color-mix(in srgb, var(--avm-fg) 4%, transparent));\r
    --avm-accent: var(--avm-theme-accent, var(--SmartThemeQuoteColor, #8b9cff));\r
    --avm-primary-hover: var(--avm-theme-primary-hover, color-mix(in srgb, var(--avm-accent) 85%, #fff));\r
    --avm-accent-soft: var(--avm-theme-accent-soft, color-mix(in srgb, var(--avm-accent) 18%, transparent));\r
    --avm-accent-ink: var(--avm-theme-accent-ink, #fff);\r
    --avm-ok: var(--avm-theme-ok, #8fa696);\r
    --avm-warn: var(--avm-theme-warn, #c4ab8c);\r
    --avm-danger: var(--avm-theme-danger, #c28d8d);\r
    --avm-radius: 12px;\r
    --avm-shadow: var(--avm-theme-shadow, 0 18px 50px rgba(0, 0, 0, 0.45), 0 2px 8px rgba(0, 0, 0, 0.25));\r
    font-family: var(--mainFontFamily, inherit);\r
    color-scheme: var(--avm-theme-scheme, inherit);\r
    color: var(--avm-fg);\r
    text-shadow: var(--avm-theme-text-shadow, inherit);\r
    box-sizing: border-box;\r
}\r
\r
.avm-root *,\r
.avm-root *::before,\r
.avm-root *::after {\r
    box-sizing: border-box;\r
}\r
\r
/* Older Android browsers / WebViews (Chrome < 111) have no color-mix(); plain approximations. */\r
@supports not (color: color-mix(in srgb, red 50%, blue)) {\r
    .avm-root {\r
        --avm-muted: var(--avm-theme-muted, rgba(160, 160, 160, 0.9));\r
        --avm-faint: var(--avm-theme-faint, rgba(128, 128, 128, 0.16));\r
        --avm-line: var(--avm-theme-line, rgba(128, 128, 128, 0.28));\r
        --avm-surface: var(--avm-theme-surface, rgba(128, 128, 128, 0.08));\r
        --avm-input-bg: var(--avm-theme-input, rgba(128, 128, 128, 0.05));\r
        --avm-primary-hover: var(--avm-theme-primary-hover, var(--avm-accent));\r
        --avm-accent-soft: var(--avm-theme-accent-soft, rgba(139, 156, 255, 0.2));\r
    }\r
}\r
\r
/* ---------- side panel ---------- */\r
\r
dialog.avm-capture-layer[open] {\r
    position: fixed;\r
    inset: 0;\r
    width: 100vw;\r
    height: 100vh;\r
    height: 100dvh;\r
    max-width: none;\r
    max-height: none;\r
    margin: 0;\r
    padding: 16px;\r
    border: 0;\r
    display: grid;\r
    place-items: center;\r
    background: rgba(10, 17, 29, .45);\r
    color: var(--avm-fg);\r
    z-index: 2147483647;\r
}\r
.avm-capture-layer::backdrop { background: transparent; }\r
.avm-capture-card {\r
    width: 100%;\r
    max-width: 410px;\r
    max-height: 100%;\r
    min-height: 0;\r
    display: flex;\r
    flex-direction: column;\r
    gap: 14px;\r
    padding: 22px;\r
    border: 1px solid var(--avm-line);\r
    border-radius: 18px;\r
    background: var(--avm-bg);\r
    box-shadow: var(--avm-shadow);\r
    text-align: left;\r
    overflow-y: auto;\r
}\r
.avm-capture-card header, .avm-capture-card footer, .avm-capture-list label { display: flex; align-items: center; gap: 12px; }\r
.avm-capture-mark { display: grid; place-items: center; flex: 0 0 42px; height: 42px; border-radius: 12px; background: var(--avm-accent-soft); color: var(--avm-accent); }\r
.avm-capture-card small { display: block; color: var(--avm-muted); font-size: 13px; }\r
.avm-capture-card h2 { margin: 2px 0 0; font-size: 21px; color: inherit; }\r
.avm-capture-card p { margin: 0; font-size: 15px; }\r
.avm-capture-list { min-height: 0; overflow-y: auto; overscroll-behavior: contain; }\r
.avm-capture-list label { padding: 10px 12px; background: var(--avm-surface); border: 1px solid var(--avm-line); border-radius: 9px; overflow-wrap: anywhere; }\r
.avm-capture-list label + label { margin-top: 5px; }\r
.avm-capture-list input { flex: 0 0 auto; }\r
.avm-capture-card footer { justify-content: flex-end; }\r
.avm-capture-card footer .avm-btn { min-width: 80px; min-height: 44px; justify-content: center; }\r
.avm-capture-card [hidden] { display: none; }\r
\r
.avm-panel-layer {\r
    position: fixed;\r
    inset: 0;\r
    width: 100%;\r
    height: 100%;\r
    max-width: none;\r
    max-height: none;\r
    margin: 0;\r
    padding: 0;\r
    border: 0;\r
    background: transparent;\r
    overflow: visible;\r
    pointer-events: none;\r
}\r
\r
.avm-panel-layer::backdrop { background: transparent; }\r
.avm-panel-layer > .avm-panel,\r
.avm-panel-layer > .avm-panel-backdrop { pointer-events: auto; }\r
\r
/* Themes (美化) often style every <dialog> or <aside>: centred boxes, fade-out animations, opacity 0.\r
   On this layer that hid the panel while its dark backdrop stayed. verifyMobileLayer() moves the panel out\r
   when it notices; pinning the open layer here keeps it from being hidden in the first place, including\r
   by animations, which finish after that check has already passed. */\r
dialog.avm-root.avm-panel-layer[open] {\r
    display: block !important;\r
    position: fixed !important;\r
    inset: 0 !important;\r
    top: 0 !important;\r
    left: 0 !important;\r
    right: 0 !important;\r
    bottom: 0 !important;\r
    width: 100% !important;\r
    height: 100% !important;\r
    max-width: none !important;\r
    max-height: none !important;\r
    margin: 0 !important;\r
    padding: 0 !important;\r
    border: 0 !important;\r
    background: transparent !important;\r
    opacity: 1 !important;\r
    visibility: visible !important;\r
    transform: none !important;\r
    filter: none !important;\r
    animation: none !important;\r
    overflow: visible !important;\r
}\r
\r
aside.avm-root.avm-panel.is-open {\r
    display: flex !important;\r
    visibility: visible !important;\r
    opacity: 1 !important;\r
    animation: none !important;\r
}\r
\r
.avm-panel {\r
    position: fixed;\r
    top: 0;\r
    right: 0;\r
    z-index: 9990;\r
    /* An offscreen translated drawer increases the document width on tablet browsers. */\r
    display: none;\r
    flex-direction: column;\r
    /* Fallback first for browsers without min() (Chrome < 79). */\r
    width: 420px;\r
    max-width: 100%;\r
    width: min(420px, 100vw);\r
    height: 100vh;\r
    height: calc(var(--avm-vh, 1vh) * 100);\r
    background: var(--avm-bg);\r
    backdrop-filter: var(--avm-theme-filter, blur(var(--SmartThemeBlurStrength, 12px)) saturate(1.2));\r
    border-left: 1px solid var(--avm-line);\r
    box-shadow: var(--avm-shadow);\r
}\r
\r
.avm-panel.is-open {\r
    display: flex;\r
    visibility: visible;\r
}\r
\r
.avm-head {\r
    display: flex;\r
    align-items: center;\r
    gap: 10px;\r
    padding: 14px 14px 12px 16px;\r
    border-bottom: 1px solid var(--avm-line);\r
}\r
\r
.avm-brand {\r
    display: flex;\r
    align-items: center;\r
    gap: 10px;\r
    flex: 1;\r
    min-width: 0;\r
}\r
\r
.avm-logo {\r
    display: grid;\r
    place-items: center;\r
    width: 36px;\r
    height: 36px;\r
    border-radius: 10px;\r
    color: var(--avm-accent-ink);\r
    background: linear-gradient(135deg, var(--avm-accent), var(--avm-accent));\r
    background: linear-gradient(135deg, var(--avm-accent), color-mix(in srgb, var(--avm-accent) 55%, #c86bff));\r
    box-shadow: 0 4px 14px rgba(128,128,128,0.48);\r
    box-shadow: 0 4px 14px color-mix(in srgb, var(--avm-accent) 40%, transparent);\r
}\r
\r
.avm-brand-name {\r
    font-weight: 700;\r
    font-size: 1.05em;\r
    line-height: 1.2;\r
    overflow: hidden;\r
    text-overflow: ellipsis;\r
    white-space: nowrap;\r
}\r
\r
.avm-brand > div {\r
    min-width: 0;\r
}\r
\r
.avm-brand-sub {\r
    font-size: 0.78em;\r
    color: var(--avm-muted);\r
}\r
\r
.avm-head-actions {\r
    display: flex;\r
    gap: 2px;\r
}\r
\r
.avm-body {\r
    flex: 1 1 auto;\r
    /* Without this a flex child never shrinks below its content, so the list overflows instead of scrolling. */\r
    min-height: 0;\r
    overflow-y: auto;\r
    -webkit-overflow-scrolling: touch;\r
    overscroll-behavior: contain;\r
    padding: 14px;\r
    display: flex;\r
    flex-direction: column;\r
    gap: 12px;\r
}\r
\r
/* ---------- buttons ---------- */\r
\r
.avm-root button {\r
    font: inherit;\r
    color: inherit;\r
}\r
\r
.avm-icon-btn {\r
    display: inline-grid;\r
    place-items: center;\r
    flex: none;\r
    width: 32px;\r
    height: 32px;\r
    padding: 0;\r
    border: 0;\r
    border-radius: 8px;\r
    background: transparent;\r
    color: var(--avm-muted);\r
    cursor: pointer;\r
    transition: background 0.15s, color 0.15s;\r
}\r
\r
.avm-icon-btn:hover,\r
.avm-icon-btn.is-on {\r
    background: var(--avm-faint);\r
    color: var(--avm-fg);\r
}\r
\r
.avm-btn {\r
    display: inline-flex;\r
    align-items: center;\r
    justify-content: center;\r
    gap: 6px;\r
    min-height: 34px;\r
    padding: 0 12px;\r
    border: 1px solid var(--avm-line);\r
    border-radius: 9px;\r
    background: var(--avm-surface);\r
    font-size: 0.9em;\r
    white-space: nowrap;\r
    cursor: pointer;\r
    transition: background 0.15s, border-color 0.15s, transform 0.1s;\r
}\r
\r
.avm-btn:hover:not(:disabled) {\r
    background: var(--avm-faint);\r
    border-color: rgba(128,128,128,0.29);\r
    border-color: color-mix(in srgb, var(--avm-fg) 24%, transparent);\r
}\r
\r
.avm-btn:active:not(:disabled) {\r
    transform: translateY(1px);\r
}\r
\r
.avm-btn.is-primary {\r
    border-color: transparent;\r
    background: var(--avm-accent);\r
    color: var(--avm-accent-ink);\r
    font-weight: 600;\r
}\r
\r
.avm-btn.is-primary:hover:not(:disabled) {\r
    background: var(--avm-primary-hover);\r
}\r
\r
.avm-btn.is-danger {\r
    color: var(--avm-danger);\r
    border-color: rgba(229,103,94,0.40);\r
    border-color: color-mix(in srgb, var(--avm-danger) 40%, transparent);\r
    background: transparent;\r
}\r
\r
/* Second tap of the card delete: solid red so it is obvious this one deletes. */\r
.avm-btn.is-confirm {\r
    border-color: transparent;\r
    background: var(--avm-danger);\r
    color: var(--avm-theme-danger-ink, #fff);\r
    font-weight: 600;\r
    animation: avm-pop-in 0.16s ease-out;\r
}\r
\r
.avm-icon-btn.is-danger:hover {\r
    background: rgba(229,103,94,0.16);\r
    background: color-mix(in srgb, var(--avm-danger) 16%, transparent);\r
    color: var(--avm-danger);\r
}\r
\r
.avm-link-btn {\r
    display: inline-flex;\r
    align-items: center;\r
    gap: 6px;\r
    padding: 6px 10px;\r
    border: 0;\r
    border-radius: 8px;\r
    background: transparent;\r
    font-size: 0.82em;\r
    color: var(--avm-muted);\r
    cursor: pointer;\r
}\r
\r
.avm-link-btn.is-danger:hover {\r
    background: rgba(229,103,94,0.12);\r
    background: color-mix(in srgb, var(--avm-danger) 12%, transparent);\r
    color: var(--avm-danger);\r
}\r
\r
.avm-list-foot {\r
    display: flex;\r
    justify-content: center;\r
    padding: 4px 0 8px;\r
}\r
\r
.avm-btn:disabled,\r
.avm-field:disabled {\r
    opacity: 0.45;\r
    cursor: not-allowed;\r
}\r
\r
.avm-root :focus-visible {\r
    outline: 2px solid var(--avm-accent);\r
    outline-offset: 2px;\r
}\r
\r
/* ---------- target bar ---------- */\r
\r
.avm-target {\r
    position: sticky;\r
    top: -14px;\r
    z-index: 2;\r
    display: flex;\r
    align-items: center;\r
    gap: 10px;\r
    margin: -14px -14px 0;\r
    padding: 10px 12px 10px 16px;\r
    background: var(--avm-bg);\r
    background: color-mix(in srgb, var(--avm-accent) 14%, var(--avm-bg));\r
    border-bottom: 1px solid rgba(128,128,128,0.42);\r
    border-bottom: 1px solid color-mix(in srgb, var(--avm-accent) 35%, transparent);\r
    backdrop-filter: blur(10px);\r
}\r
\r
.avm-target.is-idle {\r
    background: var(--avm-bg);\r
    border-bottom-color: var(--avm-line);\r
    color: var(--avm-muted);\r
    font-size: 0.86em;\r
}\r
\r
.avm-pulse {\r
    position: relative;\r
    flex: none;\r
    width: 9px;\r
    height: 9px;\r
    border-radius: 50%;\r
    background: var(--avm-accent);\r
}\r
\r
.avm-pulse::after {\r
    content: '';\r
    position: absolute;\r
    top: -5px;\r
    right: -5px;\r
    bottom: -5px;\r
    left: -5px;\r
    border-radius: 50%;\r
    border: 2px solid var(--avm-accent);\r
    opacity: 0;\r
    animation: avm-ping 1.8s ease-out infinite;\r
}\r
\r
@keyframes avm-ping {\r
    0% { transform: scale(0.5); opacity: 0.8; }\r
    100% { transform: scale(1.4); opacity: 0; }\r
}\r
\r
.avm-target-text {\r
    display: flex;\r
    flex-direction: column;\r
    flex: 1;\r
    min-width: 0;\r
}\r
\r
.avm-target-label {\r
    font-size: 0.72em;\r
    letter-spacing: 0.04em;\r
    color: var(--avm-muted);\r
}\r
\r
.avm-target-name {\r
    font-weight: 600;\r
    overflow: hidden;\r
    text-overflow: ellipsis;\r
    white-space: nowrap;\r
}\r
\r
/* ---------- toolbar, search, tags ---------- */\r
\r
.avm-toolbar {\r
    display: flex;\r
    gap: 8px;\r
}\r
\r
.avm-listbar {\r
    display: flex;\r
    align-items: center;\r
    gap: 6px;\r
    min-height: 30px;\r
    margin-top: -4px;\r
}\r
\r
.avm-list-count {\r
    margin-right: auto;\r
    font-size: 0.8em;\r
    color: var(--avm-muted);\r
    white-space: nowrap;\r
}\r
\r
/* Small secondary controls for the list (sort, batch): lighter than the toolbar's main buttons. */\r
.avm-root .avm-chip-control {\r
    position: relative;\r
    display: inline-flex;\r
    align-items: center;\r
    gap: 5px;\r
    height: 28px;\r
    margin: 0;\r
    padding: 0 10px;\r
    border: 1px solid transparent;\r
    border-radius: 999px;\r
    background: var(--avm-faint);\r
    color: var(--avm-muted);\r
    font: inherit;\r
    font-size: 0.8em;\r
    line-height: 1;\r
    white-space: nowrap;\r
    cursor: pointer;\r
    transition: background 0.15s, color 0.15s, border-color 0.15s;\r
}\r
\r
.avm-root .avm-chip-control:hover {\r
    color: var(--avm-fg);\r
    background: var(--avm-accent-soft);\r
}\r
\r
.avm-root .avm-chip-control > i {\r
    font-size: 0.95em;\r
}\r
\r
.avm-root .avm-chip-control.is-on {\r
    border-color: var(--avm-danger);\r
    background: transparent;\r
    color: var(--avm-danger);\r
}\r
\r
/* Phones: the select needs 16px so iOS does not zoom in on it; the pill's label matches it. */\r
@media (max-width: 768px) {\r
    .avm-root .avm-chip-control {\r
        height: 32px;\r
        font-size: 15px;\r
    }\r
    .avm-list-count {\r
        font-size: 13px;\r
    }\r
}\r
\r
/* The select fills the pill; its own box is invisible so the pill is the only border. */\r
.avm-root .avm-chip-control select {\r
    appearance: none;\r
    -webkit-appearance: none;\r
    width: auto;\r
    min-width: 0;\r
    height: 100%;\r
    margin: 0;\r
    padding: 0 14px 0 0;\r
    border: 0;\r
    background: transparent url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='10' height='6' viewBox='0 0 10 6'%3E%3Cpath d='M1 1l4 4 4-4' fill='none' stroke='%23888' stroke-width='1.5'/%3E%3C/svg%3E") no-repeat right center;\r
    color: inherit;\r
    font: inherit;\r
    cursor: pointer;\r
    outline: 0;\r
    box-shadow: none;\r
}\r
\r
.avm-root .avm-chip-control select option {\r
    background: var(--avm-theme-input, var(--SmartThemeChatTintColor, #222));\r
    color: var(--avm-fg);\r
}\r
\r
.avm-root .avm-chip-control:focus-within {\r
    border-color: var(--avm-accent);\r
}\r
\r
.avm-listbar-hint {\r
    margin-top: -6px;\r
}\r
\r
.avm-move {\r
    display: inline-flex;\r
    gap: 2px;\r
}\r
\r
.avm-card:first-child [data-act="move-up"],\r
.avm-card:last-child [data-act="move-down"] {\r
    opacity: 0.35;\r
}\r
\r
.avm-search {\r
    display: flex;\r
    align-items: center;\r
    gap: 8px;\r
    flex: 1;\r
    min-width: 0;\r
    height: 36px;\r
    padding: 0 12px;\r
    border: 1px solid var(--avm-line);\r
    border-radius: 10px;\r
    background: var(--avm-surface);\r
    color: var(--avm-muted);\r
    transition: border-color 0.15s;\r
}\r
\r
.avm-search:focus-within {\r
    border-color: var(--avm-accent);\r
}\r
\r
.avm-search input {\r
    flex: 1;\r
    min-width: 0;\r
    height: 100%;\r
    padding: 0;\r
    margin: 0;\r
    border: 0;\r
    outline: 0;\r
    background: transparent;\r
    color: var(--avm-fg);\r
    font: inherit;\r
    font-size: 0.92em;\r
    box-shadow: none;\r
}\r
\r
/* Wraps onto more lines instead of scrolling sideways, so every tag stays visible. */\r
.avm-tags {\r
    display: flex;\r
    flex-wrap: wrap;\r
    gap: 6px;\r
}\r
\r
.avm-tag-btn {\r
    flex: none;\r
    max-width: 100%;\r
    padding: 4px 12px;\r
    border: 1px solid var(--avm-accent);\r
    border: 1px solid color-mix(in srgb, var(--avm-accent) 55%, transparent);\r
    border-radius: 999px;\r
    background: transparent;\r
    font-size: 0.85em;\r
    line-height: 1.4;\r
    color: var(--avm-fg);\r
    overflow: hidden;\r
    text-overflow: ellipsis;\r
    white-space: nowrap;\r
    cursor: pointer;\r
    transition: background 0.15s, border-color 0.15s;\r
}\r
\r
.avm-tag-btn:hover {\r
    background: var(--avm-faint);\r
}\r
\r
.avm-tag-btn.is-on {\r
    border-color: var(--avm-accent);\r
    background: var(--avm-accent-soft);\r
    font-weight: 600;\r
}\r
\r
.avm-pop-tags:empty {\r
    display: none;\r
}\r
\r
.avm-pop-tags .avm-tags {\r
    max-height: 72px;\r
    overflow-y: auto;\r
    overscroll-behavior: contain;\r
}\r
\r
/* ---------- cards ---------- */\r
\r
.avm-list {\r
    display: flex;\r
    flex-direction: column;\r
    gap: 10px;\r
}\r
\r
.avm-card {\r
    content-visibility: auto;\r
    contain-intrinsic-block-size: auto 180px;\r
    display: flex;\r
    flex-direction: column;\r
    gap: 10px;\r
    padding: 12px;\r
    border: 1px solid var(--avm-line);\r
    border-radius: var(--avm-radius);\r
    background: var(--avm-surface);\r
    transition: border-color 0.15s, box-shadow 0.15s;\r
}\r
\r
/* ---------- batch delete ---------- */\r
\r
.avm-card.is-selecting {\r
    cursor: pointer;\r
    user-select: none;\r
}\r
\r
/* The card's own buttons are inert while picking; a tap on them selects the card instead. */\r
.avm-card.is-selecting .avm-card-fields,\r
.avm-card.is-selecting .avm-card-actions {\r
    opacity: 0.55;\r
}\r
\r
.avm-card.is-selecting .avm-card-fields button,\r
.avm-card.is-selecting .avm-card-actions button {\r
    pointer-events: none;\r
}\r
\r
.avm-card.is-picked {\r
    border-color: var(--avm-danger);\r
    box-shadow: 0 0 0 1px var(--avm-danger) inset;\r
}\r
\r
.avm-root .avm-card-check {\r
    flex: none;\r
    width: 20px;\r
    height: 20px;\r
    margin: 0;\r
    accent-color: var(--avm-danger);\r
    cursor: pointer;\r
}\r
\r
/* Sticks to the bottom of the scrolling list, so the delete button is always in reach. */\r
.avm-batch-foot {\r
    position: sticky;\r
    /* .avm-body has 14px padding; reach its edges so cards never show around the bar. */\r
    bottom: -14px;\r
    z-index: 2;\r
    display: flex;\r
    align-items: center;\r
    gap: 8px;\r
    margin: 0 -14px -14px;\r
    padding: 10px 14px calc(10px + env(safe-area-inset-bottom));\r
    border-top: 1px solid var(--avm-line);\r
    background: var(--avm-bg);\r
    box-shadow: 0 -6px 12px rgba(0, 0, 0, 0.08);\r
}\r
\r
/* An empty selection: keep the button red but clearly unavailable. */\r
.avm-batch-foot .avm-btn.is-confirm:disabled {\r
    opacity: 0.45;\r
    animation: none;\r
}\r
\r
.avm-card:hover {\r
    border-color: rgba(128,128,128,0.29);\r
    border-color: color-mix(in srgb, var(--avm-fg) 24%, transparent);\r
}\r
\r
.avm-card.is-bound {\r
    border-color: var(--avm-accent);\r
    border-color: color-mix(in srgb, var(--avm-accent) 60%, transparent);\r
    box-shadow: 0 0 0 3px var(--avm-accent-soft);\r
}\r
\r
.avm-card-head {\r
    display: flex;\r
    align-items: center;\r
    gap: 10px;\r
}\r
\r
.avm-avatar {\r
    display: grid;\r
    place-items: center;\r
    flex: none;\r
    width: 34px;\r
    height: 34px;\r
    border-radius: 10px;\r
    background: rgba(128,128,128,0.26);\r
    background: color-mix(in srgb, var(--c) 22%, transparent);\r
    color: var(--c);\r
    font-weight: 700;\r
    font-size: 0.85em;\r
    letter-spacing: 0.02em;\r
}\r
\r
.avm-card-title {\r
    flex: 1;\r
    min-width: 0;\r
}\r
\r
.avm-card-name {\r
    font-weight: 600;\r
    overflow: hidden;\r
    text-overflow: ellipsis;\r
    white-space: nowrap;\r
}\r
\r
.avm-card-host {\r
    font-size: 0.8em;\r
    color: var(--avm-muted);\r
    overflow: hidden;\r
    text-overflow: ellipsis;\r
    white-space: nowrap;\r
}\r
\r
.avm-card-fields {\r
    display: flex;\r
    flex-direction: column;\r
    gap: 4px;\r
}\r
\r
.avm-field {\r
    display: flex;\r
    align-items: center;\r
    gap: 8px;\r
    width: 100%;\r
    padding: 6px 8px;\r
    border: 0;\r
    border-radius: 8px;\r
    background: rgba(128,128,128,0.05);\r
    background: color-mix(in srgb, var(--avm-fg) 4%, transparent);\r
    font-size: 0.82em;\r
    text-align: left;\r
    color: var(--avm-muted);\r
    cursor: copy;\r
}\r
\r
.avm-field > span {\r
    flex: 1;\r
    min-width: 0;\r
    overflow: hidden;\r
    text-overflow: ellipsis;\r
    white-space: nowrap;\r
    color: var(--avm-fg);\r
}\r
\r
.avm-field-copy {\r
    opacity: 0;\r
    transition: opacity 0.15s;\r
}\r
\r
.avm-field:hover:not(:disabled) .avm-field-copy {\r
    opacity: 1;\r
}\r
\r
.avm-mono {\r
    font-family: ui-monospace, 'SF Mono', Consolas, monospace;\r
    letter-spacing: 0.02em;\r
}\r
\r
.avm-card-meta {\r
    display: flex;\r
    flex-wrap: wrap;\r
    gap: 5px;\r
}\r
\r
.avm-badge {\r
    display: inline-flex;\r
    align-items: center;\r
    gap: 4px;\r
    flex: none;\r
    padding: 2px 8px;\r
    border-radius: 999px;\r
    background: var(--avm-faint);\r
    font-size: 0.74em;\r
    font-weight: 500;\r
    color: var(--avm-muted);\r
    white-space: nowrap;\r
}\r
\r
.avm-badge.is-ok { background: color-mix(in srgb, var(--avm-ok) 18%, transparent); color: var(--avm-ok); }\r
.avm-badge.is-warn { background: color-mix(in srgb, var(--avm-warn) 18%, transparent); color: var(--avm-warn); }\r
.avm-badge.is-accent { background: var(--avm-accent-soft); color: var(--avm-accent); }\r
.avm-badge.is-bad { background: color-mix(in srgb, var(--avm-danger) 18%, transparent); color: var(--avm-danger); }\r
\r
.avm-tag {\r
    font-size: 0.76em;\r
    color: var(--avm-muted);\r
    padding: 2px 4px;\r
}\r
\r
.avm-card-actions {\r
    display: flex;\r
    align-items: center;\r
    gap: 8px;\r
}\r
\r
.avm-card-used {\r
    margin-left: auto;\r
    font-size: 0.74em;\r
    color: var(--avm-muted);\r
    white-space: nowrap;\r
}\r
\r
/* ---------- empty / notes ---------- */\r
\r
.avm-empty {\r
    display: flex;\r
    flex-direction: column;\r
    align-items: center;\r
    gap: 10px;\r
    padding: 48px 16px;\r
    text-align: center;\r
    color: var(--avm-muted);\r
}\r
\r
.avm-empty > i {\r
    font-size: 2em;\r
    opacity: 0.6;\r
}\r
\r
.avm-empty p {\r
    margin: 0;\r
}\r
\r
.avm-empty-actions {\r
    display: flex;\r
    gap: 8px;\r
    margin-top: 4px;\r
}\r
\r
.avm-note {\r
    display: flex;\r
    gap: 10px;\r
    padding: 10px 12px;\r
    border-radius: 10px;\r
    background: var(--avm-accent-soft);\r
    font-size: 0.82em;\r
    line-height: 1.55;\r
}\r
\r
.avm-note > i {\r
    margin-top: 3px;\r
    color: var(--avm-accent);\r
}\r
\r
.avm-note code {\r
    padding: 0 4px;\r
    border-radius: 4px;\r
    background: var(--avm-faint);\r
    font-size: 0.95em;\r
}\r
\r
.avm-hint {\r
    display: block;\r
    font-size: 0.78em;\r
    font-weight: 400;\r
    color: var(--avm-muted);\r
    line-height: 1.45;\r
}\r
\r
/* ---------- editor / sub views ---------- */\r
\r
.avm-subhead {\r
    display: flex;\r
    align-items: center;\r
    gap: 6px;\r
    margin: -4px 0 2px -6px;\r
}\r
\r
.avm-subhead h3 {\r
    flex: 1;\r
    margin: 0;\r
    font-size: 1.05em;\r
}\r
\r
.avm-form {\r
    display: flex;\r
    flex-direction: column;\r
    gap: 12px;\r
}\r
\r
.avm-label {\r
    display: flex;\r
    flex-direction: column;\r
    gap: 5px;\r
    font-size: 0.84em;\r
    font-weight: 600;\r
    color: var(--avm-muted);\r
}\r
\r
.avm-root .avm-label input,\r
.avm-root .avm-label select,\r
.avm-root .avm-label textarea,\r
.avm-paste textarea {\r
    width: 100%;\r
    margin: 0;\r
    padding: 8px 10px;\r
    border: 1px solid var(--avm-line);\r
    border-radius: 9px;\r
    background: var(--avm-input-bg);\r
    color: var(--avm-fg);\r
    font: inherit;\r
    font-size: 1.05em;\r
    font-weight: 400;\r
    transition: border-color 0.15s;\r
}\r
\r
.avm-root .avm-label select option {\r
    background: var(--avm-theme-input, var(--SmartThemeChatTintColor, #222));\r
    color: var(--avm-fg);\r
}\r
\r
.avm-root .avm-label input:focus,\r
.avm-root .avm-label select:focus,\r
.avm-root .avm-label textarea:focus,\r
.avm-paste textarea:focus {\r
    border-color: var(--avm-accent);\r
    outline: 0;\r
}\r
\r
.avm-input-group {\r
    display: flex;\r
    align-items: center;\r
    gap: 4px;\r
}\r
\r
.avm-input-group input {\r
    flex: 1;\r
}\r
\r
/* Key box shown as dots without type="password", so browsers do not offer to save it as a password. */\r
.avm-root input.avm-masked {\r
    -webkit-text-security: disc;\r
    text-security: disc;\r
}\r
\r
.avm-grid2 {\r
    display: grid;\r
    grid-template-columns: 1fr 1fr;\r
    gap: 10px;\r
}\r
\r
.avm-paste {\r
    border: 1px dashed var(--avm-accent);\r
    border: 1px dashed color-mix(in srgb, var(--avm-accent) 50%, transparent);\r
    border-radius: 10px;\r
    padding: 8px 10px;\r
    background: rgba(128,128,128,0.07);\r
    background: color-mix(in srgb, var(--avm-accent) 6%, transparent);\r
}\r
\r
.avm-paste summary {\r
    display: flex;\r
    align-items: center;\r
    gap: 8px;\r
    font-size: 0.84em;\r
    cursor: pointer;\r
    list-style: none;\r
}\r
\r
.avm-paste summary::-webkit-details-marker {\r
    display: none;\r
}\r
\r
.avm-paste[open] summary {\r
    margin-bottom: 8px;\r
}\r
\r
.avm-paste .avm-btn {\r
    margin-top: 8px;\r
}\r
\r
.avm-extra-params {\r
    margin: 0;\r
    padding: 0;\r
}\r
\r
.avm-extra-params summary {\r
    display: flex;\r
    align-items: center;\r
    justify-content: space-between;\r
    gap: 8px;\r
    cursor: pointer;\r
    list-style: none;\r
    user-select: none;\r
}\r
\r
.avm-extra-params summary::-webkit-details-marker {\r
    display: none;\r
}\r
\r
.avm-extra-params-title {\r
    display: inline-flex;\r
    align-items: center;\r
    gap: 6px;\r
    font-size: 0.8em;\r
    font-weight: 600;\r
    color: var(--avm-muted);\r
}\r
\r
.avm-extra-params-actions {\r
    display: inline-flex;\r
    align-items: center;\r
    gap: 4px;\r
}\r
\r
.avm-extra-params-actions .avm-icon-btn {\r
    width: 24px;\r
    height: 24px;\r
    font-size: 0.82em;\r
    color: var(--avm-muted);\r
}\r
\r
.avm-extra-params-chevron {\r
    font-size: 0.72em;\r
    color: var(--avm-muted);\r
    transition: transform 0.15s ease;\r
}\r
\r
.avm-extra-params[open] .avm-extra-params-chevron {\r
    transform: rotate(180deg);\r
}\r
\r
.avm-extra-params[open] summary {\r
    margin-bottom: 6px;\r
}\r
\r
.avm-extra-params-body {\r
    display: flex;\r
    flex-direction: column;\r
    gap: 10px;\r
    padding: 10px;\r
    border: 1px solid var(--avm-line);\r
    border-radius: 10px;\r
    background: var(--avm-surface);\r
}\r
\r
.avm-extra-params textarea {\r
    font-family: var(--avm-mono);\r
    font-size: 0.92em;\r
    line-height: 1.45;\r
}\r
\r
/* ---------- connection test ---------- */\r
\r
.avm-test {\r
    display: flex;\r
    flex-direction: column;\r
    gap: 8px;\r
    padding: 10px 12px;\r
    border: 1px solid var(--avm-line);\r
    border-radius: 10px;\r
    background: var(--avm-surface);\r
}\r
\r
.avm-test-head {\r
    display: flex;\r
    align-items: center;\r
    gap: 8px;\r
    font-size: 0.86em;\r
}\r
\r
.avm-test-head b {\r
    display: inline-flex;\r
    align-items: center;\r
    gap: 6px;\r
}\r
\r
.avm-test-head b i {\r
    color: var(--avm-accent);\r
}\r
\r
/* Inline status next to the connect button, like ST's own "有效 / 无效" dot. */\r
.avm-test-status {\r
    display: flex;\r
    align-items: center;\r
    gap: 8px;\r
    flex: 1;\r
    min-width: 0;\r
    font-size: 0.95em;\r
    line-height: 1.45;\r
    color: var(--avm-muted);\r
    word-break: break-word;\r
}\r
\r
.avm-dot {\r
    flex: none;\r
    width: 10px;\r
    height: 10px;\r
    border-radius: 50%;\r
    background: var(--avm-line);\r
}\r
\r
.avm-test-status.is-ok {\r
    color: var(--avm-ok);\r
    color: color-mix(in srgb, var(--avm-ok) 75%, var(--avm-fg));\r
}\r
\r
.avm-test-status.is-ok .avm-dot {\r
    background: var(--avm-ok);\r
    box-shadow: 0 0 0 3px rgba(79,191,138,0.22);\r
    box-shadow: 0 0 0 3px color-mix(in srgb, var(--avm-ok) 22%, transparent);\r
}\r
\r
.avm-test-status.is-bad {\r
    color: var(--avm-danger);\r
    color: color-mix(in srgb, var(--avm-danger) 75%, var(--avm-fg));\r
}\r
\r
.avm-test-status.is-bad .avm-dot {\r
    background: var(--avm-danger);\r
    box-shadow: 0 0 0 3px rgba(229,103,94,0.22);\r
    box-shadow: 0 0 0 3px color-mix(in srgb, var(--avm-danger) 22%, transparent);\r
}\r
\r
.avm-bindings {\r
    display: flex;\r
    flex-direction: column;\r
    gap: 4px;\r
    margin: 0;\r
    padding: 0;\r
    list-style: none;\r
}\r
\r
.avm-bindings li {\r
    display: flex;\r
    align-items: center;\r
    gap: 6px;\r
    padding: 4px 4px 4px 10px;\r
    border-radius: 8px;\r
    background: var(--avm-surface);\r
    font-weight: 400;\r
    color: var(--avm-fg);\r
}\r
\r
/* Only the text column grows; the status badge stays a small pill. */\r
.avm-bindings li > .avm-binding-text {\r
    flex: 1;\r
    min-width: 0;\r
    overflow: hidden;\r
    text-overflow: ellipsis;\r
    white-space: nowrap;\r
}\r
\r
.avm-bindings .avm-binding-text {\r
    display: flex;\r
    flex-direction: column;\r
    gap: 1px;\r
}\r
\r
.avm-binding-text b,\r
.avm-binding-text small {\r
    overflow: hidden;\r
    text-overflow: ellipsis;\r
    white-space: nowrap;\r
}\r
\r
.avm-binding-text small {\r
    font-size: 0.82em;\r
    color: var(--avm-muted);\r
}\r
\r
/* ---------- model picker ---------- */\r
\r
.avm-combo {\r
    position: relative;\r
    display: flex;\r
    align-items: center;\r
}\r
\r
.avm-root .avm-combo input {\r
    flex: 1;\r
    min-width: 0;\r
    padding-right: 64px;\r
}\r
\r
.avm-combo-btn {\r
    position: absolute;\r
    top: 50%;\r
    display: grid;\r
    place-items: center;\r
    width: 28px;\r
    height: 28px;\r
    margin-top: -14px;\r
    padding: 0;\r
    border: 0;\r
    border-radius: 6px;\r
    background: transparent;\r
    color: var(--avm-muted);\r
    cursor: pointer;\r
}\r
\r
.avm-combo-btn[hidden] {\r
    display: none;\r
}\r
\r
.avm-combo-btn[data-act="model-toggle"] {\r
    right: 4px;\r
}\r
\r
.avm-combo-btn[data-act="model-clear"] {\r
    right: 32px;\r
}\r
\r
.avm-combo-btn:hover {\r
    background: var(--avm-faint);\r
    color: var(--avm-fg);\r
}\r
\r
.avm-combo-btn.is-open i {\r
    transform: rotate(180deg);\r
}\r
\r
/* Model list: opaque over the form in all three themes. */\r
.avm-model-sheet {\r
    position: absolute;\r
    top: 0;\r
    right: 0;\r
    bottom: 0;\r
    left: 0;\r
    z-index: 20;\r
    display: flex;\r
    flex-direction: column;\r
    gap: 10px;\r
    padding: 14px;\r
    background: var(--avm-theme-bg, var(--avm-model-opaque, #1e1e22));\r
    animation: avm-fade 0.15s ease-out;\r
}\r
\r
.avm-model-sheet .avm-subhead {\r
    flex: none;\r
    margin: 0;\r
}\r
\r
/* .avm-search grows (flex: 1) in the list toolbar; in this column layout that stretched it to half the sheet. */\r
.avm-model-sheet .avm-search {\r
    flex: none;\r
    height: 40px;\r
}\r
\r
.avm-model-count {\r
    font-size: 0.8em;\r
    color: var(--avm-muted);\r
    white-space: nowrap;\r
}\r
\r
.avm-model-list {\r
    flex: 1;\r
    min-height: 0;\r
    margin: 0;\r
    padding: 0;\r
    overflow-y: auto;\r
    overscroll-behavior: contain;\r
    list-style: none;\r
}\r
\r
.avm-model-list li {\r
    padding: 10px 12px;\r
    border-radius: 8px;\r
    font-size: 0.92em;\r
    color: var(--avm-fg);\r
    cursor: pointer;\r
    word-break: break-all;\r
}\r
\r
.avm-model-list li + li {\r
    margin-top: 2px;\r
}\r
\r
.avm-model-list li:hover,\r
.avm-model-list li.is-on {\r
    background: var(--avm-accent-soft);\r
}\r
\r
.avm-model-list li.is-on {\r
    font-weight: 600;\r
}\r
\r
.avm-model-list .avm-model-more {\r
    color: var(--avm-muted);\r
    cursor: default;\r
}\r
\r
.avm-model-list .avm-model-more:hover {\r
    background: transparent;\r
}\r
\r
/* Rows holding a model: name on the left, the star on the right. */\r
.avm-model-list li[data-model] {\r
    display: flex;\r
    align-items: center;\r
    gap: 8px;\r
    padding-right: 4px;\r
}\r
\r
.avm-model-name {\r
    flex: 1;\r
    min-width: 0;\r
}\r
\r
.avm-model-fav {\r
    display: inline-grid;\r
    place-items: center;\r
    flex: none;\r
    width: 32px;\r
    height: 32px;\r
    padding: 0;\r
    border: 0;\r
    border-radius: 8px;\r
    background: transparent;\r
    color: var(--avm-muted);\r
    cursor: pointer;\r
}\r
\r
.avm-model-fav:hover {\r
    background: var(--avm-faint);\r
}\r
\r
.avm-model-fav.is-fav {\r
    color: #e8b931;\r
}\r
\r
.avm-model-list .avm-model-group {\r
    display: flex;\r
    align-items: center;\r
    gap: 6px;\r
    padding: 8px 12px 4px;\r
    font-size: 0.78em;\r
    font-weight: 600;\r
    color: var(--avm-muted);\r
    cursor: default;\r
}\r
\r
.avm-model-list .avm-model-group:hover {\r
    background: transparent;\r
}\r
\r
.avm-model-group .fa-star {\r
    color: #e8b931;\r
}\r
\r
/* A rule above "全部模型" separates it from the starred group. */\r
.avm-model-list .avm-model-group + li[data-model] ~ .avm-model-group {\r
    margin-top: 6px;\r
    border-top: 1px solid var(--avm-line);\r
    border-radius: 0;\r
}\r
\r
@media (max-width: 768px) {\r
    .avm-model-sheet {\r
        padding-bottom: calc(14px + env(safe-area-inset-bottom));\r
    }\r
\r
    .avm-model-list li {\r
        padding: 13px 12px;\r
    }\r
\r
    .avm-model-list li[data-model] {\r
        padding: 6px 4px 6px 12px;\r
    }\r
\r
    .avm-model-fav {\r
        width: 40px;\r
        height: 40px;\r
    }\r
}\r
\r
.avm-form-actions {\r
    position: sticky;\r
    bottom: -14px;\r
    display: flex;\r
    align-items: center;\r
    gap: 8px;\r
    margin: 4px -14px -14px;\r
    padding: 12px 14px;\r
    background: var(--avm-bg);\r
    border-top: 1px solid var(--avm-line);\r
}\r
\r
.avm-flex {\r
    flex: 1;\r
}\r
\r
/* ---------- import ---------- */\r
\r
.avm-import-list {\r
    display: flex;\r
    flex-direction: column;\r
    gap: 6px;\r
}\r
\r
.avm-pages {\r
    display: flex;\r
    gap: 10px;\r
    align-items: center;\r
    justify-content: center;\r
    padding: 10px 0;\r
}\r
\r
.avm-picker-pages[hidden] { display: none; }\r
\r
.avm-import-row {\r
    display: flex;\r
    align-items: center;\r
    gap: 10px;\r
    padding: 8px 10px;\r
    border: 1px solid var(--avm-line);\r
    border-radius: 10px;\r
    background: var(--avm-surface);\r
    cursor: pointer;\r
}\r
\r
.avm-import-row:has(input:checked) {\r
    border-color: var(--avm-accent);\r
    border-color: color-mix(in srgb, var(--avm-accent) 55%, transparent);\r
    background: rgba(128,128,128,0.10);\r
    background: color-mix(in srgb, var(--avm-accent) 8%, transparent);\r
}\r
\r
.avm-dup {\r
    color: var(--avm-warn);\r
}\r
\r
.avm-import-row input {\r
    flex: none;\r
    margin: 0;\r
    accent-color: var(--avm-accent);\r
}\r
\r
/* ---------- settings ---------- */\r
\r
.avm-settings {\r
    display: flex;\r
    flex-direction: column;\r
    gap: 8px;\r
}\r
\r
.avm-theme-settings {\r
    min-width: 0;\r
    margin: 0;\r
    padding: 8px 12px 11px;\r
    border: 1px solid var(--avm-line);\r
    border-radius: 10px;\r
    background: var(--avm-surface);\r
}\r
\r
.avm-theme-settings legend {\r
    padding: 0 4px;\r
    font-weight: 700;\r
}\r
\r
.avm-backup-actions {\r
    display: flex;\r
    flex-wrap: wrap;\r
    gap: 8px;\r
}\r
\r
.avm-theme-choices {\r
    display: grid;\r
    grid-template-columns: repeat(3, minmax(0, 1fr));\r
    gap: 6px;\r
}\r
\r
.avm-theme-choice {\r
    position: relative;\r
    cursor: pointer;\r
}\r
\r
.avm-theme-choice input {\r
    position: absolute;\r
    width: 1px;\r
    height: 1px;\r
    opacity: 0;\r
}\r
\r
.avm-theme-choice span {\r
    display: flex;\r
    align-items: center;\r
    justify-content: center;\r
    gap: 5px;\r
    min-height: 40px;\r
    padding: 5px 4px;\r
    border: 1px solid var(--avm-line);\r
    border-radius: 8px;\r
    background: var(--avm-bg);\r
    color: var(--avm-muted);\r
    text-align: center;\r
    font-size: 0.87em;\r
}\r
\r
.avm-theme-choice input:checked + span {\r
    border-color: var(--avm-accent);\r
    background: var(--avm-accent-soft);\r
    color: var(--avm-fg);\r
    font-weight: 700;\r
}\r
\r
.avm-theme-choice input:focus-visible + span {\r
    outline: 2px solid var(--avm-accent);\r
    outline-offset: 2px;\r
}\r
\r
.avm-theme-settings small {\r
    display: block;\r
    margin-top: 8px;\r
    color: var(--avm-muted);\r
    font-size: 0.8em;\r
    line-height: 1.45;\r
}\r
\r
.avm-switch-row {\r
    display: flex;\r
    align-items: center;\r
    gap: 12px;\r
    padding: 12px;\r
    border: 1px solid var(--avm-line);\r
    border-radius: 10px;\r
    background: var(--avm-surface);\r
    cursor: pointer;\r
}\r
\r
.avm-switch-row > span {\r
    display: flex;\r
    flex-direction: column;\r
    gap: 3px;\r
    flex: 1;\r
}\r
\r
.avm-switch-row small {\r
    font-size: 0.8em;\r
    color: var(--avm-muted);\r
    line-height: 1.45;\r
}\r
\r
.avm-root input.avm-switch {\r
    appearance: none;\r
    position: relative;\r
    flex: none;\r
    width: 40px;\r
    height: 22px;\r
    margin: 0;\r
    border-radius: 999px;\r
    background: var(--avm-line);\r
    cursor: pointer;\r
    transition: background 0.2s;\r
}\r
\r
.avm-root input.avm-switch::after {\r
    content: '';\r
    position: absolute;\r
    top: 3px;\r
    left: 3px;\r
    width: 16px;\r
    height: 16px;\r
    border-radius: 50%;\r
    background: #fff;\r
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.3);\r
    transition: transform 0.2s;\r
}\r
\r
.avm-root input.avm-switch:checked {\r
    background: var(--avm-accent);\r
}\r
\r
.avm-root input.avm-switch:checked::after {\r
    transform: translateX(18px);\r
}\r
\r
/* ---------- inline pill next to a focused field ---------- */\r
\r
.avm-pill {\r
    position: fixed;\r
    z-index: 99998;\r
    display: inline-flex;\r
    align-items: center;\r
    justify-content: center;\r
    gap: 5px;\r
    max-width: 160px;\r
    height: 26px;\r
    min-width: 26px;\r
    min-height: 0;\r
    margin: 0;\r
    padding: 0 8px;\r
    box-sizing: border-box;\r
    vertical-align: middle;\r
    border: 1px solid var(--avm-accent);\r
    border: 1px solid color-mix(in srgb, var(--avm-accent) 50%, transparent);\r
    border-radius: 999px;\r
    background: var(--avm-bg);\r
    background: color-mix(in srgb, var(--avm-accent) 22%, var(--avm-bg));\r
    backdrop-filter: var(--avm-theme-filter, blur(8px));\r
    color: var(--avm-fg);\r
    font-size: 12px;\r
    line-height: 1;\r
    cursor: pointer;\r
    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.3);\r
    /* No CSS entry animation: it replays whenever the node is re-inserted. fill.js animates it once on appear. */\r
}\r
\r
/* Icon only: a true circle. ST's global button / icon styles must not shift the glyph. */\r
.avm-pill:not(.is-bound) {\r
    width: 26px;\r
    padding: 0;\r
}\r
\r
.avm-pill .avm-key-icon {\r
    display: block;\r
    width: 14px;\r
    height: 14px;\r
    flex-shrink: 0;\r
    margin: 0;\r
    fill: none;\r
    stroke: currentColor;\r
    stroke-width: 2;\r
    stroke-linecap: round;\r
    stroke-linejoin: round;\r
    color: var(--avm-accent);\r
}\r
\r
.avm-pill span {\r
    overflow: hidden;\r
    text-overflow: ellipsis;\r
    white-space: nowrap;\r
}\r
\r
.avm-pill:hover,\r
.avm-pill.is-open {\r
    background: var(--avm-accent);\r
    color: var(--avm-accent-ink);\r
}\r
\r
.avm-pill:hover .avm-key-icon,\r
.avm-pill.is-open .avm-key-icon {\r
    color: var(--avm-accent-ink);\r
}\r
\r
/* ---------- quick picker ---------- */\r
\r
.avm-pop {\r
    position: fixed;\r
    z-index: 99999;\r
    display: flex;\r
    flex-direction: column;\r
    max-height: min(420px, calc(var(--avm-vh, 1vh) * 70));\r
    border: 1px solid var(--avm-line);\r
    border-radius: 14px;\r
    background: var(--avm-bg);\r
    backdrop-filter: var(--avm-theme-filter, blur(var(--SmartThemeBlurStrength, 12px)) saturate(1.2));\r
    box-shadow: var(--avm-shadow);\r
    overflow: hidden;\r
    animation: avm-pop-in 0.16s ease-out;\r
}\r
\r
@keyframes avm-pop-in {\r
    from { opacity: 0; transform: translateY(-4px) scale(0.98); }\r
    to { opacity: 1; transform: none; }\r
}\r
\r
.avm-pop-head {\r
    display: flex;\r
    flex-direction: column;\r
    gap: 8px;\r
    padding: 10px;\r
    border-bottom: 1px solid var(--avm-line);\r
}\r
\r
.avm-pop-title {\r
    display: flex;\r
    align-items: center;\r
    gap: 8px;\r
    padding: 0 2px;\r
    font-size: 0.82em;\r
    min-width: 0;\r
}\r
\r
.avm-chip {\r
    flex: none;\r
    padding: 2px 8px;\r
    border-radius: 6px;\r
    background: var(--avm-accent);\r
    color: var(--avm-accent-ink);\r
    font-weight: 600;\r
    font-size: 0.92em;\r
}\r
\r
.avm-pop-scope {\r
    overflow: hidden;\r
    text-overflow: ellipsis;\r
    white-space: nowrap;\r
    color: var(--avm-muted);\r
}\r
\r
.avm-pop-list {\r
    flex: 1;\r
    overflow-y: auto;\r
    padding: 6px;\r
}\r
\r
.avm-row {\r
    display: flex;\r
    align-items: center;\r
    gap: 10px;\r
    padding: 7px 8px;\r
    border-radius: 9px;\r
    cursor: pointer;\r
}\r
\r
.avm-row:hover,\r
.avm-row.is-active {\r
    background: var(--avm-accent-soft);\r
}\r
\r
.avm-row.is-disabled {\r
    opacity: 0.4;\r
    cursor: not-allowed;\r
}\r
\r
.avm-row.is-disabled:hover {\r
    background: transparent;\r
}\r
\r
.avm-row-text {\r
    display: flex;\r
    flex-direction: column;\r
    flex: 1;\r
    min-width: 0;\r
}\r
\r
.avm-row-name {\r
    font-size: 0.92em;\r
    font-weight: 600;\r
    overflow: hidden;\r
    text-overflow: ellipsis;\r
    white-space: nowrap;\r
}\r
\r
.avm-row-sub {\r
    font-size: 0.76em;\r
    color: var(--avm-muted);\r
    overflow: hidden;\r
    text-overflow: ellipsis;\r
    white-space: nowrap;\r
}\r
\r
.avm-pop-empty {\r
    padding: 20px 12px;\r
    text-align: center;\r
    font-size: 0.85em;\r
    color: var(--avm-muted);\r
    line-height: 1.6;\r
}\r
\r
.avm-pop-foot {\r
    display: flex;\r
    border-top: 1px solid var(--avm-line);\r
}\r
\r
.avm-pop-foot button {\r
    display: inline-flex;\r
    align-items: center;\r
    justify-content: center;\r
    gap: 6px;\r
    flex: 1;\r
    padding: 9px 6px;\r
    border: 0;\r
    background: transparent;\r
    font-size: 0.8em;\r
    color: var(--avm-muted);\r
    cursor: pointer;\r
}\r
\r
.avm-pop-foot button + button {\r
    border-left: 1px solid var(--avm-line);\r
}\r
\r
.avm-pop-foot button:hover {\r
    background: var(--avm-faint);\r
    color: var(--avm-fg);\r
}\r
\r
/* ---------- filled-field flash, applied to other extensions' inputs ---------- */\r
\r
.avm-flash {\r
    animation: avm-flash 1s ease-out;\r
}\r
\r
@keyframes avm-flash {\r
    0% { box-shadow: 0 0 0 3px color-mix(in srgb, var(--SmartThemeQuoteColor, #8b9cff) 70%, transparent); }\r
    100% { box-shadow: 0 0 0 3px transparent; }\r
}\r
\r
.avm-drawer-text {\r
    margin: 4px 0 8px;\r
    font-size: 0.9em;\r
    opacity: 0.8;\r
    line-height: 1.5;\r
}\r
\r
/* ---------- floating button, drag handle, backdrop ---------- */\r
\r
.avm-fab {\r
    position: fixed;\r
    z-index: 9989;\r
    display: grid;\r
    place-items: center;\r
    width: 48px;\r
    height: 48px;\r
    padding: 0;\r
    border: 1px solid var(--avm-accent);\r
    border: 1px solid color-mix(in srgb, var(--avm-accent) 50%, transparent);\r
    border-radius: 50%;\r
    background: linear-gradient(135deg, var(--avm-accent), var(--avm-accent));\r
    background: linear-gradient(135deg, var(--avm-accent), color-mix(in srgb, var(--avm-accent) 55%, #c86bff));\r
    color: var(--avm-accent-ink);\r
    font-size: calc(var(--avm-fab-size, 48px) * 0.375);\r
    box-shadow: 0 6px 18px rgba(0, 0, 0, 0.35);\r
    opacity: 0.88;\r
    cursor: pointer;\r
    touch-action: none;\r
    -webkit-tap-highlight-color: transparent;\r
    transition: left 0.2s ease, top 0.2s ease, opacity 0.15s, transform 0.15s;\r
}\r
\r
.avm-fab[hidden] {\r
    display: none;\r
}\r
\r
.avm-fab:active,\r
.avm-fab.is-dragging {\r
    opacity: 1;\r
    transition: opacity 0.15s, transform 0.15s;\r
}\r
\r
.avm-fab:focus-visible { outline: 3px solid var(--avm-accent); outline-offset: 3px; }\r
.avm-fab.is-collapse-ready { box-shadow: 0 0 0 4px var(--avm-accent), 0 6px 18px #0005; }\r
.avm-fab.is-collapsed { border-radius: 12px 0 0 12px; font-size: 13px; opacity: 0.72; }\r
.avm-fab.is-collapsed.is-left { border-radius: 0 12px 12px 0; }\r
.avm-fab.is-collapsed:hover, .avm-fab.is-collapsed:focus-visible { opacity: 1; }\r
.avm-fab-size-row { padding: 12px 0; border-bottom: 1px solid var(--avm-line); }\r
.avm-fab-size-row > label { display: flex; justify-content: space-between; align-items: center; gap: 12px; }\r
.avm-fab-size-row output { color: var(--avm-muted); font-variant-numeric: tabular-nums; }\r
.avm-fab-size-control { display: flex; align-items: center; gap: 20px; min-height: 92px; }\r
.avm-fab-size-control input[type="range"] { min-width: 0; flex: 1; width: 100%; accent-color: var(--avm-accent); }\r
.avm-fab-preview { display: grid; place-items: center; flex: 0 0 80px; width: 80px; height: 80px; }\r
.avm-fab-preview > i { display: grid; place-items: center; width: var(--avm-fab-size); height: var(--avm-fab-size); border-radius: 50%; background: var(--avm-accent); color: var(--avm-accent-ink); font-size: calc(var(--avm-fab-size) * 0.375); }\r
\r
.avm-grabber {\r
    display: none;\r
}\r
\r
.avm-sheet-only {\r
    display: none;\r
}\r
\r
.avm-backdrop {\r
    position: fixed;\r
    top: 0;\r
    right: 0;\r
    bottom: 0;\r
    left: 0;\r
    z-index: 9988;\r
    background: rgba(0, 0, 0, 0.45);\r
    animation: avm-fade 0.2s ease-out;\r
}\r
\r
/* The picker's backdrop sits right under the picker, above the panel. */\r
.avm-backdrop:not(.avm-panel-backdrop) {\r
    z-index: 99997;\r
    width: 100vw;\r
    height: calc(var(--avm-vh, 1vh) * 100);\r
}\r
\r
@keyframes avm-fade {\r
    from { opacity: 0; }\r
}\r
\r
/* ---------- mobile: bottom sheets ---------- */\r
\r
@media (max-width: 768px) {\r
    /* A fixed height (not auto + max-height): old WebViews then size the scrolling body correctly\r
       instead of letting the content push the sheet past the top of the screen. */\r
    .avm-panel {\r
        top: auto;\r
        left: 0;\r
        right: 0;\r
        bottom: calc(var(--avm-kb, 0px) + var(--avm-sheet-bottom, 0px));\r
        width: auto;\r
        height: calc(var(--avm-vh, 1vh) * 88 - var(--avm-kb, 0px));\r
        max-height: calc(var(--avm-vh, 1vh) * 100 - var(--avm-kb, 0px) - 12px);\r
        /* Never collapse to nothing under a stale viewport reading while the dark backdrop is up. */\r
        min-height: min(320px, 70vh);\r
        border-left: 0;\r
        border-top: 1px solid var(--avm-line);\r
        border-radius: 20px 20px 0 0;\r
        padding-bottom: env(safe-area-inset-bottom);\r
    }\r
\r
    .avm-panel-layer > .avm-panel,\r
    .avm-panel-layer > .avm-panel-backdrop {\r
        position: absolute;\r
    }\r
\r
    .avm-panel.is-open {\r
        transform: none;\r
        transition: none;\r
        -webkit-backdrop-filter: none;\r
        backdrop-filter: none;\r
    }\r
\r
    .avm-panel.avm-page-sheet { z-index: 2147483602; }\r
    body > .avm-panel-backdrop { z-index: 2147483601; }\r
\r
    .avm-head {\r
        position: relative;\r
        padding-top: 20px;\r
        touch-action: none;\r
    }\r
\r
    .avm-grabber {\r
        display: block;\r
        position: absolute;\r
        top: 7px;\r
        left: 50%;\r
        width: 40px;\r
        height: 4px;\r
        margin-left: -20px;\r
        border-radius: 999px;\r
        background: rgba(128,128,128,0.36);\r
        background: color-mix(in srgb, var(--avm-fg) 30%, transparent);\r
    }\r
\r
    .avm-brand-sub {\r
        display: none;\r
    }\r
\r
    /* Finger-sized targets. */\r
    .avm-icon-btn {\r
        width: 40px;\r
        height: 40px;\r
    }\r
\r
    .avm-btn {\r
        min-height: 40px;\r
    }\r
\r
    .avm-card-actions {\r
        flex-wrap: wrap;\r
    }\r
\r
    .avm-card-actions .avm-btn.is-primary {\r
        flex: 1;\r
    }\r
\r
    /* 16px stops iOS from zooming into focused inputs. */\r
    .avm-root input,\r
    .avm-root textarea,\r
    .avm-root select {\r
        font-size: 16px !important;\r
    }\r
\r
    .avm-hide-sm {\r
        display: none;\r
    }\r
\r
    .avm-grid2 {\r
        grid-template-columns: 1fr;\r
    }\r
\r
    .avm-field-copy {\r
        opacity: 1;\r
    }\r
\r
    .avm-pill {\r
        height: 32px;\r
        padding: 0 11px;\r
        font-size: 13px;\r
    }\r
\r
    .avm-pill:not(.is-bound) {\r
        width: 32px;\r
        padding: 0;\r
    }\r
\r
    /* Quick picker as a bottom sheet instead of a dropdown. */\r
    .avm-pop.is-sheet {\r
        left: var(--avm-sheet-left, 0px) !important;\r
        right: 0;\r
        top: auto !important;\r
        bottom: calc(var(--avm-kb, 0px) + var(--avm-sheet-bottom, 0px));\r
        width: 100vw !important;\r
        max-height: calc(calc(var(--avm-vh, 1vh) * 70) - var(--avm-kb, 0px));\r
        border-radius: 20px 20px 0 0;\r
        border-bottom: 0;\r
        padding-bottom: env(safe-area-inset-bottom);\r
        animation: avm-sheet-in 0.24s cubic-bezier(0.2, 0.8, 0.2, 1);\r
        transition: transform 0.2s ease;\r
    }\r
\r
    .avm-pop.is-sheet .avm-pop-head {\r
        position: relative;\r
        padding-top: 20px;\r
        touch-action: none;\r
    }\r
\r
    .avm-pop.is-sheet .avm-grabber {\r
        display: block;\r
        position: absolute;\r
        top: 7px;\r
        left: 50%;\r
        width: 40px;\r
        height: 4px;\r
        margin-left: -20px;\r
        border-radius: 999px;\r
        background: rgba(128,128,128,0.36);\r
        background: color-mix(in srgb, var(--avm-fg) 30%, transparent);\r
    }\r
\r
    .avm-pop.is-sheet .avm-sheet-only {\r
        display: inline-grid;\r
    }\r
\r
    .avm-pop.is-sheet .avm-row {\r
        padding: 11px 10px;\r
    }\r
\r
    .avm-pop.is-sheet .avm-pop-foot button {\r
        padding: 14px 6px;\r
        font-size: 0.88em;\r
    }\r
}\r
\r
.avm-pop-titlebar {\r
    display: flex;\r
    align-items: center;\r
    gap: 6px;\r
}\r
\r
.avm-pop-titlebar .avm-pop-title {\r
    flex: 1;\r
}\r
\r
@keyframes avm-sheet-in {\r
    from { transform: translateY(100%); }\r
    to { transform: none; }\r
}\r
\r
@media (prefers-reduced-motion: reduce) {\r
    .avm-fab,\r
    .avm-panel,\r
    .avm-pill,\r
    .avm-pop,\r
    .avm-flash,\r
    .avm-pulse::after {\r
        animation: none;\r
        transition: none;\r
    }\r
}\r
\r
/* ---------- version marks and announcements ---------- */\r
\r
.avm-new {\r
    display: inline-block;\r
    margin-left: 6px;\r
    padding: 1px 6px;\r
    border-radius: 6px;\r
    background: #e5484d;\r
    color: #fff;\r
    font-size: 0.72em;\r
    font-weight: 700;\r
    line-height: 1.5;\r
    vertical-align: middle;\r
    letter-spacing: 0.02em;\r
}\r
\r
.avm-new.is-update {\r
    background: #2f9e6e;\r
}\r
\r
.avm-update {\r
    display: flex;\r
    flex-direction: column;\r
    gap: 8px;\r
    padding: 12px;\r
    border: 1px solid var(--avm-line);\r
    border-radius: 10px;\r
    background: var(--avm-surface);\r
}\r
\r
.avm-update-head {\r
    display: flex;\r
    align-items: center;\r
    gap: 8px;\r
    flex-wrap: wrap;\r
}\r
\r
.avm-update-head > span {\r
    display: flex;\r
    flex-direction: column;\r
    flex: 1;\r
    min-width: 120px;\r
}\r
\r
.avm-update-head small {\r
    font-size: 0.8em;\r
    color: var(--avm-muted);\r
}\r
\r
.avm-update .avm-switch-row {\r
    padding: 8px 0 0;\r
    border: 0;\r
    background: transparent;\r
}\r
\r
.avm-notice {\r
    background: var(--avm-theme-bg, transparent);\r
    text-align: left;\r
    line-height: 1.6;\r
}\r
\r
/* Shield major surfaces from blanket transparent backgrounds in host themes. */\r
:root:is([data-avm-theme="light"], [data-avm-theme="dark"]) :is(.avm-panel, .avm-pop, .avm-model-sheet) {\r
    background: var(--avm-theme-bg) !important;\r
}\r
\r
:root:is([data-avm-theme="light"], [data-avm-theme="dark"]) .avm-root small {\r
    opacity: 1;\r
}\r
\r
:root:is([data-avm-theme="light"], [data-avm-theme="dark"]) dialog.popup:has(.avm-notice) {\r
    background: var(--avm-theme-bg) !important;\r
    color: var(--avm-theme-fg);\r
    color-scheme: var(--avm-theme-scheme);\r
    text-shadow: none;\r
}\r
\r
.avm-notice h3 {\r
    margin: 0 0 8px;\r
    text-align: center;\r
}\r
\r
.avm-notice h4 {\r
    margin: 10px 0 4px;\r
}\r
\r
.avm-notice p {\r
    margin: 4px 0;\r
}\r
\r
.avm-notice ul {\r
    margin: 4px 0;\r
    padding-left: 1.4em;\r
}\r
\r
.avm-notice-title {\r
    font-weight: 600;\r
    margin: 6px 0;\r
}\r
\r
.avm-notice-title small {\r
    font-weight: 400;\r
    opacity: 0.7;\r
}\r
\r
.avm-notice-item + .avm-notice-item {\r
    margin-top: 12px;\r
    padding-top: 12px;\r
    border-top: 1px solid rgba(128, 128, 128, 0.3);\r
}\r
\r
.avm-notice-foot {\r
    margin-top: 12px;\r
    text-align: center;\r
    opacity: 0.8;\r
}\r
\r
/* Mounted inside another plugin's window. That window's own overlay can sit far above our usual\r
   z-index (SevenDaysCal: 2000002), and a shadow host with pointer-events:none passes that on to us. */\r
.avm-root.avm-backdrop.is-hosted { z-index: 2147483600; pointer-events: auto; }\r
.avm-root.avm-pill.is-hosted { z-index: 2147483601; pointer-events: auto; }\r
.avm-root.avm-pop.is-hosted { z-index: 2147483602; pointer-events: auto; }\r
\r
\r
/* ==========================================================================\r
   STAPI UI Overhaul — Inspired by BGStudio (Ins-Lux / Veil) & Sounds\r
   Clean neutral surfaces, hairline frames, two-row non-colliding header,\r
   custom dropdowns, balance badges, and zero ST native control leakage.\r
   ========================================================================== */\r
\r
/* Font Awesome 6 Free regular weight protection */\r
.avm-root i.fa-regular {\r
    font-family: "Font Awesome 6 Free" !important;\r
    font-weight: 400 !important;\r
}\r
\r
/* Refined Light Theme (crisp alabaster + Morandi accents) */\r
:root[data-avm-theme="light"] {\r
    --avm-theme-scheme: light;\r
    --avm-theme-bg: #f5f4f1;\r
    --avm-theme-fg: #262524;\r
    --avm-theme-muted: #787570;\r
    --avm-theme-faint: #eceae5;\r
    --avm-theme-line: #e2dfd9;\r
    --avm-theme-surface: #fbfaf8;\r
    --avm-theme-input: #ffffff;\r
    --avm-theme-accent: #5c6f84;\r
    --avm-theme-accent-soft: #e6ebf0;\r
    --avm-theme-accent-ink: #ffffff;\r
    --avm-theme-primary-hover: #4b5d70;\r
    --avm-theme-ok: #6d8474;\r
    --avm-theme-warn: #a88a67;\r
    --avm-theme-danger: #a86b6b;\r
    --avm-theme-shadow: 0 20px 56px rgba(32, 30, 26, 0.13), 0 2px 10px rgba(32, 30, 26, 0.06);\r
}\r
\r
/* Refined Dark Theme (obsidian charcoal + Morandi muted tones) */\r
:root[data-avm-theme="dark"] {\r
    --avm-theme-scheme: dark;\r
    --avm-theme-bg: #121316;\r
    --avm-theme-fg: #ebe9e4;\r
    --avm-theme-muted: #93908a;\r
    --avm-theme-faint: rgba(235, 233, 228, 0.06);\r
    --avm-theme-line: rgba(235, 233, 228, 0.09);\r
    --avm-theme-surface: #191a1f;\r
    --avm-theme-input: #15161b;\r
    --avm-theme-accent: #8fa3b8;\r
    --avm-theme-accent-soft: rgba(143, 163, 184, 0.16);\r
    --avm-theme-accent-ink: #12161c;\r
    --avm-theme-primary-hover: #a5b7c9;\r
    --avm-theme-ok: #8fa696;\r
    --avm-theme-warn: #c4ab8c;\r
    --avm-theme-danger: #c28d8d;\r
    --avm-theme-danger-ink: #1c1212;\r
    --avm-theme-shadow: 0 24px 64px rgba(0, 0, 0, 0.62), 0 2px 12px rgba(0, 0, 0, 0.35);\r
}\r
\r
/* Auto (Follow ST SmartTheme with anti-bleed opaque backdrop) */\r
:root[data-avm-theme="auto"] .avm-root {\r
    --avm-bg: var(--SmartThemeBlurTintColor, rgba(18, 19, 24, 0.96));\r
    --avm-line: var(--SmartThemeBorderColor, rgba(255, 255, 255, 0.11));\r
    --avm-surface: rgba(128, 128, 128, 0.09);\r
    --avm-faint: rgba(128, 128, 128, 0.14);\r
    --avm-input-bg: rgba(128, 128, 128, 0.11);\r
}\r
@supports (background: rgb(from red r g b / 0.97)) {\r
    :root[data-avm-theme="auto"] .avm-root {\r
        --avm-bg: rgb(from var(--SmartThemeChatTintColor, #14151a) r g b / 0.97);\r
    }\r
}\r
\r
/* Additional Curated Morandi Themes */\r
:root[data-avm-theme="sage"] {\r
    --avm-theme-scheme: light;\r
    --avm-theme-bg: #eef2ee;\r
    --avm-theme-fg: #212c25;\r
    --avm-theme-muted: #68786e;\r
    --avm-theme-faint: #e2e9e3;\r
    --avm-theme-line: #d4dfd6;\r
    --avm-theme-surface: #f7faf7;\r
    --avm-theme-input: #ffffff;\r
    --avm-theme-accent: #526e5e;\r
    --avm-theme-accent-soft: #dde8e1;\r
    --avm-theme-accent-ink: #ffffff;\r
    --avm-theme-primary-hover: #425b4d;\r
    --avm-theme-ok: #5c7c68;\r
    --avm-theme-warn: #9e8462;\r
    --avm-theme-danger: #a86b6b;\r
    --avm-theme-shadow: 0 20px 56px rgba(24, 38, 29, 0.13), 0 2px 10px rgba(24, 38, 29, 0.06);\r
}\r
\r
:root[data-avm-theme="rose"] {\r
    --avm-theme-scheme: light;\r
    --avm-theme-bg: #f6f1f1;\r
    --avm-theme-fg: #2c2325;\r
    --avm-theme-muted: #827275;\r
    --avm-theme-faint: #ece3e4;\r
    --avm-theme-line: #e3d6d8;\r
    --avm-theme-surface: #fcf9f9;\r
    --avm-theme-input: #ffffff;\r
    --avm-theme-accent: #9c6d74;\r
    --avm-theme-accent-soft: #efe1e3;\r
    --avm-theme-accent-ink: #ffffff;\r
    --avm-theme-primary-hover: #875b62;\r
    --avm-theme-ok: #6c8475;\r
    --avm-theme-warn: #a88a68;\r
    --avm-theme-danger: #b0676c;\r
    --avm-theme-shadow: 0 20px 56px rgba(46, 28, 32, 0.12), 0 2px 10px rgba(46, 28, 32, 0.05);\r
}\r
\r
:root[data-avm-theme="latte"] {\r
    --avm-theme-scheme: light;\r
    --avm-theme-bg: #f4efe8;\r
    --avm-theme-fg: #2b241d;\r
    --avm-theme-muted: #807365;\r
    --avm-theme-faint: #e9e1d6;\r
    --avm-theme-line: #dfd5c7;\r
    --avm-theme-surface: #fbf8f4;\r
    --avm-theme-input: #ffffff;\r
    --avm-theme-accent: #8c6d53;\r
    --avm-theme-accent-soft: #ede3d8;\r
    --avm-theme-accent-ink: #ffffff;\r
    --avm-theme-primary-hover: #755942;\r
    --avm-theme-ok: #6e826d;\r
    --avm-theme-warn: #a68255;\r
    --avm-theme-danger: #a86965;\r
    --avm-theme-shadow: 0 20px 56px rgba(48, 36, 24, 0.13), 0 2px 10px rgba(48, 36, 24, 0.06);\r
}\r
\r
:root[data-avm-theme="midnight"] {\r
    --avm-theme-scheme: dark;\r
    --avm-theme-bg: #101715;\r
    --avm-theme-fg: #e5ece8;\r
    --avm-theme-muted: #85968d;\r
    --avm-theme-faint: rgba(220, 238, 228, 0.06);\r
    --avm-theme-line: rgba(220, 238, 228, 0.1);\r
    --avm-theme-surface: #16201d;\r
    --avm-theme-input: #121b18;\r
    --avm-theme-accent: #84a994;\r
    --avm-theme-accent-soft: rgba(132, 169, 148, 0.16);\r
    --avm-theme-accent-ink: #0f1914;\r
    --avm-theme-primary-hover: #9abca8;\r
    --avm-theme-ok: #88ab95;\r
    --avm-theme-warn: #c4ab88;\r
    --avm-theme-danger: #c28a8a;\r
    --avm-theme-danger-ink: #1c1010;\r
    --avm-theme-shadow: 0 24px 64px rgba(0, 0, 0, 0.65), 0 2px 12px rgba(0, 0, 0, 0.35);\r
}\r
\r
:root[data-avm-theme="plum"] {\r
    --avm-theme-scheme: dark;\r
    --avm-theme-bg: #151219;\r
    --avm-theme-fg: #eee9f2;\r
    --avm-theme-muted: #988fa3;\r
    --avm-theme-faint: rgba(235, 226, 245, 0.06);\r
    --avm-theme-line: rgba(235, 226, 245, 0.1);\r
    --avm-theme-surface: #1d1923;\r
    --avm-theme-input: #18141d;\r
    --avm-theme-accent: #a996b8;\r
    --avm-theme-accent-soft: rgba(169, 150, 184, 0.16);\r
    --avm-theme-accent-ink: #17121c;\r
    --avm-theme-primary-hover: #bcaac9;\r
    --avm-theme-ok: #8ca696;\r
    --avm-theme-warn: #c7ae8e;\r
    --avm-theme-danger: #c48b94;\r
    --avm-theme-danger-ink: #1e1013;\r
    --avm-theme-shadow: 0 24px 64px rgba(0, 0, 0, 0.65), 0 2px 12px rgba(0, 0, 0, 0.35);\r
}\r
\r
/* Shield all non-auto themes from host theme transparency */\r
:root:not([data-avm-theme="auto"]) {\r
    --avm-theme-filter: none;\r
    --avm-theme-text-shadow: none;\r
}\r
:root:not([data-avm-theme="auto"]) :is(.avm-panel, .avm-pop, .avm-model-sheet) {\r
    background: var(--avm-theme-bg) !important;\r
}\r
\r
.avm-root {\r
    font-family: -apple-system, BlinkMacSystemFont, "SF Pro Display", "PingFang SC", "Noto Sans SC", var(--mainFontFamily, sans-serif) !important;\r
    font-size: 13px;\r
    font-variant-numeric: tabular-nums;\r
    -webkit-font-smoothing: antialiased;\r
}\r
\r
.avm-root.avm-panel {\r
    border-left: 1px solid var(--avm-line) !important;\r
    box-shadow: var(--avm-shadow) !important;\r
}\r
\r
/* ---------- Two-Row Non-Colliding Modal Header ---------- */\r
.avm-head {\r
    display: flex !important;\r
    flex-direction: column !important;\r
    align-items: stretch !important;\r
    gap: 8px !important;\r
    padding: 11px 14px 10px !important;\r
    border-bottom: 1px solid var(--avm-line) !important;\r
    background: var(--avm-bg);\r
}\r
\r
.avm-head-top {\r
    display: flex;\r
    align-items: center;\r
    justify-content: space-between;\r
    gap: 8px;\r
    width: 100%;\r
    min-width: 0;\r
}\r
\r
.avm-head-channel-row {\r
    display: flex;\r
    align-items: center;\r
    gap: 7px;\r
    min-width: 0;\r
    flex: 1 1 auto;\r
}\r
\r
.avm-status-dot {\r
    width: 7px;\r
    height: 7px;\r
    border-radius: 50%;\r
    flex: none;\r
    background: var(--avm-ok);\r
    box-shadow: 0 0 0 3px color-mix(in srgb, var(--avm-ok) 22%, transparent);\r
}\r
\r
.avm-channel-pill {\r
    display: inline-flex;\r
    align-items: center;\r
    max-width: 100%;\r
    padding: 3px 10px;\r
    border-radius: 999px;\r
    background: var(--avm-faint);\r
    border: 1px solid var(--avm-line);\r
    color: var(--avm-fg);\r
    font-size: 12px;\r
    font-weight: 650;\r
    letter-spacing: 0.01em;\r
    line-height: 1.3;\r
    overflow: hidden;\r
    text-overflow: ellipsis;\r
    white-space: nowrap;\r
}\r
\r
.avm-head-actions {\r
    flex: 0 0 auto;\r
    display: flex;\r
    align-items: center;\r
    gap: 4px;\r
}\r
\r
.avm-head-actions .avm-icon-btn {\r
    width: 30px !important;\r
    height: 30px !important;\r
    border-radius: 8px !important;\r
    border: 1px solid transparent !important;\r
    background: transparent !important;\r
    color: var(--avm-muted) !important;\r
    font-size: 13px;\r
}\r
\r
.avm-head-actions .avm-icon-btn:hover,\r
.avm-head-actions .avm-icon-btn.is-on {\r
    background: var(--avm-faint) !important;\r
    border-color: var(--avm-line) !important;\r
    color: var(--avm-fg) !important;\r
}\r
\r
/* Row 2: Full-width dedicated model strip — zero collision, single crisp line */\r
.avm-head-model-bar {\r
    display: flex;\r
    align-items: center;\r
    gap: 8px;\r
    width: 100%;\r
    min-width: 0;\r
    padding: 6px 10px;\r
    border-radius: 9px;\r
    background: var(--avm-surface) !important;\r
    border: 1px solid var(--avm-line) !important;\r
    text-align: left;\r
    cursor: pointer;\r
    transition: border-color 0.14s ease, background-color 0.14s ease;\r
}\r
\r
.avm-head-model-bar:hover {\r
    border-color: var(--avm-accent) !important;\r
}\r
\r
.avm-head-model-bar:active {\r
    transform: scale(0.99);\r
}\r
\r
.avm-head-model-caret {\r
    flex: none;\r
    font-size: 10.5px;\r
    color: var(--avm-muted);\r
    margin-left: 2px;\r
}\r
\r
.avm-model-tag {\r
    flex: none;\r
    font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;\r
    font-size: 9.5px;\r
    font-weight: 700;\r
    letter-spacing: 0.08em;\r
    padding: 2px 6px;\r
    border-radius: 5px;\r
    background: var(--avm-accent-soft);\r
    color: var(--avm-accent);\r
    line-height: 1.2;\r
}\r
\r
.avm-header-model {\r
    flex: 1 1 auto;\r
    min-width: 0;\r
    font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;\r
    font-size: 12px;\r
    font-weight: 600;\r
    line-height: 1.35;\r
    color: var(--avm-fg);\r
    white-space: nowrap !important;\r
    overflow-x: auto;\r
    scrollbar-width: none;\r
    user-select: text;\r
}\r
.avm-header-model::-webkit-scrollbar {\r
    display: none;\r
}\r
\r
/* ---------- Body, Toolbar, Unified Listbar & Compact Cards ---------- */\r
.avm-body {\r
    padding: 12px 14px 18px !important;\r
    gap: 10px !important;\r
    scrollbar-width: thin;\r
    scrollbar-color: var(--avm-line) transparent;\r
}\r
\r
.avm-toolbar {\r
    gap: 6px !important;\r
}\r
\r
.avm-listbar {\r
    display: flex !important;\r
    align-items: center !important;\r
    justify-content: space-between !important;\r
    gap: 6px !important;\r
    min-height: 28px !important;\r
    margin-top: -2px !important;\r
}\r
\r
.avm-list-count {\r
    font-size: 11.5px !important;\r
    font-weight: 500;\r
    color: var(--avm-muted) !important;\r
    white-space: nowrap;\r
}\r
\r
.avm-listbar-tools {\r
    display: inline-flex;\r
    align-items: center;\r
    gap: 5px;\r
    flex-wrap: nowrap;\r
}\r
\r
/* Strictly unify ALL listbar pills (sort dropdown, dedupe, batch delete) to identical size & font */\r
.avm-root .avm-chip-control,\r
.avm-root .avm-select-wrap.is-compact .avm-select-trigger {\r
    height: 28px !important;\r
    min-height: 28px !important;\r
    padding: 0 9px !important;\r
    border-radius: 999px !important;\r
    border: 1px solid var(--avm-line) !important;\r
    background: var(--avm-surface) !important;\r
    color: var(--avm-muted) !important;\r
    font-size: 11.5px !important;\r
    font-weight: 550 !important;\r
    line-height: 1 !important;\r
    gap: 5px !important;\r
    display: inline-flex !important;\r
    align-items: center !important;\r
    white-space: nowrap !important;\r
    transition: background-color 0.14s ease, color 0.14s ease, border-color 0.14s ease !important;\r
}\r
\r
.avm-root .avm-chip-control:hover,\r
.avm-root .avm-select-wrap.is-compact .avm-select-trigger:hover:not(:disabled) {\r
    background: var(--avm-faint) !important;\r
    color: var(--avm-fg) !important;\r
}\r
\r
.avm-root .avm-chip-control.is-active-pill {\r
    border-color: var(--avm-accent) !important;\r
    background: var(--avm-accent-soft) !important;\r
    color: var(--avm-accent) !important;\r
}\r
\r
.avm-root .avm-chip-control.is-on {\r
    border-color: var(--avm-danger) !important;\r
    background: color-mix(in srgb, var(--avm-danger) 12%, transparent) !important;\r
    color: var(--avm-danger) !important;\r
}\r
\r
.avm-list {\r
    gap: 9px !important;\r
}\r
\r
.avm-root .avm-card {\r
    position: relative;\r
    padding: 11px 12px !important;\r
    gap: 8px !important;\r
    border-radius: 13px !important;\r
    border: 1px solid var(--avm-line) !important;\r
    background: var(--avm-surface) !important;\r
    box-shadow: 0 1px 2px rgba(0, 0, 0, 0.035);\r
    transition: border-color 0.15s ease, box-shadow 0.15s ease !important;\r
}\r
\r
/* Active API card gets a serene Morandi accent hairline & subtle glow */\r
.avm-root .avm-card.is-active {\r
    border-color: color-mix(in srgb, var(--avm-accent) 46%, var(--avm-line)) !important;\r
    box-shadow: inset 3px 0 0 var(--avm-accent), 0 2px 10px color-mix(in srgb, var(--avm-accent) 9%, transparent) !important;\r
}\r
\r
.avm-root .avm-card:hover {\r
    border-color: color-mix(in srgb, var(--avm-fg) 22%, var(--avm-line)) !important;\r
}\r
\r
.avm-root .avm-avatar {\r
    width: 30px !important;\r
    height: 30px !important;\r
    border-radius: 9px !important;\r
    font-size: 11.5px !important;\r
    font-weight: 700 !important;\r
}\r
\r
.avm-root .avm-card-name {\r
    font-size: 13.5px !important;\r
    font-weight: 650 !important;\r
    letter-spacing: -0.01em;\r
}\r
\r
.avm-root .avm-card-host {\r
    font-size: 11.5px !important;\r
    color: var(--avm-muted) !important;\r
}\r
\r
/* Unified sleek inset strip for URL + Key */\r
.avm-root .avm-card-fields {\r
    gap: 0 !important;\r
    border-radius: 9px;\r
    border: 1px solid var(--avm-line);\r
    background: var(--avm-faint);\r
    overflow: hidden;\r
}\r
\r
.avm-root .avm-field {\r
    height: 29px !important;\r
    padding: 0 9px !important;\r
    border-radius: 0 !important;\r
    border: 0 !important;\r
    background: transparent !important;\r
    font-size: 11.5px !important;\r
    transition: background-color 0.14s ease !important;\r
}\r
\r
.avm-root .avm-field + .avm-field {\r
    border-top: 1px solid var(--avm-line) !important;\r
}\r
\r
.avm-root .avm-field:hover:not(:disabled) {\r
    background: color-mix(in srgb, var(--avm-surface) 65%, transparent) !important;\r
}\r
\r
.avm-root .avm-badge {\r
    padding: 2px 7px !important;\r
    border-radius: 999px !important;\r
    font-size: 11px !important;\r
    font-weight: 600 !important;\r
    border: 1px solid transparent;\r
}\r
\r
.avm-root .avm-badge.is-ok,\r
.avm-root .avm-badge.is-balance {\r
    background: color-mix(in srgb, var(--avm-ok) 13%, transparent) !important;\r
    color: var(--avm-ok) !important;\r
    border-color: color-mix(in srgb, var(--avm-ok) 22%, transparent) !important;\r
}\r
\r
.avm-root .avm-badge.is-muted {\r
    background: var(--avm-faint) !important;\r
    color: var(--avm-muted) !important;\r
    opacity: 0.78;\r
}\r
\r
.avm-root .avm-card-actions {\r
    gap: 6px !important;\r
    padding-top: 2px;\r
}\r
\r
.avm-root .avm-btn {\r
    min-height: 32px !important;\r
    padding: 0 11px !important;\r
    border-radius: 9px !important;\r
    font-size: 12.5px !important;\r
    font-weight: 600 !important;\r
    border: 1px solid var(--avm-line) !important;\r
    background: var(--avm-faint) !important;\r
    color: var(--avm-fg) !important;\r
}\r
\r
.avm-root .avm-btn:hover:not(:disabled) {\r
    background: color-mix(in srgb, var(--avm-faint) 65%, var(--avm-fg) 10%) !important;\r
}\r
\r
.avm-root .avm-btn.is-primary {\r
    border-color: transparent !important;\r
    background: var(--avm-accent) !important;\r
    color: var(--avm-accent-ink) !important;\r
}\r
\r
.avm-root .avm-btn.is-primary:hover:not(:disabled) {\r
    background: var(--avm-primary-hover) !important;\r
}\r
\r
.avm-root .avm-btn.is-confirm {\r
    border-color: transparent !important;\r
    background: var(--avm-danger) !important;\r
    color: var(--avm-theme-danger-ink, #fff) !important;\r
}\r
\r
.avm-root .avm-icon-btn {\r
    width: 30px !important;\r
    height: 30px !important;\r
    border-radius: 8px !important;\r
}\r
\r
/* 2-Column Theme Swatch Picker Grid (BGStudio style) */\r
.avm-root .avm-theme-settings {\r
    padding: 12px !important;\r
    border-radius: 13px !important;\r
    border: 1px solid var(--avm-line) !important;\r
    background: var(--avm-surface) !important;\r
}\r
\r
.avm-theme-grid {\r
    display: grid;\r
    grid-template-columns: repeat(2, minmax(0, 1fr));\r
    gap: 7px;\r
    margin-bottom: 8px;\r
}\r
\r
.avm-theme-card-opt {\r
    position: relative;\r
    display: block;\r
    margin: 0;\r
    cursor: pointer;\r
}\r
\r
.avm-theme-card-opt input {\r
    position: absolute;\r
    opacity: 0;\r
    pointer-events: none;\r
}\r
\r
.avm-theme-card-inner {\r
    display: flex;\r
    align-items: center;\r
    justify-content: space-between;\r
    gap: 6px;\r
    padding: 8px 10px;\r
    border-radius: 10px;\r
    border: 1px solid var(--avm-line);\r
    background: var(--avm-bg);\r
    color: var(--avm-fg);\r
    font-size: 12px;\r
    font-weight: 550;\r
    transition: border-color 0.15s ease, background-color 0.15s ease, box-shadow 0.15s ease;\r
}\r
\r
.avm-theme-card-opt:hover .avm-theme-card-inner {\r
    border-color: color-mix(in srgb, var(--avm-fg) 26%, var(--avm-line));\r
}\r
\r
.avm-theme-card-opt input:checked + .avm-theme-card-inner {\r
    border-color: var(--avm-accent);\r
    background: var(--avm-accent-soft);\r
    box-shadow: inset 0 0 0 1px var(--avm-accent);\r
    font-weight: 650;\r
}\r
\r
.avm-theme-card-label {\r
    display: inline-flex;\r
    align-items: center;\r
    gap: 6px;\r
    min-width: 0;\r
    overflow: hidden;\r
    text-overflow: ellipsis;\r
    white-space: nowrap;\r
}\r
\r
.avm-theme-card-label i {\r
    font-size: 11px;\r
    opacity: 0.78;\r
}\r
\r
.avm-theme-swatches {\r
    display: inline-flex;\r
    align-items: center;\r
    gap: 3px;\r
    flex: none;\r
}\r
\r
.avm-theme-swatches i {\r
    display: block;\r
    width: 9px;\r
    height: 9px;\r
    border-radius: 50%;\r
    border: 1px solid rgba(128, 128, 128, 0.35);\r
}\r
\r
/* ---------- Hard-Reset & Elevate ALL Inputs, Textareas, Selects ---------- */\r
.avm-root input[type="text"],\r
.avm-root input[type="search"],\r
.avm-root input[type="url"],\r
.avm-root input[type="password"],\r
.avm-root input[type="number"],\r
.avm-root textarea,\r
.avm-root select {\r
    appearance: none !important;\r
    -webkit-appearance: none !important;\r
    background-image: none;\r
    box-shadow: none !important;\r
    text-shadow: none !important;\r
    box-sizing: border-box !important;\r
    font-family: inherit !important;\r
}\r
\r
.avm-root .avm-label input[type="text"],\r
.avm-root .avm-label input[type="url"],\r
.avm-root .avm-label textarea,\r
.avm-root .avm-paste textarea,\r
.avm-root .avm-dialog-input {\r
    width: 100% !important;\r
    min-height: 36px !important;\r
    margin: 0 !important;\r
    padding: 8px 11px !important;\r
    border: 1px solid var(--avm-line) !important;\r
    border-radius: 9px !important;\r
    background: var(--avm-input-bg) !important;\r
    color: var(--avm-fg) !important;\r
    font-size: 13px !important;\r
    font-weight: 450 !important;\r
    line-height: 1.45 !important;\r
    transition: border-color 0.15s ease, box-shadow 0.15s ease !important;\r
}\r
\r
.avm-root .avm-label textarea,\r
.avm-root .avm-paste textarea {\r
    min-height: 64px !important;\r
    resize: vertical;\r
}\r
\r
.avm-root .avm-label input::placeholder,\r
.avm-root .avm-label textarea::placeholder,\r
.avm-root .avm-paste textarea::placeholder,\r
.avm-root .avm-search input::placeholder,\r
.avm-root .avm-dialog-input::placeholder {\r
    color: var(--avm-muted) !important;\r
    opacity: 0.72 !important;\r
}\r
\r
.avm-root .avm-label input:hover:not(:focus),\r
.avm-root .avm-label textarea:hover:not(:focus),\r
.avm-root .avm-paste textarea:hover:not(:focus) {\r
    border-color: color-mix(in srgb, var(--avm-fg) 24%, var(--avm-line)) !important;\r
}\r
\r
.avm-root .avm-label input:focus,\r
.avm-root .avm-label textarea:focus,\r
.avm-root .avm-paste textarea:focus,\r
.avm-root .avm-dialog-input:focus {\r
    border-color: var(--avm-accent) !important;\r
    box-shadow: 0 0 0 3px var(--avm-accent-soft) !important;\r
    outline: none !important;\r
}\r
\r
/* Search bar (list + model picker + quick pop) */\r
.avm-root .avm-search {\r
    height: 34px !important;\r
    padding: 0 10px !important;\r
    border: 1px solid var(--avm-line) !important;\r
    border-radius: 9px !important;\r
    background: var(--avm-input-bg) !important;\r
    transition: border-color 0.15s ease, box-shadow 0.15s ease !important;\r
}\r
\r
.avm-root .avm-search:focus-within {\r
    border-color: var(--avm-accent) !important;\r
    box-shadow: 0 0 0 3px var(--avm-accent-soft) !important;\r
}\r
\r
.avm-root .avm-search input {\r
    border: 0 !important;\r
    background: transparent !important;\r
    box-shadow: none !important;\r
    padding: 0 !important;\r
    margin: 0 !important;\r
    height: 100% !important;\r
    font-size: 12.5px !important;\r
    color: var(--avm-fg) !important;\r
    outline: none !important;\r
}\r
\r
.avm-root .avm-combo input {\r
    padding-right: 62px !important;\r
}\r
\r
/* ---------- Custom Sleek Dropdown (Replaces Native <select>) ---------- */\r
.avm-select-wrap {\r
    position: relative;\r
    width: 100%;\r
}\r
\r
.avm-select-wrap.is-compact {\r
    width: auto;\r
}\r
\r
.avm-select-trigger {\r
    width: 100%;\r
    min-height: 36px;\r
    padding: 7px 11px;\r
    display: inline-flex;\r
    align-items: center;\r
    gap: 8px;\r
    border: 1px solid var(--avm-line) !important;\r
    border-radius: 9px !important;\r
    background: var(--avm-input-bg) !important;\r
    color: var(--avm-fg) !important;\r
    font-size: 13px;\r
    font-weight: 450;\r
    text-align: left;\r
    cursor: pointer;\r
    transition: border-color 0.15s ease, box-shadow 0.15s ease, background-color 0.15s ease;\r
}\r
\r
.avm-select-wrap.is-compact .avm-select-trigger {\r
    width: auto;\r
    min-height: 27px;\r
    height: 27px;\r
    padding: 0 9px;\r
    border-radius: 999px !important;\r
    border-color: var(--avm-line) !important;\r
    background: var(--avm-surface) !important;\r
    color: var(--avm-muted) !important;\r
    font-size: 11.5px;\r
    font-weight: 550;\r
    gap: 5px;\r
}\r
\r
.avm-select-wrap.is-compact .avm-select-trigger:hover:not(:disabled) {\r
    background: var(--avm-faint) !important;\r
    color: var(--avm-fg) !important;\r
}\r
\r
.avm-select-trigger:hover:not(:disabled) {\r
    border-color: color-mix(in srgb, var(--avm-fg) 24%, var(--avm-line)) !important;\r
}\r
\r
.avm-select-wrap.is-open .avm-select-trigger {\r
    border-color: var(--avm-accent) !important;\r
    box-shadow: 0 0 0 3px var(--avm-accent-soft) !important;\r
}\r
\r
.avm-select-val {\r
    flex: 1;\r
    min-width: 0;\r
    overflow: hidden;\r
    text-overflow: ellipsis;\r
    white-space: nowrap;\r
}\r
\r
.avm-select-lead {\r
    font-size: 0.92em;\r
    opacity: 0.8;\r
}\r
\r
.avm-select-caret {\r
    flex: none;\r
    font-size: 0.7em;\r
    opacity: 0.6;\r
    transition: transform 0.16s ease;\r
}\r
\r
.avm-select-wrap.is-open .avm-select-caret {\r
    transform: rotate(180deg);\r
    opacity: 1;\r
}\r
\r
.avm-select-menu {\r
    position: absolute;\r
    left: 0;\r
    right: 0;\r
    top: calc(100% + 5px);\r
    z-index: 60;\r
    max-height: 240px;\r
    overflow-y: auto;\r
    overscroll-behavior: contain;\r
    padding: 4px;\r
    border: 1px solid var(--avm-line);\r
    border-radius: 11px;\r
    background: var(--avm-bg);\r
    box-shadow: 0 12px 32px rgba(0, 0, 0, 0.28), 0 2px 8px rgba(0, 0, 0, 0.14);\r
    display: flex;\r
    flex-direction: column;\r
    gap: 2px;\r
    animation: avm-pop-in 0.12s ease-out;\r
}\r
\r
.avm-select-menu[hidden] {\r
    display: none !important;\r
}\r
\r
.avm-select-wrap.is-compact .avm-select-menu {\r
    left: auto;\r
    right: 0;\r
    min-width: 146px;\r
}\r
\r
.avm-select-group {\r
    padding: 6px 9px 3px;\r
    font-size: 10.5px;\r
    font-weight: 700;\r
    color: var(--avm-muted);\r
    letter-spacing: 0.04em;\r
}\r
\r
.avm-select-opt {\r
    display: flex;\r
    align-items: center;\r
    justify-content: space-between;\r
    gap: 8px;\r
    width: 100%;\r
    padding: 7px 9px;\r
    border: 0 !important;\r
    border-radius: 7px !important;\r
    background: transparent !important;\r
    color: var(--avm-fg) !important;\r
    font-size: 12.5px;\r
    font-weight: 450;\r
    text-align: left;\r
    cursor: pointer;\r
    transition: background-color 0.12s ease, color 0.12s ease;\r
}\r
\r
.avm-select-opt:hover {\r
    background: var(--avm-faint) !important;\r
}\r
\r
.avm-select-opt.is-selected {\r
    background: var(--avm-accent-soft) !important;\r
    color: var(--avm-accent) !important;\r
    font-weight: 600;\r
}\r
\r
.avm-select-opt i.fa-check {\r
    font-size: 11px;\r
    flex: none;\r
}\r
\r
/* ---------- Custom Toggle Switch (BGStudio .bgs-switch style) ---------- */\r
.avm-root .avm-switch-row {\r
    padding: 11px 12px !important;\r
    border-radius: 12px !important;\r
    border: 1px solid var(--avm-line) !important;\r
    background: var(--avm-surface) !important;\r
}\r
\r
.avm-root input.avm-switch {\r
    appearance: none !important;\r
    -webkit-appearance: none !important;\r
    position: relative !important;\r
    flex: none !important;\r
    width: 40px !important;\r
    height: 22px !important;\r
    min-width: 40px !important;\r
    min-height: 22px !important;\r
    margin: 0 !important;\r
    padding: 0 !important;\r
    border: 0 !important;\r
    border-radius: 999px !important;\r
    background: rgba(128, 128, 128, 0.34) !important;\r
    box-shadow: none !important;\r
    cursor: pointer !important;\r
    transition: background-color 0.16s ease !important;\r
}\r
\r
.avm-root input.avm-switch::before,\r
.avm-root input.avm-switch:checked::before {\r
    content: none !important;\r
    display: none !important;\r
}\r
\r
.avm-root input.avm-switch::after {\r
    content: '' !important;\r
    position: absolute !important;\r
    top: 3px !important;\r
    left: 3px !important;\r
    width: 16px !important;\r
    height: 16px !important;\r
    border-radius: 50% !important;\r
    background: #fff !important;\r
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.32) !important;\r
    transition: transform 0.16s cubic-bezier(0.2, 0.85, 0.3, 1) !important;\r
}\r
\r
.avm-root input.avm-switch:checked {\r
    background: var(--avm-accent) !important;\r
}\r
\r
.avm-root input.avm-switch:checked::after {\r
    transform: translate3d(18px, 0, 0) !important;\r
}\r
\r
/* ---------- Custom Checkboxes ---------- */\r
.avm-root input[type="checkbox"]:not(.avm-switch) {\r
    appearance: none !important;\r
    -webkit-appearance: none !important;\r
    position: relative !important;\r
    display: inline-grid !important;\r
    place-content: center !important;\r
    width: 17px !important;\r
    height: 17px !important;\r
    min-width: 17px !important;\r
    min-height: 17px !important;\r
    margin: 0 !important;\r
    padding: 0 !important;\r
    border: 1.5px solid var(--avm-line) !important;\r
    border-radius: 5px !important;\r
    background: var(--avm-input-bg) !important;\r
    box-shadow: none !important;\r
    cursor: pointer !important;\r
    transition: background-color 0.14s ease, border-color 0.14s ease !important;\r
}\r
\r
.avm-root input[type="checkbox"]:not(.avm-switch)::before,\r
.avm-root input[type="checkbox"]:not(.avm-switch):checked::before {\r
    content: none !important;\r
    display: none !important;\r
}\r
\r
.avm-root input[type="checkbox"]:not(.avm-switch):checked {\r
    background: var(--avm-accent) !important;\r
    border-color: var(--avm-accent) !important;\r
}\r
\r
.avm-root input[type="checkbox"]:not(.avm-switch):checked::after {\r
    content: '' !important;\r
    width: 4.5px;\r
    height: 8.5px;\r
    border: solid var(--avm-accent-ink, #fff);\r
    border-width: 0 2px 2px 0;\r
    transform: rotate(45deg) translate(-0.5px, -0.5px);\r
}\r
\r
/* ---------- Custom Range Slider ---------- */\r
.avm-root input[type="range"] {\r
    appearance: none !important;\r
    -webkit-appearance: none !important;\r
    height: 5px !important;\r
    border-radius: 999px !important;\r
    background: var(--avm-line) !important;\r
    border: 0 !important;\r
    padding: 0 !important;\r
    outline: none !important;\r
}\r
\r
.avm-root input[type="range"]::-webkit-slider-thumb {\r
    appearance: none !important;\r
    -webkit-appearance: none !important;\r
    width: 16px !important;\r
    height: 16px !important;\r
    border-radius: 50% !important;\r
    background: var(--avm-accent) !important;\r
    border: 2px solid #fff !important;\r
    box-shadow: 0 1px 4px rgba(0, 0, 0, 0.28) !important;\r
    cursor: pointer !important;\r
}\r
\r
/* ---------- Built-in Sleek Modal Dialog ---------- */\r
.avm-panel-layer > .avm-dialog-overlay,\r
.avm-dialog-overlay {\r
    position: fixed !important;\r
    inset: 0 !important;\r
    z-index: 2147483646 !important;\r
    pointer-events: auto !important;\r
    display: grid !important;\r
    place-items: center !important;\r
    padding: 18px !important;\r
    background: rgba(0, 0, 0, 0.54) !important;\r
    backdrop-filter: blur(4px);\r
    animation: avm-fade-in 0.14s ease-out;\r
    transition: opacity 0.12s ease;\r
}\r
\r
.avm-dialog-box {\r
    width: 100%;\r
    max-width: 350px;\r
    padding: 18px;\r
    border-radius: 14px;\r
    border: 1px solid var(--avm-line);\r
    background: var(--avm-bg);\r
    box-shadow: var(--avm-shadow);\r
    display: flex;\r
    flex-direction: column;\r
    gap: 10px;\r
    animation: avm-pop-in 0.14s ease-out;\r
}\r
\r
.avm-dialog-title {\r
    font-size: 14.5px;\r
    font-weight: 700;\r
    color: var(--avm-fg);\r
}\r
\r
.avm-dialog-text {\r
    font-size: 12.5px;\r
    line-height: 1.5;\r
    color: var(--avm-muted);\r
    white-space: pre-line;\r
}\r
\r
.avm-dialog-actions {\r
    display: flex;\r
    justify-content: flex-end;\r
    gap: 8px;\r
    margin-top: 4px;\r
}\r
\r
@keyframes avm-fade-in {\r
    from { opacity: 0; }\r
    to { opacity: 1; }\r
}\r
\r
#avm_menu_entry.is-updatable::after {\r
    content: '';\r
    width: 7px;\r
    height: 7px;\r
    border-radius: 50%;\r
    background: var(--SmartThemeQuoteColor, #60a5fa);\r
    margin-left: auto;\r
    flex: none;\r
}\r
\r
@media (max-width: 768px) {\r
    .avm-root .avm-chip-control,\r
    .avm-root .avm-select-wrap.is-compact .avm-select-trigger {\r
        height: 29px !important;\r
        min-height: 29px !important;\r
        font-size: 12px !important;\r
        padding: 0 9px !important;\r
    }\r
    .avm-list-count {\r
        font-size: 11.5px !important;\r
    }\r
    .avm-head {\r
        padding: 10px 12px 9px !important;\r
    }\r
}\r
\r
\r
/* ==========================================================================\r
   STAPI v1.1 — Main Segmented Tabs, Compact Card Mode, Wallet Modal & Usage View\r
   ========================================================================== */\r
\r
/* Top Segmented Tab Strip ([ 配置 | 拓展 | 用量 ]) */\r
.avm-main-tabs {\r
    display: grid;\r
    grid-template-columns: repeat(3, 1fr);\r
    gap: 4px;\r
    margin: 10px 14px 0;\r
    padding: 3px;\r
    border-radius: 10px;\r
    background: var(--avm-faint);\r
    border: 1px solid var(--avm-line);\r
    flex: none;\r
}\r
\r
.avm-main-tabs[hidden] {\r
    display: none !important;\r
}\r
\r
.avm-main-tab {\r
    display: inline-flex;\r
    align-items: center;\r
    justify-content: center;\r
    gap: 6px;\r
    height: 30px;\r
    border: 0 !important;\r
    border-radius: 7px !important;\r
    background: transparent !important;\r
    color: var(--avm-muted) !important;\r
    font-size: 12.5px;\r
    font-weight: 600;\r
    cursor: pointer;\r
    transition: background-color 0.15s ease, color 0.15s ease, box-shadow 0.15s ease;\r
}\r
\r
.avm-main-tab:hover {\r
    color: var(--avm-fg) !important;\r
}\r
\r
.avm-main-tab.is-on {\r
    background: var(--avm-surface) !important;\r
    color: var(--avm-fg) !important;\r
    box-shadow: 0 1px 4px rgba(0, 0, 0, 0.12);\r
}\r
\r
.avm-main-tab i {\r
    font-size: 11.5px;\r
    opacity: 0.82;\r
}\r
\r
/* Compact Single-Row Card Mode */\r
.avm-root .avm-card.avm-card-compact {\r
    padding: 7px 10px !important;\r
    gap: 0 !important;\r
    border-radius: 11px !important;\r
}\r
\r
.avm-compact-row {\r
    display: flex;\r
    align-items: center;\r
    gap: 6px;\r
    min-width: 0;\r
    width: 100%;\r
}\r
\r
.avm-compact-main {\r
    display: flex;\r
    align-items: center;\r
    gap: 8px;\r
    flex: 1 1 auto;\r
    min-width: 0;\r
    padding: 4px 2px;\r
    border: 0 !important;\r
    background: transparent !important;\r
    text-align: left;\r
    cursor: pointer;\r
}\r
\r
.avm-compact-dot {\r
    width: 7px;\r
    height: 7px;\r
    border-radius: 50%;\r
    flex: none;\r
    background: var(--avm-line);\r
}\r
\r
.avm-compact-dot.is-on {\r
    background: var(--avm-ok);\r
    box-shadow: 0 0 0 3px color-mix(in srgb, var(--avm-ok) 22%, transparent);\r
}\r
\r
.avm-compact-name {\r
    font-size: 13px;\r
    font-weight: 600;\r
    color: var(--avm-fg);\r
    overflow: hidden;\r
    text-overflow: ellipsis;\r
    white-space: nowrap;\r
}\r
\r
.avm-compact-actions {\r
    display: inline-flex;\r
    align-items: center;\r
    gap: 2px;\r
    flex: none;\r
}\r
\r
.avm-compact-actions .avm-icon-btn {\r
    width: 27px !important;\r
    height: 27px !important;\r
    font-size: 12px;\r
}\r
\r
/* Clickable Balance Pill */\r
.avm-root .avm-badge.is-clickable {\r
    cursor: pointer;\r
    transition: filter 0.14s ease, transform 0.1s ease;\r
}\r
\r
.avm-root .avm-badge.is-clickable:hover {\r
    filter: brightness(1.06);\r
}\r
\r
.avm-root .avm-badge.is-clickable:active {\r
    transform: scale(0.97);\r
}\r
\r
/* Wallet Modal Form */\r
.avm-wallet-form {\r
    display: flex;\r
    flex-direction: column;\r
    gap: 9px;\r
}\r
\r
.avm-wallet-row {\r
    display: flex;\r
    gap: 8px;\r
    align-items: flex-end;\r
}\r
\r
.avm-wallet-cur {\r
    display: grid;\r
    grid-template-columns: 1fr 1fr;\r
    gap: 3px;\r
    padding: 3px;\r
    height: 36px;\r
    border-radius: 9px;\r
    border: 1px solid var(--avm-line);\r
    background: var(--avm-faint);\r
}\r
\r
.avm-cur-btn {\r
    border: 0 !important;\r
    border-radius: 6px !important;\r
    background: transparent !important;\r
    color: var(--avm-muted) !important;\r
    font-size: 11px;\r
    font-weight: 650;\r
    cursor: pointer;\r
    padding: 0;\r
}\r
\r
.avm-cur-btn.is-on {\r
    background: var(--avm-surface) !important;\r
    color: var(--avm-fg) !important;\r
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.12);\r
}\r
\r
/* ---------- Usage Tab View ---------- */\r
.avm-usage-bar {\r
    display: flex;\r
    align-items: center;\r
    justify-content: space-between;\r
    gap: 8px;\r
}\r
\r
.avm-range-seg {\r
    display: inline-flex;\r
    gap: 3px;\r
    padding: 3px;\r
    border-radius: 9px;\r
    background: var(--avm-faint);\r
    border: 1px solid var(--avm-line);\r
    flex: 1;\r
}\r
\r
.avm-range-btn {\r
    flex: 1;\r
    height: 26px;\r
    border: 0 !important;\r
    border-radius: 6px !important;\r
    background: transparent !important;\r
    color: var(--avm-muted) !important;\r
    font-size: 11.5px;\r
    font-weight: 600;\r
    cursor: pointer;\r
    transition: background-color 0.14s ease, color 0.14s ease;\r
}\r
\r
.avm-range-btn.is-on {\r
    background: var(--avm-surface) !important;\r
    color: var(--avm-fg) !important;\r
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);\r
}\r
\r
.avm-kpi-grid {\r
    display: grid;\r
    grid-template-columns: repeat(2, minmax(0, 1fr));\r
    gap: 8px;\r
}\r
\r
.avm-kpi-card {\r
    display: flex;\r
    flex-direction: column;\r
    gap: 3px;\r
    padding: 10px 12px;\r
    border-radius: 12px;\r
    border: 1px solid var(--avm-line);\r
    background: var(--avm-surface);\r
}\r
\r
.avm-kpi-label {\r
    font-size: 11px;\r
    font-weight: 600;\r
    color: var(--avm-muted);\r
}\r
\r
.avm-kpi-val {\r
    font-size: 17px;\r
    font-weight: 700;\r
    color: var(--avm-fg);\r
    letter-spacing: -0.02em;\r
    line-height: 1.25;\r
}\r
\r
.avm-kpi-sub {\r
    font-size: 11px;\r
    color: var(--avm-muted);\r
    opacity: 0.85;\r
}\r
\r
/* 3-Color Morandi Token Composition Bar */\r
.avm-tok-bar-card {\r
    display: flex;\r
    flex-direction: column;\r
    gap: 7px;\r
    padding: 10px 12px;\r
    border-radius: 12px;\r
    border: 1px solid var(--avm-line);\r
    background: var(--avm-surface);\r
}\r
\r
.avm-tok-bar {\r
    display: flex;\r
    width: 100%;\r
    height: 6px;\r
    border-radius: 999px;\r
    overflow: hidden;\r
    background: var(--avm-faint);\r
    gap: 1px;\r
}\r
\r
.avm-tok-bar .is-in { background: var(--avm-accent); }\r
.avm-tok-bar .is-cache { background: var(--avm-ok); }\r
.avm-tok-bar .is-out { background: var(--avm-warn); }\r
\r
.avm-tok-legend {\r
    display: flex;\r
    align-items: center;\r
    justify-content: space-between;\r
    font-size: 11px;\r
    color: var(--avm-muted);\r
}\r
\r
.avm-tok-legend span {\r
    display: inline-flex;\r
    align-items: center;\r
    gap: 5px;\r
}\r
\r
.avm-tok-legend i {\r
    display: inline-block;\r
    width: 7px;\r
    height: 7px;\r
    border-radius: 50%;\r
}\r
\r
.avm-tok-legend i.is-in { background: var(--avm-accent); }\r
.avm-tok-legend i.is-cache { background: var(--avm-ok); }\r
.avm-tok-legend i.is-out { background: var(--avm-warn); }\r
\r
/* Usage Sections: Ledger & Recent Feed */\r
.avm-usage-sec {\r
    display: flex;\r
    flex-direction: column;\r
    gap: 6px;\r
}\r
\r
.avm-usage-sec-title {\r
    font-size: 11.5px;\r
    font-weight: 700;\r
    color: var(--avm-muted);\r
    padding: 0 2px;\r
}\r
\r
.avm-ledger-list,\r
.avm-feed-list {\r
    display: flex;\r
    flex-direction: column;\r
    border-radius: 12px;\r
    border: 1px solid var(--avm-line);\r
    background: var(--avm-surface);\r
    overflow: hidden;\r
}\r
\r
.avm-ledger-row,\r
.avm-feed-row {\r
    padding: 9px 11px;\r
}\r
\r
.avm-ledger-row + .avm-ledger-row,\r
.avm-feed-row + .avm-feed-row {\r
    border-top: 1px solid var(--avm-line);\r
}\r
\r
.avm-ledger-row {\r
    display: flex;\r
    align-items: center;\r
    justify-content: space-between;\r
    gap: 10px;\r
}\r
\r
.avm-ledger-main {\r
    min-width: 0;\r
    flex: 1;\r
}\r
\r
.avm-ledger-name {\r
    font-size: 12.5px;\r
    font-weight: 650;\r
    color: var(--avm-fg);\r
    overflow: hidden;\r
    text-overflow: ellipsis;\r
    white-space: nowrap;\r
}\r
\r
.avm-ledger-sub {\r
    font-size: 11px;\r
    color: var(--avm-muted);\r
    margin-top: 2px;\r
}\r
\r
.avm-ledger-nums {\r
    text-align: right;\r
    flex: none;\r
}\r
\r
.avm-ledger-spent {\r
    font-size: 12.5px;\r
    font-weight: 650;\r
    color: var(--avm-fg);\r
}\r
\r
.avm-ledger-bal {\r
    font-size: 11px;\r
    font-weight: 600;\r
    color: var(--avm-ok);\r
    margin-top: 1px;\r
}\r
\r
.avm-feed-top {\r
    display: flex;\r
    align-items: center;\r
    justify-content: space-between;\r
    gap: 8px;\r
}\r
\r
.avm-feed-model {\r
    font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;\r
    font-size: 11.5px;\r
    font-weight: 600;\r
    color: var(--avm-fg);\r
    overflow: hidden;\r
    text-overflow: ellipsis;\r
    white-space: nowrap;\r
}\r
\r
.avm-feed-cost {\r
    font-size: 11.5px;\r
    font-weight: 650;\r
    color: var(--avm-accent);\r
    flex: none;\r
}\r
\r
.avm-feed-sub {\r
    display: flex;\r
    align-items: center;\r
    flex-wrap: wrap;\r
    gap: 7px;\r
    margin-top: 3px;\r
    font-size: 11px;\r
    color: var(--avm-muted);\r
}\r
\r
.avm-feed-sub .is-cache {\r
    color: var(--avm-ok);\r
    font-weight: 600;\r
}\r
\r
.avm-feed-time {\r
    margin-left: auto;\r
    opacity: 0.78;\r
}\r
\r
@media (max-width: 768px) {\r
    .avm-main-tabs {\r
        margin: 8px 12px 0;\r
    }\r
    .avm-listbar-tools {\r
        flex-wrap: wrap;\r
        justify-content: flex-end;\r
    }\r
}\r
\r
\r
/* ==========================================================================\r
   STAPI v1.2 — Icon-Only Controls, Metric Picker Chips, Per-Model Stats & 3-Unit Wallet\r
   ========================================================================== */\r
\r
.avm-root .avm-btn.avm-tool-icon {\r
    width: 34px !important;\r
    min-width: 34px !important;\r
    height: 34px !important;\r
    min-height: 34px !important;\r
    padding: 0 !important;\r
    flex: none !important;\r
}\r
\r
.avm-root .avm-chip-control.is-icon-only {\r
    width: 28px !important;\r
    min-width: 28px !important;\r
    padding: 0 !important;\r
    justify-content: center !important;\r
}\r
\r
.avm-wallet-cur.is-3 {\r
    grid-template-columns: repeat(3, 1fr);\r
}\r
\r
/* Inline Selectable KPI Metric Picker */\r
.avm-metric-picker {\r
    display: flex;\r
    flex-wrap: wrap;\r
    gap: 5px;\r
    padding: 9px 10px;\r
    border-radius: 11px;\r
    border: 1px solid var(--avm-line);\r
    background: var(--avm-surface);\r
    animation: avm-pop-in 0.13s ease-out;\r
}\r
\r
.avm-metric-chip {\r
    height: 26px;\r
    padding: 0 9px;\r
    border-radius: 999px !important;\r
    border: 1px solid var(--avm-line) !important;\r
    background: var(--avm-bg) !important;\r
    color: var(--avm-muted) !important;\r
    font-size: 11.5px;\r
    font-weight: 550;\r
    cursor: pointer;\r
    transition: background-color 0.14s ease, color 0.14s ease, border-color 0.14s ease;\r
}\r
\r
.avm-metric-chip:hover {\r
    color: var(--avm-fg) !important;\r
}\r
\r
.avm-metric-chip.is-on {\r
    border-color: var(--avm-accent) !important;\r
    background: var(--avm-accent-soft) !important;\r
    color: var(--avm-accent) !important;\r
    font-weight: 650;\r
}\r
\r
/* Per-Model Breakdown Rows (Clickable Filter) */\r
.avm-usage-filter {\r
    display: flex;\r
    align-items: center;\r
    gap: 6px;\r
}\r
\r
.avm-usage-filter .avm-select-wrap {\r
    flex: 1 1 auto;\r
    min-width: 0;\r
}\r
\r
.avm-usage-filter .avm-select-trigger {\r
    width: 100%;\r
}\r
\r
.avm-model-stat-row {\r
    display: block;\r
    width: 100%;\r
    text-align: left;\r
    border: 0 !important;\r
    background: transparent !important;\r
    padding: 9px 11px;\r
    cursor: pointer;\r
    transition: background-color 0.14s ease;\r
}\r
\r
.avm-model-stat-row:hover {\r
    background: var(--avm-faint) !important;\r
}\r
\r
.avm-model-stat-row.is-on {\r
    background: var(--avm-accent-soft) !important;\r
}\r
\r
.avm-model-stat-row + .avm-model-stat-row {\r
    border-top: 1px solid var(--avm-line) !important;\r
}\r
\r
.avm-model-custom {\r
    color: var(--avm-accent) !important;\r
    font-weight: 600;\r
}\r
\r
@media (max-width: 768px) {\r
    .avm-root .avm-chip-control.is-icon-only {\r
        width: 29px !important;\r
        min-width: 29px !important;\r
        padding: 0 !important;\r
    }\r
}\r
\r
/* Extension Quick-Switch Routes Tab */\r
.avm-routes {\r
    display: flex;\r
    flex-direction: column;\r
    gap: 8px;\r
    padding: 2px 0 8px;\r
}\r
\r
.avm-routes-bar {\r
    display: flex;\r
    align-items: center;\r
    justify-content: space-between;\r
    gap: 8px;\r
    padding: 2px 2px 4px;\r
}\r
\r
.avm-routes-count {\r
    font-size: 11px;\r
    color: var(--avm-muted);\r
}\r
\r
.avm-routes-count b {\r
    color: var(--avm-fg);\r
    font-weight: 600;\r
}\r
\r
.avm-routes-list {\r
    display: flex;\r
    flex-direction: column;\r
    gap: 7px;\r
}\r
\r
.avm-route-card {\r
    background: var(--avm-surface);\r
    border: 1px solid var(--avm-line);\r
    border-radius: 11px;\r
    padding: 9px 10px;\r
    display: flex;\r
    flex-direction: column;\r
    gap: 7px;\r
    transition: border-color 0.15s ease;\r
}\r
\r
.avm-route-card:hover {\r
    border-color: color-mix(in srgb, var(--avm-fg) 18%, var(--avm-line));\r
}\r
\r
.avm-route-head {\r
    display: flex;\r
    align-items: center;\r
    gap: 7px;\r
    min-width: 0;\r
}\r
\r
.avm-route-icon {\r
    width: 22px;\r
    height: 22px;\r
    border-radius: 6px;\r
    background: var(--avm-faint);\r
    color: var(--avm-accent);\r
    display: inline-flex;\r
    align-items: center;\r
    justify-content: center;\r
    font-size: 10.5px;\r
    flex-shrink: 0;\r
}\r
\r
.avm-route-meta {\r
    flex: 1;\r
    min-width: 0;\r
    display: flex;\r
    align-items: baseline;\r
    gap: 6px;\r
    overflow: hidden;\r
}\r
\r
.avm-route-name {\r
    font-size: 12px;\r
    font-weight: 600;\r
    color: var(--avm-fg);\r
    white-space: nowrap;\r
    flex-shrink: 0;\r
}\r
\r
.avm-route-desc {\r
    font-size: 10.5px;\r
    color: var(--avm-muted);\r
    white-space: nowrap;\r
    overflow: hidden;\r
    text-overflow: ellipsis;\r
}\r
\r
.avm-route-warn {\r
    font-size: 10px;\r
    padding: 1px 6px;\r
    border-radius: 999px;\r
    background: rgba(217, 92, 92, 0.13);\r
    color: #d95c5c;\r
    white-space: nowrap;\r
    flex-shrink: 0;\r
    display: inline-flex;\r
    align-items: center;\r
    gap: 3px;\r
}\r
\r
.avm-route-controls {\r
    display: grid;\r
    grid-template-columns: minmax(0, 1fr) minmax(0, 1.15fr);\r
    gap: 6px;\r
    align-items: center;\r
}\r
\r
.avm-route-ctrl-profile,\r
.avm-route-ctrl-model {\r
    min-width: 0;\r
    display: flex;\r
    align-items: center;\r
    gap: 4px;\r
}\r
\r
.avm-route-ctrl-profile .avm-select-wrap {\r
    width: 100%;\r
}\r
\r
.avm-route-ctrl-profile .avm-select-trigger {\r
    height: 30px !important;\r
    min-height: 30px !important;\r
    padding: 0 8px !important;\r
    border-radius: 8px !important;\r
    background: var(--avm-faint) !important;\r
    font-size: 11.5px !important;\r
    gap: 5px !important;\r
}\r
\r
.avm-route-ctrl-profile .avm-select-lead {\r
    font-size: 10px;\r
    opacity: 0.7;\r
}\r
\r
.avm-route-ctrl-profile .avm-select-caret {\r
    font-size: 9px;\r
}\r
\r
.avm-route-model-btn {\r
    flex: 1;\r
    min-width: 0;\r
    height: 30px;\r
    padding: 0 8px;\r
    border-radius: 8px !important;\r
    border: 1px solid var(--avm-line) !important;\r
    background: var(--avm-faint) !important;\r
    color: var(--avm-fg) !important;\r
    font-size: 11.5px !important;\r
    display: inline-flex;\r
    align-items: center;\r
    gap: 5px;\r
    cursor: pointer;\r
    text-align: left;\r
    transition: border-color 0.15s, background 0.15s;\r
}\r
\r
.avm-route-model-btn:hover {\r
    border-color: color-mix(in srgb, var(--avm-fg) 22%, var(--avm-line)) !important;\r
    background: var(--avm-surface) !important;\r
}\r
\r
.avm-route-model-btn.is-custom {\r
    border-color: color-mix(in srgb, var(--avm-accent) 45%, var(--avm-line)) !important;\r
    color: var(--avm-accent) !important;\r
}\r
\r
.avm-route-model-ico {\r
    font-size: 10px;\r
    opacity: 0.72;\r
    flex-shrink: 0;\r
}\r
\r
.avm-route-model-val {\r
    flex: 1;\r
    min-width: 0;\r
    overflow: hidden;\r
    text-overflow: ellipsis;\r
    white-space: nowrap;\r
}\r
\r
.avm-route-model-caret {\r
    font-size: 9px;\r
    opacity: 0.6;\r
    flex-shrink: 0;\r
}\r
\r
.avm-route-reset {\r
    width: 26px;\r
    height: 30px;\r
    padding: 0 !important;\r
    border-radius: 8px !important;\r
    border: 1px solid var(--avm-line) !important;\r
    background: var(--avm-faint) !important;\r
    color: var(--avm-muted) !important;\r
    font-size: 10.5px !important;\r
    display: inline-flex;\r
    align-items: center;\r
    justify-content: center;\r
    cursor: pointer;\r
    flex-shrink: 0;\r
}\r
\r
.avm-route-reset:hover {\r
    color: var(--avm-fg) !important;\r
    border-color: color-mix(in srgb, var(--avm-fg) 22%, var(--avm-line)) !important;\r
}\r
\r
.avm-routes-hint {\r
    font-size: 10.5px;\r
    color: var(--avm-muted);\r
    margin: 2px 2px 0;\r
    line-height: 1.45;\r
}\r
`;

  // src/host.js
  var RUNTIME_KEY = /* @__PURE__ */ Symbol.for("stapi-runtime");
  var STYLE_ID = "stapi-style";
  var host = typeof globalThis !== "undefined" && globalThis.__STAPI_HOST__ || (typeof window !== "undefined" ? window.parent && window.parent !== window ? window.parent : window : globalThis);
  var doc = host.document;
  var hostAbort = new (host.AbortController || AbortController)();
  var hostSignal = hostAbort.signal;
  var cleanups = [];
  var cleaned = false;
  function onCleanup(fn) {
    if (typeof fn === "function") cleanups.push(fn);
  }
  function hostImport(path) {
    try {
      const importer = host.Function("p", "return import(new URL(p, location.href).href)");
      return importer(path);
    } catch (err) {
      return Promise.reject(err);
    }
  }
  function getStyleCss() {
    return style_default;
  }
  function injectHostStyles() {
    let el = doc.getElementById(STYLE_ID);
    if (!el) {
      el = doc.createElement("style");
      el.id = STYLE_ID;
      doc.head.append(el);
    }
    el.textContent = style_default;
    onCleanup(() => {
      try {
        doc.getElementById(STYLE_ID)?.remove();
      } catch {
      }
    });
  }
  function runCleanup() {
    if (cleaned) return;
    cleaned = true;
    try {
      hostAbort.abort();
    } catch {
    }
    for (let i = cleanups.length - 1; i >= 0; i--) {
      try {
        cleanups[i]();
      } catch (err) {
        console.warn("[STAPI] cleanup error", err);
      }
    }
    cleanups.length = 0;
  }
  function registerRuntime(api = {}) {
    let prevState = null;
    try {
      const prev = host[RUNTIME_KEY];
      if (prev && typeof prev.cleanup === "function") {
        prevState = typeof prev.getState === "function" ? prev.getState() : null;
        prev.cleanup();
      }
    } catch (err) {
      console.warn("[STAPI] previous runtime cleanup failed", err);
    }
    const runtime = {
      ...api,
      cleanup: runCleanup
    };
    host[RUNTIME_KEY] = runtime;
    return prevState;
  }

  // src/vault.js
  var MODULE = "apiVault";
  function defaultSettings() {
    return {
      version: 4,
      profiles: [],
      // fingerprint -> { profileId, kind, scope, label, at }
      bindings: {},
      // extId -> { profileId, model } (central quick-switch routing for companion extensions)
      extensionRoutes: {},
      // "<secretKey>:<secretId>" refs already looked at during import, so deleted profiles are not re-imported
      seenRefs: [],
      removedRefs: [],
      options: {
        theme: "light",
        pill: true,
        autoFillBound: false,
        capture: true,
        // Off: nothing is imported behind the user's back; the "扫描" button lets them pick.
        autoImport: false,
        autoSync: true,
        // After a reload, reconnect to the API that last connected on this device.
        autoConnect: true,
        // One-time default only; the actual preference is ST's native setting.
        presetApiProtectionInitialized: false,
        // Floating key button: on by default on touch screens, where there is no Alt+K.
        fab: "auto",
        fabPos: null,
        fabSize: 48,
        // Read notice.json and the repo version from GitHub; only "major" notices pop up.
        notices: true,
        // Row of tag buttons under the search box, in the panel list and the fill picker.
        tagBar: false,
        // List order in the panel and the fill picker (see SORTS), and the ids in the user's own order.
        sort: "recent",
        order: [],
        // Card display mode: 'full' (default) | 'compact' (minimal channel name only)
        cardMode: "full",
        // Selectable KPI cards on the Usage tab
        usageMetrics: ["cost", "tokens", "cache", "speed"]
      }
    };
  }
  function migrate(raw, extIds = []) {
    const base = defaultSettings();
    if (!raw || typeof raw !== "object") return base;
    const options = { ...base.options, ...raw.options && typeof raw.options === "object" ? raw.options : {} };
    if (!(raw.version >= 2)) options.autoImport = false;
    let profiles = Array.isArray(raw.profiles) ? raw.profiles.map(createProfile) : [];
    if (!(raw.version >= 3)) profiles = profiles.map((p) => ({ ...p, syncTarget: "" }));
    if (!(raw.version >= 4)) {
      const ids = new Set(extIds.filter((id) => id !== MODULE));
      profiles = profiles.map((p) => {
        const sources = new Set(p.extRefs.map((r) => r.source));
        return { ...p, tags: p.tags.filter((t) => !ids.has(t) && !sources.has(t)) };
      });
    }
    const extensionRoutes = {};
    if (raw.extensionRoutes && typeof raw.extensionRoutes === "object") {
      for (const [extId, item] of Object.entries(raw.extensionRoutes)) {
        if (!extId || !item || typeof item !== "object") continue;
        extensionRoutes[extId] = {
          profileId: str(item.profileId),
          model: str(item.model)
        };
      }
    }
    return {
      version: 4,
      profiles,
      bindings: raw.bindings && typeof raw.bindings === "object" ? { ...raw.bindings } : {},
      extensionRoutes,
      seenRefs: Array.isArray(raw.seenRefs) ? raw.seenRefs.filter((x) => typeof x === "string") : [],
      removedRefs: stringRefs(raw.removedRefs),
      options
    };
  }
  var str = (v) => typeof v === "string" ? v.trim() : "";
  var num = (v, d) => Number.isFinite(v) ? v : d;
  var stringRefs = (values) => Array.isArray(values) ? [...new Set(values.filter((v) => typeof v === "string" && v))] : [];
  function extImportRef(source, key, url) {
    return "ext:" + source + ":" + hashKey(key + "\n" + urlIdentity(url));
  }
  function profileImportRefs(p) {
    const refs = new Set(p.importRefs);
    if (p.stRef?.id) refs.add(p.stRef.key + ":" + p.stRef.id);
    if (p.proxyRef?.hash) refs.add("proxy:" + p.proxyRef.hash);
    if (p.key) {
      for (const r of p.extRefs) refs.add(extImportRef(r.source, p.key, r.urlSeen ?? p.url));
    }
    return refs;
  }
  function uid() {
    return Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
  }
  function createProfile(p = {}) {
    const now = Date.now();
    return {
      id: str(p.id) || uid(),
      name: str(p.name) || guessName(p.url),
      url: str(p.url),
      key: str(p.key),
      // masked value shown by SillyTavern when the raw key cannot be read
      keyHint: str(p.keyHint),
      importRefs: stringRefs(p.importRefs),
      model: str(p.model),
      tags: Array.isArray(p.tags) ? [...new Set(p.tags.map(str).filter(Boolean))] : [],
      note: typeof p.note === "string" ? p.note : "",
      includeBody: typeof p.includeBody === "string" ? p.includeBody : "",
      excludeBody: typeof p.excludeBody === "string" ? p.excludeBody : "",
      includeHeaders: typeof p.includeHeaders === "string" ? p.includeHeaders : "",
      toolCalling: p.toolCalling !== false,
      stRef: p.stRef && typeof p.stRef.key === "string" ? { key: p.stRef.key, id: p.stRef.id ?? null } : null,
      // last label seen on the ST secret, so a rename in ST can be told apart from a rename here
      stLabel: str(p.stLabel),
      stMissing: !!p.stMissing,
      // ST reverse proxy preset this profile mirrors; hash of url+password tells a rename in ST from a delete
      proxyRef: p.proxyRef && typeof p.proxyRef.name === "string" ? { name: p.proxyRef.name, hash: str(p.proxyRef.hash) } : null,
      proxyMissing: !!p.proxyMissing,
      // name was derived (host / extension id), so a real name found later may replace it
      nameAuto: p.nameAuto === void 0 ? looksDerivedName(p) : !!p.nameAuto,
      syncTarget: str(p.syncTarget),
      syncedHash: str(p.syncedHash),
      // places in other extensions' settings that hold this key
      extRefs: Array.isArray(p.extRefs) ? p.extRefs.map(normExtRef).filter(Boolean) : [],
      // hashes of keys this profile held before, so plugin fields still showing an old one can be refreshed
      prevKeys: Array.isArray(p.prevKeys) ? p.prevKeys.filter((h) => typeof h === "string" && h).slice(-10) : [],
      models: Array.isArray(p.models) ? p.models.filter((m) => typeof m === "string" && m).slice(0, 2e3) : [],
      // models starred in the model list of this profile; they are listed first
      favModels: Array.isArray(p.favModels) ? [...new Set(p.favModels.filter((m) => typeof m === "string" && m))].slice(0, 200) : [],
      modelsAt: num(p.modelsAt, 0),
      health: normHealth(p.health),
      balance: p.balance && typeof p.balance === "object" ? {
        ok: !!p.balance.ok,
        supported: p.balance.supported !== false,
        text: str(p.balance.text).slice(0, 40),
        detail: str(p.balance.detail).slice(0, 160),
        reason: str(p.balance.reason).slice(0, 120),
        at: num(p.balance.at, 0)
      } : null,
      manualBalance: p.manualBalance && typeof p.manualBalance === "object" && (Number.isFinite(Number(p.manualBalance.amount)) || p.manualBalance.newApiUser || p.manualBalance.systemToken || p.manualBalance.modelPrices) ? {
        amount: Number.isFinite(Number(p.manualBalance.amount)) ? Number(p.manualBalance.amount) : null,
        currency: ["USD", "CNY", "CALLS"].includes(p.manualBalance.currency) ? p.manualBalance.currency : "CNY",
        inputPrice: Number.isFinite(Number(p.manualBalance.inputPrice)) ? Number(p.manualBalance.inputPrice) : null,
        outputPrice: Number.isFinite(Number(p.manualBalance.outputPrice)) ? Number(p.manualBalance.outputPrice) : null,
        modelPrices: str(p.manualBalance.modelPrices).slice(0, 400),
        newApiUser: str(p.manualBalance.newApiUser).slice(0, 40),
        systemToken: str(p.manualBalance.systemToken).slice(0, 120),
        updatedAt: num(p.manualBalance.updatedAt, now)
      } : null,
      createdAt: num(p.createdAt, now),
      updatedAt: num(p.updatedAt, now),
      usedAt: num(p.usedAt, 0),
      useCount: num(p.useCount, 0)
    };
  }
  function looksDerivedName(p) {
    const name = str(p.name);
    if (!name) return true;
    if (str(p.url) && name === guessName(p.url)) return true;
    return Array.isArray(p.tags) && p.tags.some((t) => str(t) === name);
  }
  function normHealth(h) {
    if (!h || typeof h !== "object") return null;
    return { ok: !!h.ok, ms: num(h.ms, 0), at: num(h.at, 0), count: num(h.count, 0), error: str(h.error), base: str(h.base) };
  }
  var ST_OWNED_SETTINGS = /* @__PURE__ */ new Set(["connectionManager"]);
  function normExtRef(r) {
    if (!r || !Array.isArray(r.segs) || !str(r.keyProp)) return null;
    if (ST_OWNED_SETTINGS.has(String(r.segs[0]))) return null;
    return {
      segs: r.segs.map(String),
      keyProp: str(r.keyProp),
      urlProp: str(r.urlProp),
      source: str(r.source),
      hash: str(r.hash),
      urlSeen: typeof r.urlSeen === "string" ? r.urlSeen : void 0,
      nameProp: str(r.nameProp),
      nameSeen: str(r.nameSeen),
      // a note the user gave this place in the bound-fields list
      alias: str(r.alias).slice(0, 40)
    };
  }
  function extRefId(r) {
    return [...r.segs, r.keyProp].join(".");
  }
  function bindingStatus(b, p) {
    const want = b?.kind === "url" ? p?.url : p?.key;
    if (!b?.valueHash || !want) return "";
    return b.valueHash === hashKey(want) ? "ok" : "stale";
  }
  function normalizeUrl(url) {
    let s = str(url);
    if (!s) return "";
    if (!/^[a-z][a-z0-9+.-]*:\/\//i.test(s)) s = `https://${s}`;
    return s.replace(/\/+$/, "");
  }
  function hostOf(url) {
    try {
      return new URL(normalizeUrl(url)).host;
    } catch {
      return "";
    }
  }
  function urlIdentity(url) {
    const value = normalizeUrl(url);
    if (!value) return "";
    try {
      return new URL(value).href;
    } catch {
      return value;
    }
  }
  function sameUrl(a, b) {
    const x = urlIdentity(a);
    return !!x && x === urlIdentity(b);
  }
  function guessName(url, fallback = "新配置") {
    const host2 = hostOf(url);
    if (host2) return host2.replace(/^(api|www|openai)\./i, "");
    return str(fallback) || "新配置";
  }
  function maskKey(key) {
    const s = str(key);
    if (!s) return "";
    if (s.length <= 8) return "•".repeat(s.length);
    return `${s.slice(0, 4)}••••${s.slice(-4)}`;
  }
  function hashKey(s) {
    let h = 5381;
    for (const ch of String(s)) h = (h << 5) + h + ch.codePointAt(0) >>> 0;
    return h.toString(16);
  }
  function parseTags(text) {
    return [...new Set(String(text || "").split(/[,，、\s]+/).map((t) => t.trim()).filter(Boolean))];
  }
  function findProfileByKey(profiles, key) {
    const k = str(key);
    return k ? profiles.find((p) => p.key === k) || null : null;
  }
  function findProfileByPair(profiles, key, url) {
    const k = str(key);
    if (!k) return null;
    return profiles.find((p) => p.key === k && (!p.url || !str(url) || sameUrl(p.url, url))) || null;
  }
  function proxyHash(url, password) {
    return hashKey(`${str(url)}
${str(password)}`);
  }
  function findDuplicate(profiles, { url, key }) {
    if (str(key)) return findProfileByKey(profiles, key);
    if (!str(url)) return null;
    return profiles.find((p) => !p.key && sameUrl(p.url, url)) || null;
  }
  function searchProfiles(profiles, query2) {
    const words = String(query2 || "").toLowerCase().split(/\s+/).filter(Boolean);
    if (!words.length) return [...profiles];
    return profiles.filter((p) => {
      const hay = `${p.name} ${p.url} ${p.model} ${p.tags.join(" ")} ${p.note}`.toLowerCase();
      return words.every((w) => hay.includes(w));
    });
  }
  var SORTS = [
    ["recent", "最近使用"],
    ["frequent", "最常用"],
    ["newest", "最新添加"],
    ["name", "名称顺序"],
    ["custom", "自定义顺序"]
  ];
  var normalizeSort = (s) => SORTS.some(([v]) => v === s) ? s : "recent";
  var byName = new Intl.Collator("zh-Hans-CN", { numeric: true, sensitivity: "base" });
  function sortProfiles(profiles, mode = "recent", order = []) {
    const recent = (a, b) => b.usedAt - a.usedAt || b.createdAt - a.createdAt;
    const pos = new Map(order.map((id, i) => [id, i]));
    const cmp = {
      recent,
      frequent: (a, b) => b.useCount - a.useCount || recent(a, b),
      newest: (a, b) => b.createdAt - a.createdAt,
      name: (a, b) => byName.compare(a.name, b.name) || recent(a, b),
      custom: (a, b) => (pos.get(a.id) ?? Infinity) - (pos.get(b.id) ?? Infinity) || b.createdAt - a.createdAt
    }[normalizeSort(mode)];
    return [...profiles].sort(cmp);
  }
  function moveInOrder(order, shown, id, step) {
    const ids = shown.map((p) => p.id);
    const list = [...order.filter((x) => ids.includes(x)), ...ids.filter((x) => !order.includes(x))];
    const i = list.indexOf(id);
    const j = i + step;
    if (i < 0 || j < 0 || j >= list.length) return null;
    [list[i], list[j]] = [list[j], list[i]];
    return [...list, ...order.filter((x) => !ids.includes(x))];
  }
  function tagList(profiles) {
    const count = /* @__PURE__ */ new Map();
    for (const p of profiles) for (const t of p.tags) count.set(t, (count.get(t) || 0) + 1);
    return [...count.entries()].sort((a, b) => b[1] - a[1]).map(([t]) => t);
  }
  function tagBarHtml(tags, current2, total) {
    if (!tags.length) return "";
    return `<div class="avm-tags" role="group" aria-label="按标签筛选">
        <button type="button" class="avm-tag-btn${current2 ? "" : " is-on"}" data-tag="" aria-pressed="${!current2}">全部${total ? ` ${total}` : ""}</button>
        ${tags.map((x) => `<button type="button" class="avm-tag-btn${x === current2 ? " is-on" : ""}" data-tag="${esc(x)}" aria-pressed="${x === current2}">${esc(x)}</button>`).join("")}
    </div>`;
  }
  function splitFavorites(models, favs) {
    const set = new Set(favs);
    return { fav: models.filter((m) => set.has(m)), rest: models.filter((m) => !set.has(m)) };
  }
  function hostQueues(profiles) {
    const groups = /* @__PURE__ */ new Map();
    for (const p of profiles) {
      const host2 = hostOf(p.url) || `#${p.id}`;
      groups.set(host2, [...groups.get(host2) || [], p]);
    }
    return [...groups.values()];
  }
  var URL_IN_TEXT = /https?:\/\/[^\s"'<>　-鿿＀-￯]+/i;
  var KEY_PREFIX = /^(sk|ak|pk|rk|gsk|xai|cr|key)[-_]|^AIza/i;
  function parseCredentialText(text) {
    const s = String(text || "");
    const m = s.match(URL_IN_TEXT);
    const url = m ? m[0].replace(/[),.;]+$/, "") : "";
    const rest = m ? s.replace(m[0], " ") : s;
    const tokens = rest.split(/[\s"'`,;，；：:|、=]+/).filter(Boolean);
    const looksKey2 = (t) => /^[\w\-.]{16,}$/.test(t) && /\d/.test(t) && /[a-z]/i.test(t);
    const key = tokens.find((t) => KEY_PREFIX.test(t) && looksKey2(t)) || tokens.find(looksKey2) || "";
    return { url, key };
  }
  function parseModelList(data) {
    const list = [data, data?.data, data?.models, data?.data?.data].find(Array.isArray) || [];
    const ids = list.map((m) => typeof m === "string" ? m : m?.id || m?.name || "").map((s) => String(s).trim().replace(/^models\//, "")).filter(Boolean);
    return [...new Set(ids)].sort((a, b) => a.localeCompare(b));
  }
  function baseCandidates(url) {
    const u = normalizeUrl(url).replace(/\/(chat\/completions|completions|models|messages)$/i, "");
    if (!u) return [];
    let path = "";
    try {
      path = new URL(u).pathname;
    } catch {
      return [u];
    }
    if (/\/v\d+[a-z0-9]*$/i.test(path) || /googleapis\.com$/i.test(hostOf(u))) return [u];
    return [u, `${u}/v1`];
  }
  function httpMessage(status) {
    if (status === 401 || status === 403) return `密钥无效或没有权限（${status}）`;
    if (status === 404) return "地址不对，找不到模型列表（404）";
    if (status === 429) return "请求太频繁或额度用完了（429）";
    if (status >= 500) return `服务端出错（${status}）`;
    return `请求失败（${status}）`;
  }
  var MORANDI_AVATARS = [
    "#7d9184",
    // 鼠尾草灰绿
    "#7d8fa3",
    // 雾霾蓝
    "#9b899e",
    // 烟灰紫
    "#b08c84",
    // 陶土粉
    "#a6967a",
    // 燕麦驼
    "#7c9699",
    // 灰蓝绿
    "#8d889c",
    // 丁香灰
    "#a3848e",
    // 干枯玫瑰
    "#8a947d",
    // 苔藓灰
    "#998778"
    // 暖可可灰
  ];
  function colorFor(seed) {
    let h = 0;
    for (const ch of String(seed || "?")) h = h * 31 + ch.codePointAt(0) >>> 0;
    return MORANDI_AVATARS[h % MORANDI_AVATARS.length];
  }
  function initials(name) {
    const s = str(name);
    if (!s) return "?";
    if (/[㐀-鿿]/.test(s[0])) return s[0];
    const words = s.split(/[\s·\-_./]+/).filter(Boolean);
    return (words.length > 1 ? words[0][0] + words[1][0] : s.slice(0, 2)).toUpperCase();
  }
  function esc(s) {
    return String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  }

  // src/store.js
  var ctx = null;
  var listeners = /* @__PURE__ */ new Set();
  var batchDepth = 0;
  var pendingSave = false;
  var store = {
    init(context) {
      ctx = context;
      ctx.extensionSettings[MODULE] = migrate(ctx.extensionSettings[MODULE], Object.keys(ctx.extensionSettings));
    },
    get settings() {
      return ctx.extensionSettings[MODULE];
    },
    get profiles() {
      return this.settings.profiles;
    },
    get options() {
      return this.settings.options;
    },
    save() {
      if (batchDepth) {
        pendingSave = true;
        return;
      }
      ctx.saveSettingsDebounced();
      this.notify();
    },
    batch(fn) {
      batchDepth++;
      try {
        return fn();
      } finally {
        batchDepth--;
        if (batchDepth === 0 && pendingSave) {
          pendingSave = false;
          this.save();
        }
      }
    },
    /** Re-renders listeners without writing settings, for runtime-only changes like ST's active key. */
    notify() {
      for (const fn of listeners) {
        try {
          fn();
        } catch (err) {
          console.error("[API Vault] listener failed", err);
        }
      }
    },
    onChange(fn) {
      listeners.add(fn);
      return () => listeners.delete(fn);
    },
    get(id) {
      return this.profiles.find((p) => p.id === id) || null;
    },
    upsert(data) {
      const existing = data.id ? this.get(data.id) : null;
      const changed = existing && (["url", "key", "stMissing"].some((k) => k in data && data[k] !== existing[k]) || "stRef" in data && JSON.stringify(data.stRef) !== JSON.stringify(existing.stRef));
      const reset = changed ? { health: null, models: [], modelsAt: 0 } : {};
      if (existing?.key && "key" in data && data.key && data.key !== existing.key) {
        const old = hashKey(existing.key);
        reset.prevKeys = [...(existing.prevKeys || []).filter((h) => h !== old), old].slice(-10);
      }
      const profile = createProfile({ ...existing, ...reset, ...data, updatedAt: Date.now() });
      if (existing) Object.assign(existing, profile);
      else this.profiles.push(profile);
      this.save();
      return existing || profile;
    },
    remove(id) {
      this.removeMany([id]);
    },
    /** Removes several profiles and their bindings with one save. */
    removeMany(ids) {
      const drop = new Set(ids);
      const s = this.settings;
      const removed = new Set(s.removedRefs);
      for (const p of s.profiles) {
        if (drop.has(p.id)) for (const ref of profileImportRefs(p)) removed.add(ref);
      }
      s.removedRefs = [...removed];
      s.profiles = s.profiles.filter((p) => !drop.has(p.id));
      for (const [fp, b] of Object.entries(s.bindings)) if (drop.has(b.profileId)) delete s.bindings[fp];
      if (s.extensionRoutes && typeof s.extensionRoutes === "object") {
        for (const [extId, r] of Object.entries(s.extensionRoutes)) {
          if (r && drop.has(r.profileId)) {
            s.extensionRoutes[extId] = { profileId: "", model: "" };
          }
        }
      }
      s.options.order = (s.options.order || []).filter((id) => !drop.has(id));
      this.save();
    },
    /** Keep source exclusions across clears and reloads. Manual import can restore them. */
    clearAll() {
      this.settings.bindings = {};
      this.settings.options.order = [];
      this.removeMany(this.profiles.map((p) => p.id));
    },
    touch(id) {
      const p = this.get(id);
      if (!p) return;
      p.usedAt = Date.now();
      p.useCount += 1;
      this.save();
    },
    markSynced(id, stRef) {
      const p = this.get(id);
      if (!p) return;
      this.upsert({ id, stRef, syncedHash: hashKey(p.key) });
    },
    isOutOfSync(p) {
      return !!p.syncTarget && !!p.key && (p.syncedHash !== hashKey(p.key) || p.stRef?.key !== p.syncTarget);
    },
    binding(fp) {
      const b = this.settings.bindings[fp];
      return b && this.get(b.profileId) ? b : null;
    },
    bind(fp, data) {
      this.settings.bindings[fp] = { ...data, at: Date.now() };
      this.save();
    },
    /** @param {[string, object][]} entries fingerprint -> binding data */
    bindMany(entries) {
      const at = Date.now();
      for (const [fp, data] of entries) {
        const prev = this.settings.bindings[fp];
        const keep = prev?.place?.plugin && !data.place?.plugin ? { place: prev.place } : {};
        if (prev?.alias && prev.profileId === data.profileId) keep.alias = prev.alias;
        this.settings.bindings[fp] = { ...data, ...keep, at };
      }
      this.save();
    },
    /** Patches one binding, e.g. the hash of the value last written into the field. */
    updateBinding(fp, patch) {
      const b = this.settings.bindings[fp];
      if (!b) return;
      Object.assign(b, patch);
      this.save();
    },
    unbind(fp) {
      delete this.settings.bindings[fp];
      this.save();
    },
    bindingsFor(id) {
      return Object.entries(this.settings.bindings).filter(([, b]) => b.profileId === id);
    },
    get extensionRoutes() {
      if (!this.settings.extensionRoutes || typeof this.settings.extensionRoutes !== "object") {
        this.settings.extensionRoutes = {};
      }
      return this.settings.extensionRoutes;
    },
    getExtensionRoute(extId) {
      const r = this.extensionRoutes[extId];
      return r && typeof r === "object" ? { profileId: String(r.profileId || "").trim(), model: String(r.model || "").trim() } : { profileId: "", model: "" };
    },
    setExtensionRoute(extId, patch) {
      const cur = this.getExtensionRoute(extId);
      const next2 = {
        profileId: patch.profileId !== void 0 ? String(patch.profileId || "").trim() : cur.profileId,
        model: patch.model !== void 0 ? String(patch.model || "").trim() : cur.model
      };
      this.extensionRoutes[extId] = next2;
      this.save();
    },
    setAllExtensionRoutes(extIds, profileId) {
      const pid = String(profileId || "").trim();
      for (const extId of extIds) {
        this.extensionRoutes[extId] = { profileId: pid, model: "" };
      }
      this.save();
    },
    setOption(name, value) {
      this.options[name] = value;
      this.save();
    }
  };

  // src/iphonie.js
  var FRAME = '#sttts-panel > iframe[title="ST-iPhonie"]';
  var frames = /* @__PURE__ */ new WeakMap();
  var specs = /* @__PURE__ */ new Map([
    ["llm", ["text-url", "key", "text-model"]],
    ["embed", ["embed-url", "key", "embed-model"]],
    ["gpt", ["gpt-url", "key", "gpt-model"]],
    ["nai", ["relay", "key"]],
    ["comfy", ["comfy-url"]],
    ["lyria", ["song-lyriaUrl", "key"]]
  ]);
  var independentUrls = { fish: "relay", eleven: "eleven-relay", custom: "custom-base" };
  var phoneFrame = (el) => frames.get(el?.ownerDocument);
  function openPhoneDocument() {
    const frame2 = document.querySelector(FRAME);
    const doc2 = frame2?.contentDocument;
    return frame2?.parentElement.open && frames.get(doc2) === frame2 ? doc2 : null;
  }
  function phoneFieldExposed(el) {
    if (!phoneFrame(el)) return true;
    const r = el.getBoundingClientRect();
    return el.ownerDocument.elementFromPoint(r.left + r.width / 2, r.top + Math.min(r.height / 2, 22)) === el;
  }
  function phoneFields(el) {
    if (!phoneFrame(el) || !el.matches?.("input[data-field],textarea[data-field]") || el.disabled || el.readOnly) return null;
    const scope = el.closest('.view[data-app="engines"][data-engine], .chat-record-settings');
    if (!scope) return null;
    const engine = scope.dataset.engine;
    const name = el.dataset.field;
    const names = !engine ? ["endpoint", "key", "model"] : specs.get(engine) || (name === independentUrls[engine] ? [name] : [null, "key"]);
    const [url, key, model] = names.map((n) => n && scope.querySelector('[data-field="' + n + '"]'));
    const kind = el === url ? "url" : el === key ? "key" : null;
    if (!kind) return null;
    const id = engine === "llm" ? scope.querySelector('[data-action="text-preset"][aria-pressed="true"]')?.dataset.id : ["embed", "comfy", "lyria"].includes(engine) ? engine : "";
    return {
      kind,
      url,
      key,
      model,
      title: "ST-iPhonie · " + (scope.querySelector("h1")?.textContent || "转写服务"),
      fingerprint: id ? "iphonie:" + JSON.stringify([engine, id, name]) : null
    };
  }
  function phoneRect(el) {
    const r = el.getBoundingClientRect();
    const frame2 = phoneFrame(el);
    if (!frame2) return r;
    const f = frame2.getBoundingClientRect();
    const sx = f.width / frame2.offsetWidth, sy = f.height / frame2.offsetHeight;
    return new DOMRect(f.left + (frame2.clientLeft + r.left) * sx, f.top + (frame2.clientTop + r.top) * sy, r.width * sx, r.height * sy);
  }
  function watchPhone(events, changed, closed) {
    function attach(frame2) {
      if (!frame2?.matches?.(FRAME)) return;
      const doc2 = frame2.contentDocument;
      const src = new URL(frame2.src);
      if (!doc2?.body || frames.has(doc2) || src.origin !== location.origin || doc2.URL !== src.href || !/\/scripts\/extensions\/third-party\/[^/]+\/ui\/index\.html$/i.test(src.pathname)) return;
      frames.set(doc2, frame2);
      const panel = frame2.parentElement;
      const controller = new AbortController();
      const options = { capture: true, signal: controller.signal };
      for (const [type, fn] of Object.entries(events)) doc2.addEventListener(type, fn, options);
      const redraw = () => changed(doc2);
      const close = () => closed(doc2);
      const observer = new MutationObserver(redraw);
      observer.observe(doc2.body, { subtree: true, childList: true });
      observer.observe(panel, { attributes: true, attributeFilter: ["class", "open", "style"] });
      doc2.defaultView.addEventListener("resize", redraw, options);
      panel.addEventListener("close", close, options);
      doc2.defaultView.addEventListener("pagehide", () => {
        controller.abort();
        observer.disconnect();
        frames.delete(doc2);
        close();
      }, { once: true });
      if (panel.open && phoneFields(doc2.activeElement)) events.focusin({ target: doc2.activeElement });
    }
    document.addEventListener("load", (e) => attach(e.target), true);
    attach(document.querySelector(FRAME));
  }

  // src/detect.js
  var KIND = Object.freeze({ KEY: "key", URL: "url" });
  var SKIP_TYPES = /* @__PURE__ */ new Set([
    "hidden",
    "checkbox",
    "radio",
    "number",
    "range",
    "file",
    "submit",
    "button",
    "reset",
    "color",
    "date",
    "datetime-local",
    "month",
    "time",
    "week",
    "image",
    "search",
    "email",
    "tel"
  ]);
  var KEY_TOKENS = /* @__PURE__ */ new Set(["key", "apikey", "token", "secret", "password", "passwd", "pwd", "pass", "bearer", "authorization", "credential", "credentials"]);
  var URL_TOKENS = /* @__PURE__ */ new Set(["url", "uri", "endpoint", "host", "baseurl", "apiurl", "apibase", "proxy", "server", "domain", "address", "addr"]);
  var NEGATIVE_TOKENS = /* @__PURE__ */ new Set(["max", "min", "limit", "count", "budget", "length", "size", "num", "search", "filter", "hotkey", "keybind", "keybinding", "shortcut", "name", "label", "title", "prompt", "template", "avatar", "icon", "webhook"]);
  var KEY_ZH = /密钥|秘钥|令牌|口令|密码/;
  var URL_ZH = /地址|网址|域名|接口|端点|反代|代理|链接/;
  var KEY_SHAPE = /^(sk|ak|pk|rk|gsk|xai|cr)-[\w-]{6,}$|^AIza[\w-]{20,}$/;
  var FIELD_SELECTOR = "input, textarea";
  var ST_EXCLUDED = [
    "#WorldInfo",
    "#world_popup",
    ".world_entry",
    "#entry_edit_template",
    ".openai_logit_bias_form",
    ".logit_bias_form",
    "#token_counter_textarea",
    ".currentPasswordBlock",
    ".newPasswordBlock",
    ".confirmPasswordBlock",
    "#resetSettingsPassword",
    ".createUserPassword",
    ".createUserConfirmPassword"
  ].join(", ");
  var BOUNDARY_SELECTOR = '.inline-drawer-content, form, dialog, .popup, [role="dialog"]';
  var RANDOMISH_ID = /\d{4,}|[0-9a-f]{8,}|^[a-z0-9]{16,}$/i;
  function tokenize(s) {
    return String(s || "").replace(/([a-z0-9])([A-Z])/g, "$1 $2").toLowerCase().split(/[^a-z0-9]+/).filter(Boolean);
  }
  function kindFromTokens(tokens) {
    let kind = null;
    for (const t of tokens) {
      if (KEY_TOKENS.has(t)) kind = KIND.KEY;
      else if (URL_TOKENS.has(t) || t === "base" && tokens.includes("api")) kind = KIND.URL;
    }
    return kind;
  }
  function kindFromChinese(text) {
    if (KEY_ZH.test(text)) return KIND.KEY;
    if (URL_ZH.test(text)) return KIND.URL;
    return null;
  }
  function classifyDescriptor(d = {}) {
    const tag2 = String(d.tag || "input").toLowerCase();
    const type = String(d.type || "text").toLowerCase();
    if (tag2 !== "input" && tag2 !== "textarea") return null;
    if (tag2 === "input" && SKIP_TYPES.has(type)) return null;
    if (d.disabled || d.readOnly) return null;
    if (tag2 === "input" && type === "password") return KIND.KEY;
    if (tag2 === "input" && type === "url") return KIND.URL;
    const primary = tokenize(`${d.id || ""} ${d.name || ""}`);
    if (primary.some((t) => NEGATIVE_TOKENS.has(t))) return null;
    const secondaryText = [d.placeholder, d.ariaLabel, d.label, d.title].filter(Boolean).join(" ");
    const secondary = tokenize(secondaryText);
    let kind = kindFromTokens(primary);
    if (!kind && !secondary.some((t) => NEGATIVE_TOKENS.has(t))) {
      kind = kindFromTokens(secondary) || kindFromChinese(secondaryText);
    }
    if (!kind) {
      const value = String(d.value || "").trim();
      const ph = String(d.placeholder || "").trim();
      if (/^https?:\/\/\S+$/i.test(value) || /https?:\/\//i.test(ph)) kind = KIND.URL;
      else if (KEY_SHAPE.test(value) || /(^|\s)sk-/i.test(ph)) kind = KIND.KEY;
    }
    if (tag2 === "textarea" && kind !== KIND.KEY) return null;
    return kind;
  }
  var isShadowRoot = (n) => !!n && n.nodeType === 11 && !!n.host;
  function eventTarget(e) {
    const t = e.composedPath?.()[0];
    return t && t.nodeType === 1 ? t : e.target;
  }
  function deepActiveElement(doc2 = document) {
    let a = doc2.activeElement;
    while (a?.shadowRoot?.activeElement) a = a.shadowRoot.activeElement;
    if (a?.tagName === "IFRAME" && a.contentDocument && phoneFrame(a.contentDocument.activeElement) === a) {
      return deepActiveElement(a.contentDocument);
    }
    return a;
  }
  function shadowRootOf(el) {
    const root2 = el.getRootNode?.();
    return isShadowRoot(root2) ? root2 : null;
  }
  function closestComposed(el, selector) {
    let node = el;
    while (node) {
      const hit = node.closest(selector);
      if (hit) return hit;
      node = shadowRootOf(node)?.host || null;
    }
    return null;
  }
  function isFieldElement(el) {
    return !!el && (el.tagName === "INPUT" || el.tagName === "TEXTAREA");
  }
  var clean = (s) => String(s || "").replace(/\s+/g, " ").trim();
  function shortText(node) {
    if (!node || node.querySelector?.(FIELD_SELECTOR + ", select")) return "";
    if (!/^(LABEL|SPAN|SMALL|B|STRONG|H4|H5|H6|DIV|P)$/.test(node.tagName)) return "";
    const t = clean(node.textContent);
    return t.length <= 60 ? t : "";
  }
  function fieldLabel(el) {
    const own = clean(el.labels?.[0]?.textContent);
    if (own) return own.slice(0, 60);
    return shortText(el.previousElementSibling) || shortText(el.parentElement?.previousElementSibling) || "";
  }
  function describeElement(el) {
    return {
      tag: el.tagName.toLowerCase(),
      type: el.tagName === "INPUT" ? el.type : "textarea",
      id: el.id,
      name: el.getAttribute("name"),
      placeholder: el.getAttribute("placeholder"),
      ariaLabel: el.getAttribute("aria-label"),
      title: el.getAttribute("title"),
      label: fieldLabel(el),
      value: el.value,
      disabled: el.disabled,
      readOnly: el.readOnly
    };
  }
  function classifyElement(el) {
    if (phoneFrame(el)) return phoneFields(el)?.kind || null;
    if (!isFieldElement(el)) return null;
    if (el.closest(".avm-root") || el.id === "send_textarea" || el.closest(ST_EXCLUDED)) return null;
    return classifyDescriptor(describeElement(el));
  }
  function defaultVisible(el) {
    if (!el.getClientRects().length) return false;
    return el.ownerDocument.defaultView.getComputedStyle(el).visibility !== "hidden";
  }
  var MODEL_NEGATIVE = /* @__PURE__ */ new Set(["list", "filter", "search", "prefix", "suffix", "temperature", "temp", "max", "min", "count", "prompt", "template"]);
  function isModelDescriptor(d = {}) {
    const tag2 = String(d.tag || "input").toLowerCase();
    const type = String(d.type || "text").toLowerCase();
    if (tag2 !== "input" || !["text", ""].includes(type) || d.disabled || d.readOnly) return false;
    const primary = tokenize(`${d.id || ""} ${d.name || ""}`);
    if (primary.some((t) => MODEL_NEGATIVE.has(t))) return false;
    if (primary.includes("model")) return true;
    const text = [d.placeholder, d.ariaLabel, d.label].filter(Boolean).join(" ");
    return !primary.length && (tokenize(text).includes("model") || /模型/.test(text));
  }
  function isModelElement(el) {
    if (!isFieldElement(el) || el.closest(".avm-root")) return false;
    return isModelDescriptor(describeElement(el));
  }
  function findModelField(el, opts) {
    if (phoneFrame(el)) return phoneFields(el)?.model || null;
    return findNearby(el, isModelElement, opts);
  }
  function findPartner(el, wantKind, opts) {
    if (phoneFrame(el)) return phoneFields(el)?.[wantKind] || null;
    return findNearby(el, (c) => classifyElement(c) === wantKind, opts);
  }
  var up = (n) => n.parentElement || (isShadowRoot(n.parentNode) ? n.parentNode : null) || (isShadowRoot(n) ? n.host : null);
  function findNearby(el, predicate, { isVisible = defaultVisible, maxDepth = 5 } = {}) {
    let node = up(el);
    for (let depth = 0; node && depth < maxDepth; depth++, node = up(node)) {
      if (node.matches?.("body, html, #extensions_settings, #extensions_settings2")) break;
      const all = [...node.querySelectorAll(FIELD_SELECTOR)];
      const self = all.indexOf(el);
      const matches = all.filter((c) => c !== el && !c.disabled && predicate(c) && isVisible(c));
      if (matches.length) {
        return matches.sort((a, b) => {
          const da = Math.abs(all.indexOf(a) - self);
          const db = Math.abs(all.indexOf(b) - self);
          return da - db || all.indexOf(a) - all.indexOf(b);
        })[0];
      }
      if (node.matches?.(BOUNDARY_SELECTOR)) break;
    }
    return null;
  }
  function hostName(host2) {
    const cls = String(host2.getAttribute?.("class") || "").split(/\s+/).find((c) => c && !RANDOMISH_ID.test(c));
    return `<${host2.tagName.toLowerCase()}${cls ? `.${cls}` : ""}>`;
  }
  function fingerprint(el) {
    if (phoneFrame(el)) return phoneFields(el)?.fingerprint || null;
    const shadow = shadowRootOf(el);
    const hostId = shadow && (fingerprint(shadow.host) || hostName(shadow.host));
    const prefix = shadow ? `${hostId}>>` : "";
    const tree = shadow || el.ownerDocument;
    const uniqueId = (node) => [...tree.querySelectorAll("[id]")].filter((n) => n.id === node.id).length === 1;
    const stableId = !!el.id && !RANDOMISH_ID.test(el.id);
    if (stableId && uniqueId(el)) return `${prefix}#${el.id}`;
    let scope = el.parentElement;
    while (scope && (!scope.id || RANDOMISH_ID.test(scope.id))) scope = scope.parentElement;
    if (scope && !uniqueId(scope)) scope = null;
    const root2 = scope || shadow || el.ownerDocument.body;
    const where = scope ? `#${scope.id}` : shadow ? "shadow" : "body";
    const tag2 = el.tagName.toLowerCase();
    const signature = (node) => node.getAttribute("name") || node.getAttribute("placeholder");
    const sig = signature(el);
    if (sig && !stableId && [...root2.querySelectorAll(el.tagName)].filter((n) => signature(n) === sig).length === 1) {
      return `v2:${prefix}${where} ${tag2}[${sig}]`;
    }
    if (!isFieldElement(el)) return null;
    const loose = (node) => signature(node) || node.getAttribute("aria-label") || fieldLabel(node) || node.getAttribute("type") || "text";
    const looseSig = loose(el);
    const same = [...root2.querySelectorAll(el.tagName)].filter((n) => !n.closest(".avm-root") && loose(n) === looseSig);
    const idx = same.indexOf(el);
    return `v3:${prefix}${where} ${tag2}[${looseSig}]${same.length > 1 && idx >= 0 ? `:${idx}` : ""}`;
  }
  function scopeTitle(el) {
    if (phoneFrame(el)) return phoneFields(el)?.title || "ST-iPhonie";
    const drawer = closestComposed(el, ".inline-drawer");
    let t = clean(drawer?.querySelector(":scope > .inline-drawer-header, :scope > .inline-drawer-toggle")?.textContent);
    if (!t) {
      const dlg = closestComposed(el, '.popup, dialog, [role="dialog"]');
      t = clean(dlg?.getAttribute("aria-label")) || clean(dlg?.querySelector('h1, h2, h3, h4, [class*="title"]')?.textContent);
    }
    if (!t) {
      const parent = el.parentElement || shadowRootOf(el)?.host;
      t = parent ? closestComposed(parent, "[id]")?.id || "" : "";
    }
    return t.slice(0, 48);
  }
  var HEADING = 'h1, h2, h3, h4, h5, legend, .inline-drawer-header, [class*="title"], [class*="header"]';
  function headingOf(node, el) {
    for (const h of node.querySelectorAll?.(`:scope > ${HEADING.split(", ").join(", :scope > ")}`) || []) {
      if (h.contains(el) || h.querySelector(FIELD_SELECTOR + ", select")) continue;
      const t = clean(h.textContent);
      if (t && t.length <= 30) return t;
    }
    return "";
  }
  function fieldPlace(el, { opener = "" } = {}) {
    const headings = [];
    let drawerTitle = "";
    let windowTitle = "";
    for (let n = el.parentElement || shadowRootOf(el)?.host; n && n !== el.ownerDocument.body; n = n.parentElement || shadowRootOf(n)?.host) {
      if (n.matches?.(".inline-drawer")) {
        const t = clean(n.querySelector(":scope > .inline-drawer-header, :scope > .inline-drawer-toggle")?.textContent);
        if (t) {
          drawerTitle = t.slice(0, 40);
          headings.push(drawerTitle);
          continue;
        }
      }
      if (n.matches?.('.popup, dialog, [role="dialog"]')) {
        const t = clean(n.getAttribute("aria-label")) || headingOf(n, el);
        if (t && !windowTitle) windowTitle = t.slice(0, 40);
      }
      const h = headingOf(n, el);
      if (h) headings.push(h);
    }
    const outerIn = [...new Set(headings.reverse())];
    const plugin = drawerTitle ? outerIn.find((t) => t === drawerTitle) && outerIn[0] : opener || windowTitle || outerIn[0] || "";
    const path = outerIn.filter((t) => t !== plugin).slice(-3);
    const label = fieldLabel(el);
    if (label && path[path.length - 1] !== label) path.push(label);
    return { plugin: String(plugin || "").slice(0, 40), path };
  }
  function setFieldValue(el, value) {
    const view2 = el.ownerDocument.defaultView;
    const proto = el.tagName === "TEXTAREA" ? view2.HTMLTextAreaElement.prototype : view2.HTMLInputElement.prototype;
    const setter = Object.getOwnPropertyDescriptor(proto, "value")?.set;
    if (setter) setter.call(el, value);
    else el.value = value;
    el.dispatchEvent(new view2.Event("input", { bubbles: true, composed: true }));
    el.dispatchEvent(new view2.Event("change", { bubbles: true }));
  }

  // src/st.js
  var ctx2 = null;
  var modPromise = null;
  var oaiModPromise = null;
  var oaiMod = null;
  var cachedKeys = null;
  var modelApplyVersion = 0;
  var PROVIDERS = {
    api_key_openai: ["OpenAI", "https://api.openai.com/v1"],
    api_key_claude: ["Claude", "https://api.anthropic.com/v1"],
    api_key_openrouter: ["OpenRouter", "https://openrouter.ai/api/v1"],
    api_key_makersuite: ["Google AI Studio", "https://generativelanguage.googleapis.com"],
    api_key_deepseek: ["DeepSeek", "https://api.deepseek.com"],
    api_key_mistralai: ["MistralAI", "https://api.mistral.ai/v1"],
    api_key_groq: ["Groq", "https://api.groq.com/openai/v1"],
    api_key_xai: ["xAI (Grok)", "https://api.x.ai/v1"],
    api_key_custom: ["自定义 (OpenAI 兼容)", ""],
    api_key_cohere: ["Cohere", ""],
    api_key_perplexity: ["Perplexity", ""],
    api_key_moonshot: ["Moonshot", ""],
    api_key_siliconflow: ["SiliconFlow", ""],
    api_key_zai: ["Z.AI", ""],
    api_key_nanogpt: ["NanoGPT", ""],
    api_key_electronhub: ["Electron Hub", ""],
    api_key_novel: ["NovelAI", ""],
    api_key_horde: ["AI Horde", ""],
    api_key_vertexai: ["Vertex AI", ""],
    api_key_azure_openai: ["Azure OpenAI", ""],
    api_key_ooba: ["Text Generation WebUI", ""],
    api_key_koboldcpp: ["KoboldCpp", ""],
    api_key_llamacpp: ["llama.cpp", ""],
    api_key_tabby: ["TabbyAPI", ""],
    api_key_vllm: ["vLLM", ""],
    api_key_generic: ["Generic (OpenAI 兼容)", ""]
  };
  var MODEL_FIELD = { makersuite: "google" };
  var SLOT_SOURCE = {
    api_key_opencode: "opencode",
    api_key_openai: "openai",
    api_key_claude: "claude",
    api_key_openrouter: "openrouter",
    api_key_ai21: "ai21",
    api_key_makersuite: "makersuite",
    api_key_vertexai: "vertexai",
    api_key_mistralai: "mistralai",
    api_key_custom: "custom",
    api_key_cohere: "cohere",
    api_key_perplexity: "perplexity",
    api_key_groq: "groq",
    api_key_electronhub: "electronhub",
    api_key_chutes: "chutes",
    api_key_nanogpt: "nanogpt",
    api_key_deepseek: "deepseek",
    api_key_aimlapi: "aimlapi",
    api_key_xai: "xai",
    api_key_pollinations: "pollinations",
    api_key_moonshot: "moonshot",
    api_key_fireworks: "fireworks",
    api_key_cometapi: "cometapi",
    api_key_azure_openai: "azure_openai",
    api_key_zai: "zai",
    api_key_siliconflow: "siliconflow",
    api_key_workers_ai: "workers_ai",
    api_key_minimax: "minimax"
  };
  var PROXY_SOURCES = /* @__PURE__ */ new Set(["claude", "openai", "mistralai", "makersuite", "vertexai", "deepseek", "xai", "zai", "moonshot"]);
  var CUSTOM_FORMAT_KEYS = {
    openai_responses: "custom_openai_responses",
    claude_messages: "custom_claude_messages",
    gemini_interactions: "custom_gemini_interactions",
    gemini_generate_content: "custom_gemini_generate_content"
  };
  function additionalParamsSourceKey(s) {
    if (!s) return "openai";
    if (s.chat_completion_source !== "custom") return s.chat_completion_source || "openai";
    return CUSTOM_FORMAT_KEYS[s.custom_api_format] || "custom";
  }
  var NOT_A_KEY = /_url$|_id$|_json$/;
  function currentMainApi() {
    return document.getElementById("main_api")?.value ?? globalThis.SillyTavern?.getContext?.()?.mainApi;
  }
  function loadModule() {
    if (!modPromise) modPromise = hostImport("/scripts/secrets.js").catch((err) => {
      console.warn("[STAPI] ST secrets module not reachable, using raw endpoints", err);
      return null;
    });
    return modPromise;
  }
  function loadOpenAiModule() {
    if (!oaiModPromise) oaiModPromise = hostImport("/scripts/openai.js").then((m) => {
      oaiMod = m || null;
      return oaiMod;
    }).catch(() => null);
    return oaiModPromise;
  }
  async function post(path, body) {
    const res = await fetch(path, {
      method: "POST",
      headers: ctx2.getRequestHeaders(),
      body: JSON.stringify(body ?? {})
    });
    if (!res.ok) throw new Error(`${path} -> ${res.status}`);
    const text = await res.text();
    return text ? JSON.parse(text) : null;
  }
  var st = {
    init(context) {
      ctx2 = context;
      loadModule().then((m) => {
        if (m?.SECRET_KEYS) cachedKeys = Object.values(m.SECRET_KEYS);
      });
      loadOpenAiModule();
    },
    providerName(key) {
      if (PROVIDERS[key]) return PROVIDERS[key][0];
      const s = String(key || "").replace(/^api_key_/, "").replace(/_/g, " ");
      return s.charAt(0).toUpperCase() + s.slice(1);
    },
    providerUrl(key) {
      if (key === "api_key_custom") return ctx2.chatCompletionSettings?.custom_url || "";
      return PROVIDERS[key]?.[1] || "";
    },
    /** Picks the ST secret slot a URL most likely belongs to. */
    suggestTarget(url) {
      const host2 = hostOf(url);
      if (host2) {
        for (const [key, [, base]] of Object.entries(PROVIDERS)) {
          if (base && hostOf(base) === host2) return key;
        }
      }
      return "api_key_custom";
    },
    secretKeys() {
      const all = cachedKeys || Object.keys(PROVIDERS);
      return all.filter((k) => !NOT_A_KEY.test(k));
    },
    async canView() {
      try {
        return (await post("/api/secrets/settings"))?.allowKeysExposure === true;
      } catch {
        return false;
      }
    },
    async state() {
      return post("/api/secrets/read");
    },
    async initialState() {
      return (await loadModule())?.secret_state ?? this.state();
    },
    /** Every saved secret in ST, one entry per stored value. `value` is masked unless exposure is allowed. */
    async candidates(snapshot) {
      const state2 = snapshot === void 0 ? await this.state() : snapshot;
      const out = [];
      for (const [key, list] of Object.entries(state2 || {})) {
        if (!Array.isArray(list) || NOT_A_KEY.test(key)) continue;
        for (const s of list) {
          out.push({
            key,
            id: s.id,
            label: s.label || "",
            value: s.value || "",
            active: !!s.active,
            name: this.providerName(key),
            url: this.providerUrl(key)
          });
        }
      }
      return out;
    },
    async find(key, id) {
      const m = await loadModule();
      if (m) return m.findSecret(key, id);
      try {
        return (await post("/api/secrets/find", { key, id }))?.value ?? null;
      } catch {
        return null;
      }
    },
    /** Stores a new value under `key` and makes it active. Returns the new secret id. */
    async write(key, value, label) {
      const m = await loadModule();
      if (m) return m.writeSecret(key, value, label);
      return (await post("/api/secrets/write", { key, value, label }))?.id ?? null;
    },
    /** Makes an already stored secret the active one for its key. */
    async rotate(key, id) {
      const m = await loadModule();
      if (m) return m.rotateSecret(key, id);
      await post("/api/secrets/rotate", { key, id });
      globalThis.jQuery?.("#main_api").trigger("change");
    },
    async remove(key, id) {
      const m = await loadModule();
      if (m) return m.deleteSecret(key, id);
      await post("/api/secrets/delete", { key, id });
    },
    /**
     * A secret already stored under `key` that holds exactly `value`, so it can be reused instead of
     * written again. ST's writeSecret always appends, and every append is one more row in its key list.
     * Only exact matches count: with keys hidden (no allowKeysExposure) nothing can be compared safely.
     */
    async findSame(key, value) {
      if (!value) return null;
      const state2 = await this.state().catch(() => null);
      const list = Array.isArray(state2?.[key]) ? state2[key] : [];
      return list.find((s) => s.value && !s.value.includes("*") && s.value === value) || null;
    },
    /**
     * Groups of identical values per secret slot. Keeps the active one (or the first) of each group.
     * Needs allowKeysExposure; with masked values duplicates cannot be told apart.
     * @returns {Promise<{canView: boolean, groups: {key: string, keep: object, drop: object[]}[]}>}
     */
    async duplicates() {
      const canView = await this.canView();
      if (!canView) return { canView, groups: [] };
      const state2 = await this.state();
      const groups = [];
      for (const [key, list] of Object.entries(state2 || {})) {
        if (!Array.isArray(list) || NOT_A_KEY.test(key)) continue;
        const byValue = /* @__PURE__ */ new Map();
        for (const s of list) {
          if (!s.value || s.value.includes("*")) continue;
          if (!byValue.has(s.value)) byValue.set(s.value, []);
          byValue.get(s.value).push(s);
        }
        for (const same of byValue.values()) {
          if (same.length < 2) continue;
          const keep = same.find((s) => s.active) || same[0];
          groups.push({ key, keep, drop: same.filter((s) => s !== keep) });
        }
      }
      return { canView, groups };
    },
    /**
     * Deletes many secrets of one slot. ST's own deleteSecret re-reads the store and reconnects after every
     * single call, which with thousands of duplicates would hammer the server; this posts the raw deletes and
     * refreshes ST once at the end. `onProgress(done, total)` reports along the way.
     */
    async removeMany(key, ids, onProgress = () => {
    }) {
      let done = 0;
      let next2 = 0;
      const failed = [];
      const removeOne = async (id) => {
        for (let attempt2 = 0; ; attempt2++) {
          try {
            return await post("/api/secrets/delete", { key, id });
          } catch (err) {
            if (attempt2 >= 3) throw err;
            await new Promise((r) => setTimeout(r, 300 * (attempt2 + 1)));
          }
        }
      };
      const worker = async () => {
        while (next2 < ids.length) {
          const id = ids[next2++];
          try {
            await removeOne(id);
          } catch {
            failed.push(id);
          }
          done++;
          if (done % 25 === 0 || done === ids.length) onProgress(done, ids.length);
        }
      };
      await Promise.all(Array.from({ length: Math.min(6, ids.length) }, worker));
      const m = await loadModule();
      if (m) {
        await m.readSecretState();
        await ctx2.eventSource?.emit?.(ctx2.eventTypes?.SECRET_DELETED, key);
      }
      return { done: done - failed.length, failed };
    },
    async rename(key, id, label) {
      const m = await loadModule();
      if (m) return m.renameSecret(key, id, label);
      await post("/api/secrets/rename", { key, id, label });
    },
    /**
     * Picks `model` in ST's model dropdown for the current chat completion source, the same as choosing it by hand.
     * Reconnecting (switching key or proxy preset) reloads the list and keeps the model only if it is in the
     * settings, so the settings are written first and the choice is applied again once ST is back online.
     * @returns {boolean} whether there was a model dropdown to set
     */
    applyModel(model) {
      const version = ++modelApplyVersion;
      const s = ctx2.chatCompletionSettings;
      if (!s || !model) return false;
      const source = s.chat_completion_source;
      const base = MODEL_FIELD[source] || source;
      const apply = () => {
        s[`${base}_model`] = model;
        const sel = document.getElementById(`model_${base}_select`);
        if (sel && ![...sel.options].some((o) => o.value === model)) {
          const group = sel.querySelector("#openai_external_category") || sel;
          group.append(new Option(model, model));
        }
        const $ = globalThis.jQuery;
        if (sel) {
          sel.value = model;
          if ($) $(sel).trigger("change");
          else sel.dispatchEvent(new Event("change", { bubbles: true }));
        }
        if (source === "custom") {
          const input = document.getElementById("custom_model_id");
          if (input) setFieldValue(input, model);
        }
        ctx2.saveSettingsDebounced();
        return !!sel;
      };
      const ok = apply();
      const { eventSource, eventTypes } = ctx2;
      if (eventSource?.once && eventTypes?.ONLINE_STATUS_CHANGED) {
        let done = false;
        const again = () => {
          if (done) return;
          done = true;
          if (version !== modelApplyVersion || ctx2.chatCompletionSettings !== s || s.chat_completion_source !== source || s[`${base}_model`] !== model) return;
          if (document.getElementById(`model_${base}_select`)?.value !== model) apply();
        };
        eventSource.once(eventTypes.ONLINE_STATUS_CHANGED, () => setTimeout(again, 50));
        setTimeout(() => {
          done = true;
        }, 15e3);
      }
      return ok;
    },
    /**
     * Reverse proxies only apply to some chat completion sources. Switches to OpenAI when the current
     * one ignores them, and returns the new source's name, or '' when nothing had to change.
     */
    ensureProxySource() {
      const s = ctx2.chatCompletionSettings;
      if (!s || PROXY_SOURCES.has(s.chat_completion_source)) return "";
      const sel = document.getElementById("chat_completion_source");
      if (!sel) return "";
      sel.value = "openai";
      const $ = globalThis.jQuery;
      if ($) $(sel).trigger("change");
      else sel.dispatchEvent(new Event("change", { bubbles: true }));
      return "OpenAI";
    },
    /**
     * Makes ST actually send through the secret slot it was just given. A key written to, say,
     * api_key_custom does nothing while ST is on another chat completion source, or while a reverse proxy
     * preset is selected (proxy URL + password win over the key slot). Before this, "用于酒馆" reported
     * success but the chat kept going to the previous relay.
     * @returns {string} what had to change, '' when nothing did
     */
    useSlot(slot) {
      const source = SLOT_SOURCE[slot];
      const selector = document.getElementById("chat_completion_source");
      if (!source || !selector || ![...selector.options].some((option) => option.value === source)) return "";
      const s = ctx2.chatCompletionSettings;
      const $ = globalThis.jQuery;
      const pick2 = (id, value) => {
        const sel = document.getElementById(id);
        if (!sel || sel.value === value || ![...sel.options].some((o) => o.value === value)) return false;
        sel.value = value;
        if ($) $(sel).trigger("change");
        else sel.dispatchEvent(new Event("change", { bubbles: true }));
        return true;
      };
      const changed = [];
      if (currentMainApi() !== "openai" && pick2("main_api", "openai")) changed.push("切到聊天补全");
      if (pick2("chat_completion_source", source)) changed.push("切换聊天补全来源");
      if (s?.reverse_proxy && PROXY_SOURCES.has(source) && pick2("openai_proxy_preset", "None")) {
        changed.push("关闭反向代理预设");
      }
      return changed.join("、");
    },
    /**
     * The chat completion source ST is set to right now, when that source cannot use a reverse proxy but
     * takes its own URL + key: "自定义（兼容 OpenAI）". Profiles applied there should stay there instead of
     * turning ST into "OpenAI + 反向代理", which users read as the switch having gone wrong.
     */
    keepsOwnUrl() {
      const source = ctx2.chatCompletionSettings?.chat_completion_source;
      return currentMainApi() === "openai" && source === "custom" ? "api_key_custom" : "";
    },
    usesSecretSlot(slot) {
      const source = SLOT_SOURCE[slot];
      if (source && (currentMainApi() !== "openai" || ctx2.chatCompletionSettings?.chat_completion_source !== source)) return false;
      return !this.proxyInUse();
    },
    /** Whether ST is sending through a reverse proxy right now; its API key slot is ignored then. */
    proxyInUse() {
      const s = ctx2.chatCompletionSettings;
      return currentMainApi() === "openai" && !!s?.reverse_proxy && PROXY_SOURCES.has(s.chat_completion_source);
    },
    currentModel() {
      const s = ctx2?.chatCompletionSettings;
      const mainApi = currentMainApi();
      if (mainApi === "openai" && s) {
        const source = s.chat_completion_source;
        if (source === "custom") {
          const domVal = document.getElementById("custom_model_id")?.value?.trim();
          if (domVal) return domVal;
          return String(s.custom_model_id || s.custom_model || "").trim();
        }
        const base = MODEL_FIELD[source] || source;
        const fromSettings = String(s[`${base}_model`] || "").trim();
        if (fromSettings) return fromSettings;
        const domSel = document.getElementById(`model_${base}_select`)?.value?.trim();
        if (domSel) return domSel;
        return "";
      }
      const statusEl = document.getElementById("online_status_text");
      const statusText = statusEl?.textContent?.trim() || "";
      if (statusText && !/^(no connection|未连接|not connected)$/i.test(statusText)) {
        return statusText;
      }
      const online = String(ctx2?.onlineStatus || "").trim();
      if (online && online !== "no_connection") return online;
      return "";
    },
    availableModels() {
      const s = ctx2?.chatCompletionSettings;
      if (currentMainApi() !== "openai" || !s) return [];
      const source = s.chat_completion_source;
      const base = MODEL_FIELD[source] || source;
      const sel = document.getElementById(`model_${base}_select`);
      if (!sel) return [];
      return [...new Set([...sel.options].map((o) => String(o.value || "").trim()).filter(Boolean))];
    },
    /** Short channel name for the header badge (can be abbreviated) + full model name. */
    currentChannelInfo(activeProfileName = "") {
      const SHORT_SOURCE = {
        openai: "OpenAI",
        claude: "Claude",
        openrouter: "OR",
        makersuite: "Gemini",
        vertexai: "Vertex",
        deepseek: "DeepSeek",
        mistralai: "Mistral",
        groq: "Groq",
        xai: "xAI",
        custom: "自定义",
        cohere: "Cohere",
        perplexity: "PPLX",
        moonshot: "Moonshot",
        siliconflow: "硅基",
        zai: "Z.AI",
        nanogpt: "NanoGPT",
        electronhub: "EHub",
        azure_openai: "Azure",
        chutes: "Chutes",
        fireworks: "Fireworks",
        minimax: "MiniMax",
        workers_ai: "CF",
        pollinations: "Pollinations",
        cometapi: "Comet",
        aimlapi: "AIML",
        ai21: "AI21",
        opencode: "OpenCode"
      };
      const SHORT_MAIN = {
        textgenerationwebui: "TGW",
        kobold: "Kobold",
        koboldhorde: "Horde",
        novel: "NovelAI",
        ooba: "Ooba",
        mancer: "Mancer",
        vllm: "vLLM",
        aphrodite: "Aphrodite",
        tabby: "Tabby",
        llamacpp: "llama.cpp",
        ollama: "Ollama"
      };
      const mainApi = currentMainApi();
      const s = ctx2?.chatCompletionSettings;
      let channel = "";
      if (mainApi === "openai" && s) {
        const source = s.chat_completion_source || "openai";
        const sourceShort = SHORT_SOURCE[source] || source;
        if (this.proxyInUse()) {
          const presetSel = document.getElementById("openai_proxy_preset")?.value;
          const presetName = presetSel && presetSel !== "None" ? presetSel.trim() : "";
          channel = activeProfileName || presetName || hostOf(s.reverse_proxy) || `${sourceShort}反代`;
        } else if (source === "custom") {
          channel = activeProfileName || hostOf(s.custom_url) || "自定义";
        } else {
          channel = activeProfileName || sourceShort;
        }
      } else if (mainApi) {
        channel = activeProfileName || SHORT_MAIN[mainApi] || mainApi;
      }
      return {
        channel: channel || "未连接",
        model: this.currentModel() || "未选择模型"
      };
    },
    /** Custom (OpenAI-compatible) source keeps its URL in chat completion settings, not in secrets. */
    setCustomUrl(url) {
      const el = document.getElementById("custom_api_url_text");
      if (el) {
        setFieldValue(el, url);
      } else if (ctx2.chatCompletionSettings) {
        ctx2.chatCompletionSettings.custom_url = url;
        ctx2.saveSettingsDebounced();
      }
    },
    /** Reads ST/TT's current "Additional Parameters" (supports both TT additional_parameters_by_source and native ST). */
    readAdditionalParams() {
      const live2 = globalThis.SillyTavern?.getContext?.() || ctx2;
      const s = oaiMod?.oai_settings || live2?.chatCompletionSettings;
      if (typeof oaiMod?.getAdditionalParametersForSource === "function" && s) {
        const entry = oaiMod.getAdditionalParametersForSource(s, void 0, { create: false });
        return {
          includeBody: typeof entry?.include_body === "string" ? entry.include_body : "",
          excludeBody: typeof entry?.exclude_body === "string" ? entry.exclude_body : "",
          includeHeaders: typeof entry?.include_headers === "string" ? entry.include_headers : ""
        };
      }
      if (s?.additional_parameters_by_source && typeof s.additional_parameters_by_source === "object") {
        const entry = s.additional_parameters_by_source[additionalParamsSourceKey(s)];
        return {
          includeBody: typeof entry?.include_body === "string" ? entry.include_body : "",
          excludeBody: typeof entry?.exclude_body === "string" ? entry.exclude_body : "",
          includeHeaders: typeof entry?.include_headers === "string" ? entry.include_headers : ""
        };
      }
      return {
        includeBody: typeof s?.custom_include_body === "string" ? s.custom_include_body : "",
        excludeBody: typeof s?.custom_exclude_body === "string" ? s.custom_exclude_body : "",
        includeHeaders: typeof s?.custom_include_headers === "string" ? s.custom_include_headers : ""
      };
    },
    /**
     * Applies a profile's Additional Parameters to TT (`additional_parameters_by_source`) or native ST
     * (`custom_include_body` / `exclude_body` / `include_headers`) and open dialog inputs if any.
     * Always writes all three fields (clearing to '' when unset) so switching profiles never leaks old params.
     * @returns {boolean} whether any setting value changed
     */
    applyAdditionalParams(profile) {
      const live2 = globalThis.SillyTavern?.getContext?.() || ctx2;
      const targets = [oaiMod?.oai_settings, live2?.chatCompletionSettings].filter((t, i, arr) => t && arr.indexOf(t) === i);
      if (!targets.length) return false;
      const includeBody = typeof profile?.includeBody === "string" ? profile.includeBody : "";
      const excludeBody = typeof profile?.excludeBody === "string" ? profile.excludeBody : "";
      const includeHeaders = typeof profile?.includeHeaders === "string" ? profile.includeHeaders : "";
      const nextByKey = {
        include_body: includeBody,
        exclude_body: excludeBody,
        include_headers: includeHeaders
      };
      const nextLegacy = {
        custom_include_body: includeBody,
        custom_exclude_body: excludeBody,
        custom_include_headers: includeHeaders
      };
      let changed = false;
      for (const s of targets) {
        if (typeof oaiMod?.getAdditionalParametersForSource === "function") {
          const entry = oaiMod.getAdditionalParametersForSource(s);
          for (const [k, val] of Object.entries(nextByKey)) {
            if ((entry[k] || "") !== val) {
              entry[k] = val;
              changed = true;
            }
          }
        } else if (s.additional_parameters_by_source && typeof s.additional_parameters_by_source === "object") {
          const srcKey = additionalParamsSourceKey(s);
          const entry = s.additional_parameters_by_source[srcKey] ?? (s.additional_parameters_by_source[srcKey] = { include_body: "", exclude_body: "", include_headers: "" });
          for (const [k, val] of Object.entries(nextByKey)) {
            if ((entry[k] || "") !== val) {
              entry[k] = val;
              changed = true;
            }
          }
        } else {
          for (const [k, val] of Object.entries(nextLegacy)) {
            if ((s[k] || "") !== val) {
              s[k] = val;
              changed = true;
            }
          }
        }
      }
      for (const [domId, val] of Object.entries(nextLegacy)) {
        const domEl = document.getElementById(domId);
        if (domEl && domEl.value !== val) setFieldValue(domEl, val);
      }
      if (changed) (live2?.saveSettingsDebounced || ctx2?.saveSettingsDebounced)?.();
      return changed;
    }
  };

  // src/proxy.js
  var ctx3 = null;
  var modPromise2 = null;
  function loadModule2() {
    if (!modPromise2) modPromise2 = hostImport("/scripts/openai.js").catch((err) => {
      console.warn("[STAPI] ST openai module not reachable, proxy presets are read-only", err);
      return null;
    });
    return modPromise2;
  }
  var clean2 = (p) => ({
    name: String(p?.name ?? ""),
    url: String(p?.url ?? "").trim(),
    password: String(p?.password ?? "").trim()
  });
  async function fromSettingsFile() {
    try {
      const res = await fetch("/api/settings/get", { method: "POST", headers: ctx3.getRequestHeaders(), body: "{}" });
      if (!res.ok) return [];
      const data = await res.json();
      const proxies = JSON.parse(data?.settings || "{}")?.proxies;
      return Array.isArray(proxies) ? proxies : [];
    } catch {
      return [];
    }
  }
  var proxy = {
    init(context) {
      ctx3 = context;
      loadModule2();
    },
    /** Saved presets, without ST's built-in empty "None". */
    async list() {
      const m = await loadModule2();
      const raw = Array.isArray(m?.proxies) ? m.proxies : await fromSettingsFile();
      return raw.map(clean2).filter((p) => p.name && p.name !== "None" && (p.url || p.password));
    },
    async selectedName() {
      const m = await loadModule2();
      return m?.selected_proxy?.name || "";
    },
    /**
     * Changes a preset in place and saves ST's settings. Keeps the old name if the new one is taken.
     * @returns {Promise<{name:string, url:string, password:string}|null>} the preset after the update
     */
    async update(oldName, { name, url, password }) {
      const m = await loadModule2();
      const preset = Array.isArray(m?.proxies) && m.proxies.find((p) => p.name === oldName);
      if (!preset) return null;
      preset.url = url;
      preset.password = password;
      const nextName = String(name || "").trim();
      if (nextName && nextName !== oldName && nextName !== "None" && !m.proxies.some((p) => p.name === nextName)) {
        preset.name = nextName;
        const opt = [...document.getElementById("openai_proxy_preset")?.options || []].find((o) => o.value === oldName);
        if (opt) {
          opt.value = nextName;
          opt.textContent = nextName;
        }
      }
      if (m.selected_proxy === preset || m.selected_proxy?.name === oldName) {
        const nameEl = document.getElementById("openai_reverse_proxy_name");
        if (nameEl) nameEl.value = preset.name;
        const urlEl = document.getElementById("openai_reverse_proxy");
        const keyEl = document.getElementById("openai_proxy_access_key");
        if (urlEl) setFieldValue(urlEl, url);
        if (keyEl) setFieldValue(keyEl, password);
        if (ctx3.chatCompletionSettings) {
          ctx3.chatCompletionSettings.reverse_proxy = url;
          ctx3.chatCompletionSettings.proxy_password = password;
        }
      }
      ctx3.saveSettingsDebounced();
      return clean2(preset);
    },
    /**
     * Adds a preset, or returns an existing one that already holds the same URL + password.
     * A taken name gets a " (2)" style suffix instead of overwriting the other preset.
     * @returns {Promise<{name:string, url:string, password:string}|null>}
     */
    async create({ name, url, password }) {
      const m = await loadModule2();
      if (!Array.isArray(m?.proxies)) return null;
      const same = m.proxies.find((p) => p.name !== "None" && clean2(p).url === url && clean2(p).password === password);
      if (same) return clean2(same);
      const base = String(name || "").trim() || "新预设";
      let n = base === "None" ? "None 1" : base;
      for (let i = 2; m.proxies.some((p) => p.name === n); i++) n = `${base} (${i})`;
      const preset = { name: n, url, password };
      m.proxies.push(preset);
      document.getElementById("openai_proxy_preset")?.append(new Option(n, n));
      ctx3.saveSettingsDebounced();
      return clean2(preset);
    },
    /** Selects a preset the same way choosing it in ST's dropdown does. */
    async select(name) {
      const sel = document.getElementById("openai_proxy_preset");
      if (!sel || ![...sel.options].some((o) => o.value === name)) return false;
      sel.value = name;
      sel.dispatchEvent(new Event("change", { bubbles: true }));
      return true;
    }
  };

  // src/capture.js
  var PAGE_SIZE = 20;
  var pending = /* @__PURE__ */ new Map();
  var dismissed = /* @__PURE__ */ new Set();
  var saveSelection;
  var layer;
  var returnFocus;
  var opening;
  var saving = false;
  var page = 0;
  var captureEnabled = () => store.options.capture && !store.options.autoImport;
  function initCapture(save2) {
    saveSelection = save2;
    store.onChange(() => {
      if (!captureEnabled() && !saving) clearDialog();
    });
    onCleanup(clearDialog);
  }
  function offerCaptures(items) {
    if (!captureEnabled() || !items.length) return;
    const single = !pending.size && items.length === 1;
    for (const it of items) {
      const id = it.key ? "pair:" + JSON.stringify([it.key, urlIdentity(it.url)]) : it.ref;
      if (dismissed.has(hashKey(id))) continue;
      let group = pending.get(id);
      if (!group) {
        group = { items: [], checked: single };
        pending.set(id, group);
      }
      if (!group.items.some((other2) => other2.ref === it.ref)) group.items.push(it);
    }
    if (!pending.size) return;
    if (layer) render();
    else if (!opening) opening = setTimeout(openDialog, 0);
  }
  function clearDialog() {
    clearTimeout(opening);
    opening = null;
    pending.clear();
    page = 0;
    if (!layer) return;
    if (layer.open) layer.close?.();
    layer.remove();
    layer = null;
    window.removeEventListener("resize", positionFallback);
    window.visualViewport?.removeEventListener("resize", positionFallback);
    window.visualViewport?.removeEventListener("scroll", positionFallback);
    if (returnFocus?.isConnected) returnFocus.focus({ preventScroll: true });
    returnFocus = null;
  }
  function dismiss() {
    if (saving) return;
    for (const id of pending.keys()) dismissed.add(hashKey(id));
    clearDialog();
  }
  function openDialog() {
    opening = null;
    if (!pending.size || !captureEnabled()) return clearDialog();
    returnFocus = document.activeElement;
    layer = document.createElement("dialog");
    layer.className = "avm-root avm-capture-layer";
    layer.setAttribute("aria-labelledby", "avm-capture-title");
    layer.setAttribute("aria-modal", "true");
    layer.innerHTML = `
        <section class="avm-capture-card">
            <header><span class="avm-capture-mark" aria-hidden="true"><i class="fa-solid fa-key"></i></span>
                <div><small>STAPI</small><h2 id="avm-capture-title" tabindex="-1">发现新密钥</h2></div></header>
            <p data-caption></p>
            <div class="avm-capture-list"></div>
            <nav class="avm-pages" aria-label="新配置翻页" hidden>
                <button type="button" class="avm-btn" data-step="-1">上一页</button><span></span>
                <button type="button" class="avm-btn" data-step="1">下一页</button></nav>
            <p data-status role="status" hidden></p>
            <footer><button type="button" class="avm-btn" data-cancel>取消</button>
                <button type="button" class="avm-btn is-primary" data-add>新增</button></footer>
        </section>`;
    layer.addEventListener("change", (e) => {
      const input = e.target;
      if (saving || !input.matches("[data-pick]")) return;
      [...pending.values()][Number(input.dataset.pick)].checked = input.checked;
      updateAdd();
    });
    layer.addEventListener("click", (e) => {
      const button = e.target.closest("button");
      if (!button || saving) return;
      if (button.hasAttribute("data-cancel")) dismiss();
      else if (button.hasAttribute("data-add")) confirmSelection();
      else if (button.dataset.step) {
        page += Number(button.dataset.step);
        render();
        layer.querySelector(".avm-capture-list").scrollTop = 0;
      }
    });
    layer.addEventListener("cancel", (e) => {
      e.preventDefault();
      dismiss();
    });
    layer.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        e.preventDefault();
        e.stopPropagation();
        dismiss();
      } else if (e.key === "Tab" && layer.classList.contains("is-fallback")) {
        const nodes = [...layer.querySelectorAll("button:enabled,input:enabled")].filter((n) => n.getClientRects().length);
        const first = nodes[0], last = nodes[nodes.length - 1];
        if (e.shiftKey && (document.activeElement === first || document.activeElement.tagName === "H2")) {
          e.preventDefault();
          last?.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first?.focus();
        }
      }
    });
    document.body.append(layer);
    render();
    try {
      layer.showModal();
    } catch {
      const host2 = [...document.querySelectorAll("dialog[open]")].filter((d) => d !== layer).pop() || document.body;
      host2.append(layer);
      layer.setAttribute("open", "");
      layer.setAttribute("role", "dialog");
      layer.classList.add("is-fallback");
      positionFallback();
      window.addEventListener("resize", positionFallback);
      window.visualViewport?.addEventListener("resize", positionFallback);
      window.visualViewport?.addEventListener("scroll", positionFallback);
    }
    layer.querySelector("h2").focus({ preventScroll: true });
  }
  function positionFallback() {
    if (!layer?.classList.contains("is-fallback")) return;
    const v = window.visualViewport;
    Object.assign(layer.style, { top: "0", left: "0", width: (v?.width || innerWidth) + "px", height: (v?.height || innerHeight) + "px" });
    const rect = layer.getBoundingClientRect();
    layer.style.left = (v?.offsetLeft || 0) - rect.left + "px";
    layer.style.top = (v?.offsetTop || 0) - rect.top + "px";
  }
  function updateAdd() {
    const count = [...pending.values()].filter((g) => g.checked).length;
    const button = layer.querySelector("[data-add]");
    button.textContent = saving ? "保存中…" : pending.size === 1 ? "新增" : `新增（${count}）`;
    button.disabled = saving || !count;
  }
  function render() {
    const groups = [...pending.values()];
    const many = groups.length > 1;
    if (!many && !saving) groups[0].checked = true;
    layer.querySelector("[data-caption]").textContent = many ? `发现 ${groups.length} 项新配置，请勾选要加入管理器的项。` : "要将这项配置加入管理器吗？";
    const offset = page * PAGE_SIZE;
    layer.querySelector(".avm-capture-list").innerHTML = groups.slice(offset, offset + PAGE_SIZE).map((group, i) => {
      const it = group.items.find((x) => x.ref) || group.items[0];
      const secret = it.key || it.keyHint || "";
      const tail = secret ? "••••" + (secret.length > 6 ? secret.slice(-3) : "") : "";
      const name = it.name && it.name !== secret ? it.name : "API 配置";
      const secretId = many && it.stRef && !it.key ? "ID " + it.stRef.id : "";
      const source = [it.source, hostOf(it.url), tail, secretId].filter(Boolean).join(" · ");
      const check = many ? `<input type="checkbox" data-pick="${i + offset}" ${group.checked ? "checked" : ""} ${saving ? "disabled" : ""}>` : "";
      return `<label>${check}<span><b>${esc(name)}</b><small>${esc(source)}</small></span></label>`;
    }).join("");
    const pages = Math.ceil(groups.length / PAGE_SIZE);
    const nav = layer.querySelector("nav");
    nav.hidden = pages <= 1;
    nav.querySelector("span").textContent = `${page + 1} / ${pages}`;
    nav.firstElementChild.disabled = saving || page === 0;
    nav.lastElementChild.disabled = saving || page + 1 >= pages;
    layer.querySelector("[data-cancel]").disabled = saving;
    updateAdd();
  }
  async function confirmSelection() {
    if (saving || !captureEnabled()) return;
    const entries = [...pending];
    const selected2 = entries.filter(([, g]) => g.checked).map(([, g]) => g.items.slice());
    if (!selected2.length) return;
    saving = true;
    render();
    const status = layer.querySelector("[data-status]");
    status.hidden = true;
    try {
      const added = await saveSelection(selected2);
      for (const [id] of entries) {
        dismissed.add(hashKey(id));
        pending.delete(id);
      }
      if (!added) toastr.info("所选配置已保存或来源已变更。", "STAPI");
    } catch (err) {
      console.warn("[API Vault] capture save failed", err);
      status.textContent = "暂时无法读取配置，可以重试或取消。";
      status.hidden = false;
    } finally {
      saving = false;
      if (!pending.size || !captureEnabled()) clearDialog();
      else {
        page = 0;
        render();
      }
    }
  }

  // src/scan.js
  var isPlain = (v) => v && typeof v === "object" && !Array.isArray(v);
  var looksUrl = (v) => /^https?:\/\/\S+$/i.test(v.trim());
  var UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
  var looksKey = (v) => v.trim().length >= 8 && !/\s/.test(v.trim()) && !looksUrl(v) && !UUID.test(v.trim());
  var NAME_TOKENS = /* @__PURE__ */ new Set(["name", "label", "title", "alias", "remark", "remarks", "nickname", "nick", "note", "display"]);
  var NOT_NAME_TOKENS = /* @__PURE__ */ new Set(["model", "prompt", "template", "file", "user", "char", "character", "avatar", "preset", "voice", "key", "url"]);
  var EXACT_NAME = /^(name|label|title|alias|remark|displayName|display_name|channelName|channel_name|nickname)$/i;
  var FIELD_WORDS = /* @__PURE__ */ new Set(["api", "key", "apikey", "token", "secret", "password", "passwd", "pwd", "pass", "bearer", "authorization", "credential", "credentials", "url", "uri", "endpoint", "host", "baseurl", "apiurl", "apibase", "proxy", "server", "domain", "address", "addr", "base", "access"]);
  var fieldWords = (prop) => tokenize(prop).filter((t) => !FIELD_WORDS.has(t));
  function pairedUrl(keyProp, urls) {
    const keyWords = fieldWords(keyProp);
    const scored = urls.map((url) => {
      const words = fieldWords(url.prop);
      const score = words.join("") && words.join("") === keyWords.join("") ? 1e3 : words.filter((t) => keyWords.includes(t)).length;
      return { url, words, score };
    }).sort((a, b) => b.score - a.score);
    if (scored[0]?.score > 0 && scored[0].score !== scored[1]?.score) return scored[0].url;
    if (scored.length === 1 && (!keyWords.length || !scored[0].words.length)) return scored[0].url;
    return null;
  }
  function pickNameProp(node) {
    const hits = [];
    for (const [prop, value] of Object.entries(node)) {
      if (typeof value !== "string") continue;
      const v = value.trim();
      if (!v || v.length > 60 || looksUrl(v) || /^(sk|ak|pk)-/i.test(v)) continue;
      const tokens = tokenize(prop);
      if (!tokens.some((t) => NAME_TOKENS.has(t)) || tokens.some((t) => NOT_NAME_TOKENS.has(t))) continue;
      hits.push({ prop, value: v, exact: EXACT_NAME.test(prop) });
    }
    hits.sort((a, b) => b.exact - a.exact);
    return hits[0] || null;
  }
  function scanExtensionSettings(settings, { maxDepth = 6 } = {}) {
    const out = [];
    const seen = /* @__PURE__ */ new WeakSet();
    const visit = (node, segs, depth) => {
      if (!node || typeof node !== "object" || seen.has(node) || depth > maxDepth) return;
      seen.add(node);
      if (Array.isArray(node)) {
        node.forEach((v, i) => visit(v, [...segs, String(i)], depth + 1));
        return;
      }
      const urls = [];
      const keys = [];
      for (const [prop, value] of Object.entries(node)) {
        if (typeof value === "string" && value.trim()) {
          const kind = classifyDescriptor({ id: prop, value });
          if (kind === KIND.URL && looksUrl(value)) urls.push({ prop, value: value.trim() });
          else if (kind === KIND.KEY && looksKey(value)) keys.push({ prop, value: value.trim() });
        } else if (typeof value === "object") {
          visit(value, [...segs, prop], depth + 1);
        }
      }
      if (!keys.length) return;
      const source = segs[0];
      const named = pickNameProp(node);
      for (const k of keys) {
        const paired = pairedUrl(k.prop, urls);
        if (urls.length && !paired) continue;
        const url = paired?.value || "";
        out.push({
          source,
          url,
          key: k.value,
          label: named?.value || "",
          name: named?.value || guessName(url, source),
          ref: { segs, keyProp: k.prop, urlProp: paired?.prop || "", urlSeen: url, nameProp: named?.prop || "", nameSeen: named?.value || "" }
        });
      }
    };
    if (isPlain(settings)) {
      for (const [ext, value] of Object.entries(settings)) {
        if (ext === MODULE || ST_OWNED_SETTINGS.has(ext)) continue;
        visit(value, [ext], 1);
      }
      const { apiUrl, apiKey } = settings;
      if (typeof apiKey === "string" && looksKey(apiKey)) {
        out.push({
          source: "Extras",
          url: typeof apiUrl === "string" ? apiUrl : "",
          key: apiKey.trim(),
          label: "",
          name: "Extras API",
          ref: { segs: [], keyProp: "apiKey", urlProp: "apiUrl", urlSeen: typeof apiUrl === "string" ? apiUrl : "", nameProp: "", nameSeen: "" }
        });
      }
    }
    const unique = /* @__PURE__ */ new Map();
    const add = (id, c, ref) => {
      const entry = unique.get(id) || { ...c, refs: [] };
      if (!entry.label && c.label) Object.assign(entry, { label: c.label, name: c.name });
      entry.refs.push({ ...ref, source: c.source, hash: hashKey(c.key) });
      unique.set(id, entry);
    };
    const pairId = (c) => `${c.key}
${urlIdentity(c.url)}`;
    const firstWithUrl = /* @__PURE__ */ new Map();
    for (const { ref, ...c } of out) {
      if (!c.url) continue;
      const id = pairId(c);
      if (!firstWithUrl.has(c.key)) firstWithUrl.set(c.key, id);
      add(id, c, ref);
    }
    for (const { ref, ...c } of out) {
      if (c.url) continue;
      add(firstWithUrl.get(c.key) || pairId(c), c, ref);
    }
    return [...unique.values()];
  }
  function parentAt(root2, segs) {
    let node = root2;
    for (const s of segs) {
      if (!node || typeof node !== "object") return null;
      node = node[s];
    }
    return node && typeof node === "object" ? node : null;
  }
  function readAt(root2, segs, prop) {
    return parentAt(root2, segs)?.[prop];
  }
  function writeAt(root2, segs, prop, value) {
    const parent = parentAt(root2, segs);
    if (!parent || !(prop in parent)) return false;
    parent[prop] = value;
    return true;
  }

  // src/sync.js
  var ST_SOURCE = "酒馆";
  var PROXY_SOURCE = "反向代理";
  var DATE_LABEL = /^\d{1,4}[/.\-年]\d{1,2}/;
  var ctx4 = null;
  var busyUntil = 0;
  var syncTimer = null;
  var pendingSync = null;
  var syncRunning = false;
  var retrySecretRead = false;
  var activeRefs = /* @__PURE__ */ new Set();
  var activeProxy = "";
  var proxyInUse = false;
  function initSync(context) {
    ctx4 = context;
  }
  var observed = /* @__PURE__ */ new Set();
  var secretsPrimed = false;
  var proxiesPrimed = false;
  var captureReady;
  function selectSources({ state: state2, presets, extensions }, include) {
    const selectedState = {};
    for (const [slot, rows] of Object.entries(state2 || {})) {
      if (!Array.isArray(rows)) continue;
      const selected2 = rows.filter((row) => row?.id && include(slot + ":" + row.id, "secret"));
      if (selected2.length) selectedState[slot] = selected2;
    }
    return {
      state: Object.keys(selectedState).length ? selectedState : null,
      presets: { ...presets, list: (presets.list || []).filter((p) => include("proxy:" + proxyHash(p.url, p.password), "proxy")) },
      extensions: extensions.filter((e) => include(extImportRef(e.source, e.key, e.url), "extension"))
    };
  }
  function primeCapture() {
    const extensions = scanExtensionSettings(ctx4.extensionSettings);
    captureReady = Promise.all([st.initialState().catch(() => null), proxy.list().catch(() => null)]).then(([state2, list]) => {
      selectSources({ state: state2, presets: { list }, extensions }, (ref) => {
        observed.add(ref);
        return false;
      });
      secretsPrimed = state2 !== null;
      proxiesPrimed = list !== null;
    });
  }
  async function discoverForCapture(sources) {
    await captureReady;
    const enabled = captureEnabled();
    const fresh = selectSources(sources, (ref, type) => {
      if (observed.has(ref)) return false;
      observed.add(ref);
      return enabled && (type !== "secret" || secretsPrimed) && (type !== "proxy" || proxiesPrimed);
    });
    if (sources.state !== null) secretsPrimed = true;
    if (sources.presets.list !== null) proxiesPrimed = true;
    if (!fresh.state && !fresh.presets.list.length && !fresh.extensions.length) return;
    const { items } = await collectCandidates(fresh);
    offerCaptures(items.filter((it) => !it.existing && !it.removed && (it.key || it.keyHint || it.url)));
  }
  async function saveCaptured(groups) {
    const all = groups.flat();
    const saved = all.filter((it) => it.ref);
    let added = 0;
    if (saved.length) {
      const selectedRefs = /* @__PURE__ */ new Map();
      for (const it of saved) for (const ref of it.sourceRefs) selectedRefs.set(ref, it);
      const [state2, list] = await Promise.all([
        saved.some((it) => it.stRef) ? st.state() : null,
        saved.some((it) => it.proxyRef) ? proxy.list() : []
      ]);
      const extensions = saved.some((it) => it.extRefs.length) ? scanExtensionSettings(ctx4.extensionSettings) : [];
      const sources = selectSources({ state: state2, presets: { list }, extensions }, (ref) => selectedRefs.has(ref));
      const { items } = await collectCandidates(sources);
      if (!captureEnabled()) return 0;
      const removed = new Set(store.settings.removedRefs);
      const eligible = items.filter((it) => {
        const original = selectedRefs.get(it.ref);
        return original && !it.removed && !it.sourceRefs.some((ref) => removed.has(ref)) && (!it.stRef || it.keyHint === original.keyHint && urlIdentity(it.url) === urlIdentity(original.url));
      });
      if (eligible.length) added = importItems(eligible).added;
    }
    if (!captureEnabled()) return added;
    for (const group of groups) {
      if (!group.some((it) => it.ref) && group[0].saveField?.()) added++;
    }
    return added;
  }
  var refKey = (r) => `${r.key}:${r.id}`;
  var niceLabel = (l) => l && !DATE_LABEL.test(l) ? l : "";
  function requireLiveProfile(p, sourceRef) {
    if (store.get(p.id) === p) return;
    if (sourceRef && !store.settings.removedRefs.includes(sourceRef)) {
      store.settings.removedRefs.push(sourceRef);
      store.save();
    }
    throw new Error("此配置已移除，已停止同步");
  }
  function isActiveInST(p) {
    if (p.proxyRef && !p.proxyMissing && activeProxy && p.proxyRef.name === activeProxy && st.proxyInUse()) return true;
    return !!p.stRef && !p.stMissing && activeRefs.has(refKey(p.stRef)) && st.usesSecretSlot(p.stRef.key);
  }
  var lastPublishedActiveKey = "";
  function publishActiveProfile() {
    const active = store.profiles.find((p) => isActiveInST(p)) || null;
    const snap = active ? {
      id: active.id,
      name: active.name,
      url: active.url,
      model: active.model,
      toolCalling: active.toolCalling !== false
    } : null;
    const key = snap ? JSON.stringify(snap) : "";
    window.__STAPI_ACTIVE_PROFILE__ = snap;
    if (key !== lastPublishedActiveKey) {
      lastPublishedActiveKey = key;
      window.dispatchEvent(new CustomEvent("stapi:active-changed", { detail: snap }));
    }
    return snap;
  }
  async function linkNewProxy(p) {
    if (!p.url) return "";
    const r = await proxy.create({ name: p.name, url: p.url, password: p.key });
    if (!r) return "";
    requireLiveProfile(p, "proxy:" + proxyHash(r.url, r.password));
    p.proxyRef = { name: r.name, hash: proxyHash(r.url, r.password) };
    p.proxyMissing = false;
    store.settings.seenRefs.push(`proxy:${p.proxyRef.hash}`);
    return r.name;
  }
  async function resolveKey(profile) {
    const saved = store.get(profile.id);
    const p = saved || profile;
    if (p.key) return p.key;
    if (!p.stRef || p.stMissing) return "";
    const identity = () => JSON.stringify([p.url, p.key, p.stRef, p.stMissing]);
    const before = identity();
    const value = await st.find(p.stRef.key, p.stRef.id);
    if (saved && store.get(p.id) !== saved || identity() !== before) {
      throw new Error("读取密钥期间配置已变化，请重新选择配置");
    }
    if (value && !value.includes("*")) {
      if (store.get(p.id)) store.upsert({ id: p.id, key: value, syncedHash: hashKey(value) });
      return value;
    }
    return "";
  }
  function importIndex() {
    const byKey = /* @__PURE__ */ new Map(), byRef = /* @__PURE__ */ new Map(), position = /* @__PURE__ */ new Map();
    const add = (map, key, p) => {
      const bucket = map.get(key);
      if (!bucket) {
        map.set(key, [p]);
        return;
      }
      const outOfOrder = position.get(bucket[bucket.length - 1]) > position.get(p);
      bucket.push(p);
      if (outOfOrder) bucket.sort((a, b) => position.get(a) - position.get(b));
    };
    const index = (p, keyChanged = true, refChanged = true) => {
      if (!position.has(p)) position.set(p, position.size);
      if (keyChanged && p.key) add(byKey, p.key, p);
      if (refChanged && p.stRef) add(byRef, refKey(p.stRef), p);
    };
    for (const p of store.profiles) index(p);
    return {
      index,
      linked: (ref) => byRef.get(ref)?.find((p) => p.stRef && refKey(p.stRef) === ref),
      pair: (key, url) => findProfileByPair(byKey.get(key?.trim()) || [], key, url)
    };
  }
  function mergeExtRefs(current2, incoming) {
    const map = new Map(current2.map((r) => [extRefId(r), r]));
    for (const r of incoming) map.set(extRefId(r), { ...r, alias: map.get(extRefId(r))?.alias || r.alias || "" });
    return [...map.values()];
  }
  function claimExtRefs(owner, refs) {
    if (!refs?.length) return;
    const ids = new Set(refs.map(extRefId));
    for (const o of store.profiles) {
      if (o.id === owner.id) continue;
      const kept = o.extRefs.filter((r) => !ids.has(extRefId(r)));
      if (kept.length !== o.extRefs.length) o.extRefs = kept;
    }
  }
  function linkExtensionsFor(profileId, candidates) {
    const p = store.get(profileId);
    if (!p?.key) return 0;
    const known = new Set(p.extRefs.map(extRefId));
    const fresh = [];
    for (const s of candidates ?? scanExtensionSettings(ctx4.extensionSettings)) {
      if (s.key !== p.key || s.url && p.url && !sameUrl(s.url, p.url)) continue;
      for (const r of s.refs) if (!known.has(extRefId(r))) fresh.push(r);
    }
    if (!fresh.length) return 0;
    claimExtRefs(p, fresh);
    p.extRefs = mergeExtRefs(p.extRefs, fresh);
    store.save();
    return fresh.length;
  }
  function connectionProfileNames() {
    const map = /* @__PURE__ */ new Map();
    for (const cp of ctx4.extensionSettings?.connectionManager?.profiles || []) {
      const id = cp?.["secret-id"];
      if (id && cp.name && !map.has(id)) map.set(id, { name: String(cp.name), url: String(cp["api-url"] || "") });
    }
    return map;
  }
  async function collectCandidates({ state: state2, extensions, presets } = {}) {
    const canView = state2 !== null && await st.canView();
    const items = [];
    const cm = connectionProfileNames();
    const groups = /* @__PURE__ */ new Map();
    for (const c of state2 === null ? [] : await st.candidates(state2)) {
      const raw = canView && !c.value.includes("*") ? c.value : "";
      const url = urlIdentity(cm.get(c.id)?.url || c.url);
      const id = JSON.stringify([c.key, url, raw ? "exact" : "mask", raw || c.value]);
      if (!groups.has(id)) groups.set(id, []);
      groups.get(id).push(c);
    }
    const lookup = importIndex();
    const pick2 = (list) => list.find((c) => lookup.linked(refKey(c))) || list.find((c) => c.active) || list.find((c) => niceLabel(c.label)) || list[0];
    const addSecret = (c, list, choiceGroup = null) => {
      const raw = canView && !c.value.includes("*") ? c.value : "";
      const named = cm.get(c.id);
      const realName = niceLabel(c.label) || named?.name || "";
      const item = {
        ref: `${c.key}:${c.id}`,
        source: ST_SOURCE,
        provider: c.name,
        name: realName || c.name,
        realName,
        label: c.label,
        url: named?.url || c.url || "",
        key: raw,
        keyHint: c.value,
        stRef: { key: c.key, id: c.id },
        proxyRef: null,
        extRefs: [],
        active: list.some((x) => x.active),
        copies: list.length,
        sourceRefs: list.map(refKey),
        choiceGroup
      };
      item.existing = lookup.linked(item.ref) || raw && lookup.pair(raw, item.url) || null;
      items.push(item);
    };
    for (const list of groups.values()) {
      const c = pick2(list);
      if (list.length > 1 && !(canView && c.value && !c.value.includes("*"))) {
        const choiceGroup = items.length;
        for (const member of list) addSecret(member, [member], choiceGroup);
      } else {
        addSecret(c, list);
      }
    }
    try {
      const selected2 = presets ? presets.selected : await proxy.selectedName();
      for (const pr of presets ? presets.list || [] : await proxy.list()) {
        const hash = proxyHash(pr.url, pr.password);
        items.push({
          ref: `proxy:${hash}`,
          source: PROXY_SOURCE,
          provider: "代理预设",
          name: pr.name,
          realName: pr.name,
          url: pr.url,
          key: pr.password,
          keyHint: "",
          stRef: null,
          proxyRef: { name: pr.name, hash },
          extRefs: [],
          active: pr.name === selected2,
          existing: store.profiles.find((p) => p.proxyRef?.name === pr.name) || store.profiles.find((p) => p.proxyRef?.hash === hash) || lookup.pair(pr.password, pr.url)
        });
      }
    } catch (err) {
      console.warn("[API Vault] proxy preset scan failed", err);
    }
    try {
      for (const s of extensions ?? scanExtensionSettings(ctx4.extensionSettings)) {
        items.push({
          ref: extImportRef(s.source, s.key, s.url),
          source: s.source,
          provider: s.source,
          name: s.name,
          realName: s.label,
          url: s.url,
          key: s.key,
          keyHint: "",
          stRef: null,
          proxyRef: null,
          extRefs: s.refs,
          existing: lookup.pair(s.key, s.url)
        });
      }
    } catch (err) {
      console.warn("[API Vault] extension settings scan failed", err);
    }
    const removed = new Set(store.settings.removedRefs);
    const seen = new Set(store.settings.seenRefs);
    for (const it of items) {
      it.sourceRefs ?? (it.sourceRefs = [it.ref]);
      it.removed = !it.existing && it.sourceRefs.some((r) => removed.has(r) || seen.has(r));
    }
    return { canView, items };
  }
  function importItems(items) {
    return store.batch(() => applyImport(items));
  }
  function applyImport(items) {
    const lookup = importIndex();
    const seen = new Set(store.settings.seenRefs);
    const removed = new Set(store.settings.removedRefs);
    let added = 0;
    let linked = 0;
    for (const it of items) {
      const sourceRefs = it.sourceRefs || [it.ref];
      for (const r of sourceRefs) {
        seen.add(r);
        removed.delete(r);
      }
      const p = it.stRef && lookup.linked(refKey(it.stRef)) || it.proxyRef && store.profiles.find((p2) => p2.proxyRef?.name === it.proxyRef.name || p2.proxyRef?.hash === it.proxyRef.hash) || lookup.pair(it.key, it.url);
      if (p) {
        const patch = { id: p.id };
        const knownRefs = new Set(p.importRefs);
        if (sourceRefs.some((r) => !knownRefs.has(r))) patch.importRefs = [.../* @__PURE__ */ new Set([...knownRefs, ...sourceRefs])];
        if (it.stRef && (!p.stRef || p.stMissing)) {
          patch.stRef = it.stRef;
          patch.stLabel = it.label || "";
          patch.stMissing = false;
          if (p.key) patch.syncedHash = hashKey(p.key);
        }
        if (it.proxyRef && (!p.proxyRef || p.proxyMissing)) {
          patch.proxyRef = it.proxyRef;
          patch.proxyMissing = false;
        }
        const refs = mergeExtRefs(p.extRefs, it.extRefs || []);
        if (JSON.stringify(refs) !== JSON.stringify(p.extRefs)) patch.extRefs = refs;
        if (!p.key && it.key) patch.key = it.key;
        if (!p.keyHint && it.keyHint) patch.keyHint = it.keyHint;
        if (!p.url && it.url) patch.url = it.url;
        if (p.nameAuto && it.realName && it.realName !== p.name) {
          patch.name = it.realName;
          patch.nameAuto = false;
        }
        claimExtRefs(p, it.extRefs);
        if (Object.keys(patch).length > 1) {
          store.upsert(patch);
          lookup.index(p, !!patch.key, !!patch.stRef);
          linked++;
        }
        continue;
      }
      const created = store.upsert({
        name: it.name,
        nameAuto: !it.realName,
        url: it.url,
        key: it.key,
        keyHint: it.keyHint,
        stRef: it.stRef,
        importRefs: sourceRefs,
        stLabel: it.label || "",
        proxyRef: it.proxyRef,
        // Empty = "用于酒馆" goes through a proxy preset. Masked-only secrets fall back to their slot in syncToST.
        syncTarget: "",
        syncedHash: it.key && it.stRef ? hashKey(it.key) : "",
        extRefs: it.extRefs || [],
        // Only "酒馆" / "反向代理" make useful tags; a plugin's settings id ("st-chatu8") does not.
        tags: [ST_SOURCE, PROXY_SOURCE].includes(it.source) ? [it.source] : []
      });
      claimExtRefs(created, it.extRefs);
      lookup.index(created);
      added++;
    }
    store.settings.seenRefs = [...seen];
    store.settings.removedRefs = [...removed];
    store.save();
    return { added, linked };
  }
  async function autoImport({ silent = false, sources } = {}) {
    if (Date.now() < busyUntil) {
      scheduleSync({ secrets: sources?.state !== null, discover: true });
      return;
    }
    const { items } = await collectCandidates(sources);
    if (!store.options.autoImport) return;
    const seen = new Set(store.settings.seenRefs);
    const removed = new Set(store.settings.removedRefs);
    const owners = /* @__PURE__ */ new Map();
    for (const p of store.profiles) for (const r of p.extRefs) owners.set(extRefId(r), p);
    const fresh = [];
    for (const it of items) {
      if (it.choiceGroup != null || it.removed || it.sourceRefs.some((r) => removed.has(r))) continue;
      const unlinked = it.extRefs.filter((r) => {
        const owner = owners.get(extRefId(r));
        return !owner || owner.key !== it.key || owner.url && it.url && !sameUrl(owner.url, it.url);
      });
      if (it.sourceRefs.some((r) => !seen.has(r)) || it.existing && unlinked.length) {
        fresh.push({ ...it, extRefs: unlinked });
      }
    }
    if (!fresh.length) return;
    const { added } = importItems(fresh);
    if (added && !silent) {
      toastr.info(`已从酒馆读取 ${added} 个 API 配置`, "STAPI", { timeOut: 2500 });
    }
  }
  function scheduleSync({ secrets = false, discover = false, delay = 800 } = {}) {
    pendingSync = { secrets: secrets || !!pendingSync?.secrets, discover: discover || !!pendingSync?.discover };
    clearTimeout(syncTimer);
    if (!syncRunning) syncTimer = setTimeout(runScheduledSync, delay);
  }
  async function runScheduledSync() {
    const job = pendingSync;
    pendingSync = null;
    syncRunning = true;
    try {
      const needsSecrets = job.secrets || retrySecretRead;
      const state2 = needsSecrets ? await st.state().catch(() => null) : null;
      retrySecretRead = needsSecrets && state2 === null;
      const presets = { list: await proxy.list().catch(() => null), selected: await proxy.selectedName().catch(() => "") };
      const sources = { state: state2, presets, extensions: scanExtensionSettings(ctx4.extensionSettings) };
      if (job.discover && store.options.autoImport) {
        if (Date.now() < busyUntil) scheduleSync(job);
        else await autoImport({ sources });
      }
      await reconcile(sources);
      await discoverForCapture(sources);
    } catch (err) {
      console.warn("[API Vault] background sync failed", err);
    } finally {
      syncRunning = false;
      if (pendingSync) syncTimer = setTimeout(runScheduledSync, Math.max(800, busyUntil - Date.now()));
    }
  }
  async function reconcileProxies(snapshot) {
    const presets = snapshot ? snapshot.list : await proxy.list().catch(() => null);
    if (!presets) return false;
    activeProxy = snapshot ? snapshot.selected : await proxy.selectedName().catch(() => "");
    let changed = false;
    const byName2 = new Map(presets.map((x) => [x.name, x]));
    const taken = (n) => store.profiles.some((o) => o.proxyRef?.name === n);
    for (const p of store.profiles) {
      if (!p.proxyRef) continue;
      let pr = byName2.get(p.proxyRef.name);
      if (!pr) {
        pr = presets.find((x) => proxyHash(x.url, x.password) === p.proxyRef.hash && !taken(x.name));
        if (pr) {
          if (p.nameAuto || p.name === p.proxyRef.name) {
            p.name = pr.name;
            p.nameAuto = false;
          }
          p.proxyRef = { ...p.proxyRef, name: pr.name };
          changed = true;
        }
      }
      if (!pr) {
        if (!p.proxyMissing) {
          p.proxyMissing = true;
          changed = true;
        }
        continue;
      }
      if (p.proxyMissing) {
        p.proxyMissing = false;
        changed = true;
      }
      const hash = proxyHash(pr.url, pr.password);
      if (hash !== p.proxyRef.hash) {
        if (p.url !== pr.url || p.key !== pr.password) {
          p.health = null;
          p.models = [];
          p.modelsAt = 0;
        }
        p.url = pr.url;
        p.key = pr.password;
        p.proxyRef = { name: pr.name, hash };
        changed = true;
      }
    }
    return changed;
  }
  function extensionRefMatches(p, r) {
    const value = readAt(ctx4.extensionSettings, r.segs, r.keyProp);
    if (typeof value !== "string" || hashKey(value.trim()) !== r.hash && value.trim() !== p.key) return false;
    if (!r.urlProp) return true;
    const url = readAt(ctx4.extensionSettings, r.segs, r.urlProp);
    return typeof url === "string" && urlIdentity(url) === urlIdentity(r.urlSeen ?? p.url);
  }
  async function reconcile({ state: snapshot, presets, extensions } = {}) {
    let changed = false;
    let activeChanged = false;
    const previousProxy = activeProxy;
    const state2 = snapshot === void 0 ? await st.state().catch(() => null) : snapshot;
    if (state2) {
      const current2 = /* @__PURE__ */ new Set();
      const byRef = /* @__PURE__ */ new Map();
      for (const [key, list] of Object.entries(state2)) {
        if (!Array.isArray(list)) continue;
        for (const s of list) {
          byRef.set(`${key}:${s.id}`, s);
          if (s.active) current2.add(`${key}:${s.id}`);
        }
      }
      activeChanged = current2.size !== activeRefs.size || [...current2].some((id) => !activeRefs.has(id));
      if (activeChanged) {
        activeRefs.clear();
        for (const id of current2) activeRefs.add(id);
      }
      for (const p of store.profiles) {
        if (!p.stRef) continue;
        const s = byRef.get(refKey(p.stRef));
        if (!s) {
          if (!p.stMissing) {
            p.stMissing = true;
            p.health = null;
            p.models = [];
            p.modelsAt = 0;
            changed = true;
          }
          continue;
        }
        if (p.stMissing) {
          p.stMissing = false;
          p.health = null;
          p.models = [];
          p.modelsAt = 0;
          changed = true;
        }
        if ((s.label || "") !== p.stLabel) {
          if (niceLabel(s.label) && (p.stLabel || p.nameAuto)) {
            p.name = s.label;
            p.nameAuto = false;
          }
          p.stLabel = s.label || "";
          changed = true;
        }
        if (s.value && s.value !== p.keyHint) {
          p.keyHint = s.value;
          changed = true;
        }
      }
    }
    if (await reconcileProxies(presets)) changed = true;
    const usingProxy = !!(activeProxy || activeRefs.size) && !!st.proxyInUse();
    activeChanged || (activeChanged = activeProxy !== previousProxy || usingProxy !== proxyInUse);
    proxyInUse = usingProxy;
    for (const p of store.profiles) {
      if (!p.extRefs.length) continue;
      const kept = p.extRefs.filter((r) => {
        if (!extensionRefMatches(p, r)) return false;
        if (r.urlProp && r.urlSeen === void 0) {
          r.urlSeen = readAt(ctx4.extensionSettings, r.segs, r.urlProp);
          changed = true;
        }
        return true;
      });
      for (const r of kept) {
        if (!r.nameProp) continue;
        const n = readAt(ctx4.extensionSettings, r.segs, r.nameProp);
        if (typeof n !== "string" || n.trim() === r.nameSeen) continue;
        if (n.trim() && (p.nameAuto || p.name === r.nameSeen)) {
          p.name = n.trim();
          p.nameAuto = false;
        }
        r.nameSeen = n.trim();
        changed = true;
      }
      if (kept.length !== p.extRefs.length) {
        p.extRefs = kept;
        changed = true;
      }
    }
    const claimed = /* @__PURE__ */ new Set();
    for (const p of store.profiles) for (const r of p.extRefs) claimed.add(extRefId(r));
    const byKey = /* @__PURE__ */ new Map();
    for (const s of extensions ?? scanExtensionSettings(ctx4.extensionSettings)) {
      if (!byKey.has(s.key)) byKey.set(s.key, []);
      byKey.get(s.key).push(s);
    }
    for (let i = store.profiles.length - 1; i >= 0; i--) {
      const p = store.profiles[i];
      const fresh = [];
      for (const s of byKey.get(p.key) || []) {
        if (s.url && p.url && !sameUrl(s.url, p.url)) continue;
        for (const r of s.refs) {
          const id = extRefId(r);
          if (claimed.has(id)) continue;
          claimed.add(id);
          fresh.push(r);
        }
      }
      if (fresh.length) {
        p.extRefs = mergeExtRefs(p.extRefs, fresh);
        changed = true;
      }
    }
    if (changed) store.save();
    else if (activeChanged) store.notify();
  }
  function pushToExtensions(p) {
    if (!p.key || !p.extRefs.length) return 0;
    const hash = hashKey(p.key);
    const set = (r, prop, value) => {
      const cur = readAt(ctx4.extensionSettings, r.segs, prop);
      return typeof cur === "string" && cur.trim() !== value && writeAt(ctx4.extensionSettings, r.segs, prop, value);
    };
    let n = 0;
    p.extRefs = p.extRefs.filter((r) => extensionRefMatches(p, r));
    for (const r of p.extRefs) {
      if (typeof readAt(ctx4.extensionSettings, r.segs, r.keyProp) !== "string") continue;
      let touched = set(r, r.keyProp, p.key);
      if (r.urlProp && p.url && set(r, r.urlProp, p.url)) touched = true;
      if (r.nameProp && !p.nameAuto && set(r, r.nameProp, p.name)) {
        r.nameSeen = p.name;
        touched = true;
      }
      r.hash = hash;
      if (r.urlProp) r.urlSeen = readAt(ctx4.extensionSettings, r.segs, r.urlProp);
      if (touched) n++;
    }
    if (n) ctx4.saveSettingsDebounced();
    return n;
  }
  async function pushToProxy(p) {
    if (!p.proxyRef || p.proxyMissing) return false;
    const current2 = (await proxy.list()).find((pr) => pr.name === p.proxyRef.name);
    if (!current2) throw new Error("关联的代理预设已不存在，请刷新酒馆页面后再应用");
    if (proxyHash(current2.url, current2.password) !== p.proxyRef.hash) {
      throw new Error("酒馆里的代理地址或密钥已经变化，请刷新酒馆页面并确认最新配置后再应用");
    }
    const hash = proxyHash(p.url, p.key);
    if (hash === p.proxyRef.hash && p.name === p.proxyRef.name) return false;
    const r = await proxy.update(p.proxyRef.name, { name: p.name, url: p.url, password: p.key });
    if (!r) throw new Error("无法更新关联的代理预设，配置尚未应用");
    p.proxyRef = { name: r.name, hash: proxyHash(r.url, r.password) };
    return true;
  }
  async function pushKeyToST(p) {
    const { key: slot, id: oldId } = p.stRef;
    const wasActive = activeRefs.has(refKey(p.stRef));
    busyUntil = Date.now() + 3e3;
    const same = await st.findSame(slot, p.key);
    requireLiveProfile(p);
    if (same && same.id !== oldId) {
      if (wasActive && !same.active) await st.rotate(slot, same.id);
      p.stRef = { key: slot, id: same.id };
      p.stLabel = same.label || "";
      p.syncedHash = hashKey(p.key);
      return;
    }
    const newId = await st.write(slot, p.key, p.name);
    if (!newId) throw new Error("酒馆没有接受新的密钥");
    requireLiveProfile(p, slot + ":" + newId);
    store.settings.seenRefs.push(`${slot}:${newId}`);
    const prevActive = !wasActive && [...activeRefs].find((r) => r.startsWith(`${slot}:`));
    await st.remove(slot, oldId);
    if (prevActive) await st.rotate(slot, prevActive.slice(slot.length + 1));
    p.stRef = { key: slot, id: newId };
    p.stLabel = p.name;
    p.syncedHash = hashKey(p.key);
  }
  async function pushProfile(profile, { isNew = false } = {}) {
    if (!store.get(profile.id) || !store.options.autoSync) return [];
    await reconcile().catch((err) => console.warn("[API Vault] reconcile failed", err));
    const p = store.get(profile.id);
    if (!p) return [];
    const done = [];
    if (isNew && p.url && !p.proxyRef && !p.syncTarget) {
      busyUntil = Date.now() + 3e3;
      const name = await linkNewProxy(p);
      if (name) done.push(`酒馆的代理预设「${name}」`);
    }
    if (p.stRef && !p.stMissing) {
      const keyChanged = p.key && p.syncedHash !== hashKey(p.key) && p.stRef.key === (p.syncTarget || p.stRef.key);
      if (keyChanged) {
        await pushKeyToST(p);
        done.push(`酒馆「${st.providerName(p.stRef.key)}」的密钥`);
      } else if (p.name !== p.stLabel) {
        await st.rename(p.stRef.key, p.stRef.id, p.name);
        p.stLabel = p.name;
        done.push("酒馆里的名称");
      }
      if (p.stRef.key === "api_key_custom" && p.url && isActiveInST(p)) st.setCustomUrl(p.url);
    }
    busyUntil = Date.now() + 3e3;
    if (await pushToProxy(p)) done.push(`酒馆的代理预设「${p.proxyRef.name}」`);
    const n = pushToExtensions(p);
    if (n) done.push(`${n} 个扩展的设置`);
    if (p.model && isActiveInST(p) && st.currentModel() !== p.model && st.applyModel(p.model)) {
      done.push("酒馆当前的模型");
    }
    if (isActiveInST(p) && st.applyAdditionalParams(p)) {
      done.push("酒馆的附加参数");
    }
    store.save();
    await reconcile();
    return done;
  }
  async function syncToST(profile, target2, { remember = true } = {}) {
    const p = store.get(profile.id) || profile;
    requireLiveProfile(p);
    const maskedOnly = !p.key && p.stRef && !p.stMissing ? p.stRef.key : "";
    const followCustom = !target2 && !p.syncTarget && p.key && p.url ? st.keepsOwnUrl() : "";
    const slotTarget = target2 || (p.syncTarget && p.syncTarget !== "none" ? p.syncTarget : "") || maskedOnly || followCustom;
    if (!slotTarget) {
      if (!p.url) throw new Error("这个配置没有填地址，没法设成反向代理");
      busyUntil = Date.now() + 3e3;
      if (!p.proxyRef || p.proxyMissing) {
        const live2 = store.get(p.id);
        if (!await linkNewProxy(live2 || p)) throw new Error("没能在酒馆里创建代理预设，先打开一次 API 连接面板");
        store.save();
      }
      if (await pushToProxy(p)) store.save();
      st.ensureProxySource();
      if (!await proxy.select(p.proxyRef.name)) throw new Error("酒馆的代理预设下拉框还没加载，先打开一次 API 连接面板");
      if (p.model) st.applyModel(p.model);
      st.applyAdditionalParams(p);
      store.touch(p.id);
      await reconcile();
      return `代理预设「${p.proxyRef.name}」`;
    }
    const slot = slotTarget;
    busyUntil = Date.now() + 3e3;
    const key = await resolveKey(p);
    const linked = p.stRef?.key === slot && !p.stMissing;
    const syncTarget = remember && !followCustom ? slot : p.syncTarget;
    const unchanged = linked && (!key || p.syncedHash === hashKey(key));
    const same = !unchanged && key ? await st.findSame(slot, key) : null;
    requireLiveProfile(p);
    if (unchanged) {
      await st.rotate(p.stRef.key, p.stRef.id);
    } else if (same) {
      if (!same.active) await st.rotate(slot, same.id);
      requireLiveProfile(p, slot + ":" + same.id);
      store.upsert({ id: p.id, syncTarget, stLabel: same.label || "", stMissing: false });
      store.markSynced(p.id, { key: slot, id: same.id });
      if (!store.settings.seenRefs.includes(`${slot}:${same.id}`)) store.settings.seenRefs.push(`${slot}:${same.id}`);
    } else if (key) {
      const id = await st.write(slot, key, p.name);
      if (!id) throw new Error("酒馆没有接受这个密钥");
      requireLiveProfile(p, slot + ":" + id);
      if (linked) await st.remove(slot, p.stRef.id).catch(() => {
      });
      requireLiveProfile(p, slot + ":" + id);
      store.upsert({ id: p.id, syncTarget, stLabel: p.name, stMissing: false });
      store.markSynced(p.id, { key: slot, id });
      store.settings.seenRefs.push(`${slot}:${id}`);
    } else {
      throw new Error("只有掩码，没有密钥原文，无法写入酒馆");
    }
    if (slot === "api_key_custom" && p.url) st.setCustomUrl(p.url);
    const switched = remember ? st.useSlot(slot) : "";
    if (p.model) st.applyModel(p.model);
    st.applyAdditionalParams(p);
    store.touch(p.id);
    await reconcile();
    return switched ? `${st.providerName(slot)}（已自动${switched}）` : st.providerName(slot);
  }

  // src/probe.js
  var STATUS = "/api/backends/chat-completions/status";
  var TIMEOUT = 2e4;
  var ctx5 = null;
  var latestProbe = /* @__PURE__ */ new Map();
  function initProbe(context) {
    ctx5 = context;
  }
  var ProbeError = class extends Error {
    constructor(message, status = 0) {
      super(message);
      this.status = status;
    }
  };
  var isGoogle = (url) => /generativelanguage\.googleapis\.com$/i.test(hostOf(url));
  var isAnthropic = (url) => /(^|\.)anthropic\.com$/i.test(hostOf(url));
  var googleRoot = (url) => url.replace(/\/v1(beta|alpha)?$/i, "");
  var sourceOf = (slot) => slot.replace(/^api_key_/, "");
  function friendly(err) {
    if (err instanceof ProbeError) return err;
    if (err?.name === "TimeoutError" || err?.name === "AbortError") return new ProbeError("连接超时");
    return new ProbeError(err?.message || String(err));
  }
  function timeoutSignal(ms) {
    if (typeof AbortSignal.timeout === "function") return AbortSignal.timeout(ms);
    const c = new AbortController();
    setTimeout(() => c.abort(), ms);
    return c.signal;
  }
  async function postST(path, body) {
    const res = await fetch(path, {
      method: "POST",
      headers: ctx5.getRequestHeaders(),
      body: JSON.stringify(body),
      signal: timeoutSignal(TIMEOUT)
    });
    const data = await res.json().catch(() => null);
    return { res, data };
  }
  async function modelsViaST(body) {
    const { res, data } = await postST(STATUS, body);
    if (!res.ok) throw new ProbeError(httpMessage(res.status), res.status);
    return checkedModels(data);
  }
  function checkedModels(data) {
    const status = Number(data?.code ?? data?.status);
    if (!data || data.error || data.success === false || status >= 400 && status < 600) {
      throw new ProbeError("接口返回错误，未能取得模型列表", status >= 400 && status < 600 ? status : 0);
    }
    const models = parseModelList(data);
    if (!models.length) throw new ProbeError("没有返回可用的模型列表，暂时无法确认连接有效");
    return models;
  }
  async function modelsDirect(url, headers) {
    const res = await fetch(url, { headers, signal: timeoutSignal(TIMEOUT) });
    if (!res.ok) throw new ProbeError(httpMessage(res.status), res.status);
    const data = await res.json().catch(() => {
      throw new ProbeError("返回的不是 JSON，地址可能不对");
    });
    return checkedModels(data);
  }
  async function listAt(base, key) {
    if (isAnthropic(base)) {
      return modelsDirect(`${base}/models`, {
        "x-api-key": key,
        "anthropic-version": "2023-06-01",
        "anthropic-dangerous-direct-browser-access": "true"
      });
    }
    const google = isGoogle(base);
    const body = google ? { chat_completion_source: "makersuite", reverse_proxy: googleRoot(base), proxy_password: key } : { chat_completion_source: "openai", reverse_proxy: base, proxy_password: key };
    try {
      return await modelsViaST(body);
    } catch (stErr) {
      const url = google ? `${googleRoot(base)}/v1beta/models?key=${encodeURIComponent(key)}` : `${base}/models`;
      const headers = !google && key ? { Authorization: `Bearer ${key}` } : {};
      try {
        return await modelsDirect(url, headers);
      } catch (err) {
        throw err instanceof ProbeError && err.status ? err : friendly(stErr);
      }
    }
  }
  function stSecretBody(p) {
    const body = { chat_completion_source: sourceOf(p.stRef.key), secret_id: p.stRef.id };
    if (p.stRef.key === "api_key_custom") body.custom_url = p.url || st.providerUrl("api_key_custom");
    return body;
  }
  function credentials(p) {
    return JSON.stringify([p.url || "", p.key || "", p.stRef?.key || "", p.stRef?.id ?? null, !!p.stMissing]);
  }
  function save(p, token, patch) {
    const current2 = p.id && store.get(p.id);
    if (current2 && latestProbe.get(p.id) === token && credentials(current2) === credentials(p)) {
      store.upsert({ id: p.id, ...patch });
      return true;
    }
    return false;
  }
  async function probe(profile) {
    const p = { ...profile, stRef: profile.stRef ? { ...profile.stRef } : null };
    const token = {};
    if (p.id) latestProbe.set(p.id, token);
    const t0 = performance.now();
    try {
      const key = p.key || await resolveKey(p);
      if (key) p.key = key;
      let models;
      let base = normalizeUrl(p.url);
      let via = "";
      if (!key && p.stRef && !p.stMissing) {
        models = await modelsViaST(stSecretBody(p));
        via = "酒馆保存的密钥";
      } else {
        const bases = baseCandidates(p.url);
        if (!bases.length) throw new ProbeError("没有填写地址");
        let lastErr = null;
        for (const b of bases) {
          try {
            models = await listAt(b, key);
            base = b;
            lastErr = null;
            break;
          } catch (err) {
            lastErr = friendly(err);
            if (lastErr.status === 401 || lastErr.status === 403) break;
          }
        }
        if (lastErr) throw lastErr;
      }
      const ms = Math.round(performance.now() - t0);
      const saved = save(p, token, { models, modelsAt: Date.now(), health: { ok: true, ms, at: Date.now(), count: models.length, base } });
      return { ok: true, ms, base, models, via, stale: !!p.id && !saved };
    } catch (err) {
      const e = friendly(err);
      const saved = save(p, token, { health: { ok: false, ms: 0, at: Date.now(), error: e.message } });
      e.stale = !!p.id && !saved;
      throw e;
    } finally {
      if (p.id && latestProbe.get(p.id) === token) latestProbe.delete(p.id);
    }
  }

  // src/backup.js
  var FORMAT = "st-api-vault";
  var MAX_BACKUP_BYTES = 32 * 1024 * 1024;
  var textFields = ["name", "url", "key", "model", "note", "syncTarget"];
  var optionalTextFields = ["includeBody", "excludeBody", "includeHeaders"];
  var listFields = ["tags", "favModels"];
  function portable(p) {
    return {
      name: p.name,
      url: p.url,
      key: p.key,
      model: p.model,
      note: p.note,
      includeBody: p.includeBody || "",
      excludeBody: p.excludeBody || "",
      includeHeaders: p.includeHeaders || "",
      toolCalling: p.toolCalling !== false,
      syncTarget: p.syncTarget || (!p.key || !p.url) && p.stRef?.key || "",
      tags: [...p.tags],
      favModels: [...p.favModels]
    };
  }
  async function makeBackup(profiles, secrets) {
    const rows = profiles.map((p) => ({
      data: portable(p),
      ref: p.stRef && { ...p.stRef },
      missing: p.stMissing,
      hint: p.keyHint
    }));
    const entries = [], skipped = [];
    let canRead;
    for (const { data, ref, missing, hint } of rows) {
      if (!data.key && (ref || hint)) {
        if (ref?.id && !missing) {
          canRead ?? (canRead = await secrets.canView());
          if (canRead) {
            try {
              const value = await secrets.find(ref.key, ref.id);
              if (typeof value === "string" && !value.includes("*")) data.key = value;
            } catch {
            }
          }
        }
        if (!data.key) {
          skipped.push(data.name);
          continue;
        }
      }
      if (data.key || data.url) entries.push(data);
      else skipped.push(data.name);
    }
    return { backup: { format: FORMAT, version: 1, profiles: entries }, skipped };
  }
  function readBackup(text) {
    let data;
    try {
      data = JSON.parse(text.replace(/^\uFEFF/, ""));
    } catch {
      throw new Error("文件内容损坏或不是 JSON。");
    }
    if (data?.format !== FORMAT) throw new Error("请选择 STAPI 导出的备份文件。");
    if (data.version !== 1) throw new Error("当前管理器不支持这个备份版本。");
    if (!Array.isArray(data.profiles) || !data.profiles.length) throw new Error("备份里没有配置。");
    return data.profiles.map((row, i) => {
      if (!row || !textFields.every((k) => typeof row[k] === "string") || !optionalTextFields.every((k) => row[k] === void 0 || typeof row[k] === "string") || row.toolCalling !== void 0 && typeof row.toolCalling !== "boolean" || !listFields.every((k) => Array.isArray(row[k]) && row[k].every((v) => typeof v === "string")) || !(row.url.trim() || row.key.trim())) {
        throw new Error(`第 ${i + 1} 项配置不完整，已取消恢复。`);
      }
      return portable(createProfile({
        ...Object.fromEntries([...textFields, ...optionalTextFields, ...listFields].map((k) => [k, row[k]])),
        toolCalling: row.toolCalling !== false
      }));
    });
  }
  function restoreBackup(rows, store2) {
    const known = new Set(store2.profiles.map((p) => JSON.stringify(portable(p))));
    const additions = [];
    for (const row of rows) {
      const signature = JSON.stringify(row);
      if (known.has(signature)) continue;
      known.add(signature);
      additions.push(createProfile(row));
    }
    if (additions.length) {
      store2.settings.profiles = store2.profiles.concat(additions);
      store2.save();
    }
    return { added: additions.length, duplicates: rows.length - additions.length };
  }

  // src/preset.js
  var ctx6 = null;
  var cleanup = () => {
  };
  var presetProtection = {
    get supported() {
      return typeof ctx6?.chatCompletionSettings?.bind_preset_to_connection === "boolean";
    },
    get enabled() {
      return this.supported && !ctx6.chatCompletionSettings.bind_preset_to_connection;
    },
    setEnabled(enabled) {
      if (!this.supported || typeof enabled !== "boolean") return false;
      ctx6.chatCompletionSettings.bind_preset_to_connection = !enabled;
      const checkbox = document.getElementById("bind_preset_to_connection");
      if (checkbox) checkbox.checked = !enabled;
      store.options.presetApiProtectionInitialized = true;
      store.save();
      return true;
    }
  };
  function initPresetProtection(context) {
    cleanup();
    ctx6 = context;
    const initialize = () => {
      if (!store.options.presetApiProtectionInitialized) presetProtection.setEnabled(true);
    };
    const onNativeInput = (event) => {
      if (event.target?.id !== "bind_preset_to_connection" || !presetProtection.supported) return;
      store.options.presetApiProtectionInitialized = true;
      store.save();
    };
    const refresh = () => {
      initialize();
      store.notify();
    };
    const events = ["APP_READY", "SETTINGS_LOADED_AFTER"].map((name) => context.eventTypes?.[name]).filter(Boolean);
    for (const event of events) context.eventSource?.on?.(event, refresh);
    document.addEventListener("input", onNativeInput);
    initialize();
    cleanup = () => {
      for (const event of events) context.eventSource?.removeListener?.(event, refresh);
      document.removeEventListener("input", onNativeInput);
      ctx6 = null;
    };
    return cleanup;
  }

  // src/balance.js
  var NO_API_BALANCE_HOSTS = /* @__PURE__ */ new Set([
    "api.openai.com",
    "api.anthropic.com",
    "generativelanguage.googleapis.com",
    "api.x.ai",
    "api.groq.com",
    "api.mistral.ai",
    "api.cohere.com",
    "api.cohere.ai",
    "api.perplexity.ai"
  ]);
  function fetchJson(url, headers = {}, timeoutMs = 7e3) {
    return new Promise((resolve, reject) => {
      let done = false;
      const timer2 = host.setTimeout(() => {
        if (done) return;
        done = true;
        reject(new Error("请求超时"));
      }, timeoutMs);
      host.fetch(url, { method: "GET", headers, cache: "no-store" }).then(async (res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const text = await res.text();
        return text ? JSON.parse(text) : {};
      }).then((data) => {
        if (done) return;
        done = true;
        host.clearTimeout(timer2);
        resolve(data);
      }).catch((err) => {
        if (done) return;
        done = true;
        host.clearTimeout(timer2);
        reject(err);
      });
    });
  }
  function fmtMoney(amount, currency = "USD") {
    const n = Number(amount);
    if (!Number.isFinite(n)) return "";
    if (n >= 1e7) return "无限额";
    const cur = String(currency || "USD").toUpperCase();
    const sym = cur === "CNY" || cur === "RMB" ? "¥" : cur === "EUR" ? "€" : "$";
    const fixed = Math.abs(n) >= 100 ? n.toFixed(2) : Math.abs(n) >= 1 ? n.toFixed(2) : n.toFixed(4).replace(/0+$/, "").replace(/\.$/, "");
    return `${sym}${fixed}`;
  }
  function originOf(url) {
    try {
      const u = new URL(normalizeUrl(url));
      return u.origin;
    } catch {
      return "";
    }
  }
  function baseWithoutV1(url) {
    const clean3 = normalizeUrl(url).replace(/\/+$/, "");
    return clean3.replace(/\/v1$/i, "");
  }
  async function queryDeepSeek(key) {
    const data = await fetchJson("https://api.deepseek.com/user/balance", {
      Authorization: `Bearer ${key}`,
      Accept: "application/json"
    });
    const infos = Array.isArray(data?.balance_infos) ? data.balance_infos : [];
    if (!infos.length) throw new Error("未返回余额信息");
    const parts = infos.map((i) => fmtMoney(i.total_balance, i.currency)).filter(Boolean);
    return {
      ok: true,
      supported: true,
      text: parts.join(" / ") || "0",
      detail: infos.map((i) => `${i.currency}: 总额 ${i.total_balance} (赠送 ${i.granted_balance ?? 0}, 充值 ${i.topped_up_balance ?? 0})`).join("；")
    };
  }
  async function queryOpenRouter(key) {
    const headers = { Authorization: `Bearer ${key}`, Accept: "application/json" };
    try {
      const data = await fetchJson("https://openrouter.ai/api/v1/credits", headers);
      const d2 = data?.data || data;
      if (d2 && Number.isFinite(Number(d2.total_credits))) {
        const rem = Number(d2.total_credits) - Number(d2.total_usage || 0);
        return {
          ok: true,
          supported: true,
          text: fmtMoney(rem, "USD"),
          detail: `总额 ${fmtMoney(d2.total_credits, "USD")} · 已用 ${fmtMoney(d2.total_usage || 0, "USD")}`
        };
      }
    } catch {
    }
    const auth = await fetchJson("https://openrouter.ai/api/v1/auth/key", headers);
    const d = auth?.data || auth;
    if (d && d.limit_remaining != null) {
      return {
        ok: true,
        supported: true,
        text: fmtMoney(d.limit_remaining, "USD"),
        detail: `已用 ${fmtMoney(d.usage || 0, "USD")}`
      };
    }
    throw new Error("未返回余额");
  }
  async function querySiliconFlow(key, hostName2) {
    const base = hostName2.includes(".com") ? "https://api.siliconflow.com" : "https://api.siliconflow.cn";
    const data = await fetchJson(`${base}/v1/user/info`, {
      Authorization: `Bearer ${key}`,
      Accept: "application/json"
    });
    const d = data?.data || data;
    if (d && d.totalBalance != null) {
      return {
        ok: true,
        supported: true,
        text: fmtMoney(d.totalBalance, "CNY"),
        detail: `赠金 ${fmtMoney(d.balance ?? 0, "CNY")} · 充值 ${fmtMoney(d.chargeBalance ?? 0, "CNY")}`
      };
    }
    throw new Error("未返回余额");
  }
  async function queryMoonshot(key, hostName2) {
    const base = hostName2.includes(".ai") ? "https://api.moonshot.ai" : "https://api.moonshot.cn";
    const data = await fetchJson(`${base}/v1/users/me/balance`, {
      Authorization: `Bearer ${key}`,
      Accept: "application/json"
    });
    const d = data?.data || data;
    if (d && d.available_balance != null) {
      return {
        ok: true,
        supported: true,
        text: fmtMoney(d.available_balance, "CNY"),
        detail: `现金 ${fmtMoney(d.cash_balance ?? 0, "CNY")} · 代金券 ${fmtMoney(d.voucher_balance ?? 0, "CNY")}`
      };
    }
    throw new Error("未返回余额");
  }
  async function queryStepFun(key) {
    const data = await fetchJson("https://api.stepfun.com/v1/account/balance", {
      Authorization: `Bearer ${key}`,
      Accept: "application/json"
    });
    const bal = data?.balance ?? data?.data?.balance ?? data?.available_balance;
    if (bal == null) throw new Error("未返回余额");
    return { ok: true, supported: true, text: fmtMoney(bal, "CNY"), detail: `阶跃星辰余额 ${fmtMoney(bal, "CNY")}` };
  }
  async function queryNovita(key) {
    const data = await fetchJson("https://api.novita.ai/v3/user", {
      Authorization: `Bearer ${key}`,
      Accept: "application/json"
    });
    const bal = data?.credit_balance;
    if (bal == null) throw new Error("未返回余额");
    const usd = Number(bal) / 1e4;
    return { ok: true, supported: true, text: fmtMoney(usd, "USD"), detail: `Novita 余额 ${fmtMoney(usd, "USD")}` };
  }
  async function queryRelay(url, key, newApiUser = "", systemToken = "") {
    const bases = [...new Set([baseWithoutV1(url), originOf(url)].filter(Boolean))];
    let lastErr = null;
    if (systemToken && newApiUser) {
      const selfHeaders = {
        Authorization: `Bearer ${systemToken}`,
        "New-Api-User": newApiUser,
        Accept: "application/json"
      };
      for (const base of bases) {
        try {
          const selfRes = await fetchJson(`${base}/api/user/self`, selfHeaders);
          const d = selfRes?.data || selfRes;
          if (d && Number.isFinite(Number(d.quota))) {
            const usd = Number(d.quota) / 5e5;
            const usedUsd = Number.isFinite(Number(d.used_quota)) ? Number(d.used_quota) / 5e5 : null;
            return {
              ok: true,
              supported: true,
              text: fmtMoney(usd, "USD"),
              detail: usedUsd != null ? `账号钱包余额 ${fmtMoney(usd, "USD")} · 累计已用 ${fmtMoney(usedUsd, "USD")}` : `账号钱包余额 ${fmtMoney(usd, "USD")}`
            };
          }
        } catch (err) {
          lastErr = err;
        }
      }
    }
    const headers = { Authorization: `Bearer ${key}`, Accept: "application/json" };
    if (newApiUser) headers["New-Api-User"] = newApiUser;
    for (const base of bases) {
      try {
        const sub = await fetchJson(`${base}/v1/dashboard/billing/subscription`, headers);
        const limit = Number(sub?.hard_limit_usd ?? sub?.system_hard_limit_usd);
        if (Number.isFinite(limit)) {
          if (limit >= 1e7) {
            return { ok: true, supported: true, unlimited: true, text: "令牌无限额", detail: "该令牌未设上限；如需查账号真实余额，可在钱包里填入系统访问令牌 + New-Api-User 或设置手工余额" };
          }
          const now = /* @__PURE__ */ new Date();
          const start = new Date(now.getTime() - 99 * 864e5);
          const fmtDate = (d) => d.toISOString().slice(0, 10);
          let usedUsd = 0;
          try {
            const usage = await fetchJson(
              `${base}/v1/dashboard/billing/usage?start_date=${fmtDate(start)}&end_date=${fmtDate(now)}`,
              headers
            );
            if (Number.isFinite(Number(usage?.total_usage))) {
              usedUsd = Number(usage.total_usage) / 100;
            }
          } catch {
          }
          const rem = Math.max(0, limit - usedUsd);
          return {
            ok: true,
            supported: true,
            text: fmtMoney(rem, "USD"),
            detail: `总额 ${fmtMoney(limit, "USD")} · 已用 ${fmtMoney(usedUsd, "USD")}`
          };
        }
      } catch (err) {
        lastErr = err;
      }
      try {
        const grants = await fetchJson(`${base}/v1/dashboard/billing/credit_grants`, headers);
        const avail = Number(grants?.total_available);
        if (Number.isFinite(avail)) {
          return {
            ok: true,
            supported: true,
            text: fmtMoney(avail, "USD"),
            detail: `总额 ${fmtMoney(grants?.total_granted ?? avail, "USD")} · 已用 ${fmtMoney(grants?.total_used ?? 0, "USD")}`
          };
        }
      } catch (err) {
        lastErr = err;
      }
    }
    const msg = String(lastErr?.message || "");
    const isCorsOrNet = /failed to fetch|networkerror|load failed|cors/i.test(msg);
    return {
      ok: false,
      supported: false,
      reason: isCorsOrNet ? "跨域受限，无法从浏览器直接查额" : "该站点未开放令牌查额接口"
    };
  }
  async function checkBalance(profile) {
    const key = await resolveKey(profile);
    if (!key) {
      return { ok: false, supported: false, reason: "缺少明文密钥，无法查询余额", at: Date.now() };
    }
    const url = profile.url || "";
    const h = hostOf(url).toLowerCase();
    const slot = profile.stRef?.key || profile.syncTarget || "";
    try {
      if (h === "api.deepseek.com" || !h && slot === "api_key_deepseek") {
        return { ...await queryDeepSeek(key), at: Date.now() };
      }
      if (h === "openrouter.ai" || !h && slot === "api_key_openrouter") {
        return { ...await queryOpenRouter(key), at: Date.now() };
      }
      if (h === "api.siliconflow.cn" || h === "api.siliconflow.com" || !h && slot === "api_key_siliconflow") {
        return { ...await querySiliconFlow(key, h), at: Date.now() };
      }
      if (h === "api.moonshot.cn" || h === "api.moonshot.ai" || !h && slot === "api_key_moonshot") {
        return { ...await queryMoonshot(key, h), at: Date.now() };
      }
      if (h === "api.stepfun.com") {
        return { ...await queryStepFun(key), at: Date.now() };
      }
      if (h === "api.novita.ai") {
        return { ...await queryNovita(key), at: Date.now() };
      }
      if (NO_API_BALANCE_HOSTS.has(h) || !h && ["api_key_openai", "api_key_claude", "api_key_makersuite", "api_key_xai", "api_key_groq", "api_key_mistralai"].includes(slot)) {
        return { ok: false, supported: false, reason: "官方 API 不支持通过 Key 查询余额，可点击余额胶囊设置手工余额自动扣减", at: Date.now() };
      }
      if (!url) {
        return { ok: false, supported: false, reason: "未填写 API 地址", at: Date.now() };
      }
      return { ...await queryRelay(url, key, profile.manualBalance?.newApiUser || "", profile.manualBalance?.systemToken || ""), at: Date.now() };
    } catch (err) {
      const msg = err?.message || String(err);
      const isCors = /failed to fetch|networkerror|load failed|cors/i.test(msg);
      return {
        ok: false,
        supported: false,
        reason: isCors ? "跨域受限，无法从浏览器直接查额" : msg,
        at: Date.now()
      };
    }
  }

  // src/usage.js
  var IDB_NAME = "stapi_db";
  var IDB_STORE = "kv";
  var KEY_RECORDS = "usage_records_v1";
  var MAX_RECORDS = 400;
  var USD_TO_CNY = 7.2;
  var USAGE_METRIC_DEFS = [
    { id: "cost", label: "总消耗" },
    { id: "tokens", label: "总 Token" },
    { id: "cache", label: "缓存命中" },
    { id: "speed", label: "平均速率" },
    { id: "duration", label: "平均耗时" },
    { id: "ttft", label: "首字速度" },
    { id: "reasoning", label: "思维链 Token" },
    { id: "reasoningHit", label: "思维链统计" },
    { id: "inputCost", label: "输入费用" },
    { id: "outputCost", label: "输出费用" }
  ];
  var DEFAULT_USAGE_METRICS = ["cost", "tokens", "cache", "speed"];
  var REF_PRICING = [
    // DeepSeek official standard (off-peak 00:30-08:30 Beijing time discount applied dynamically)
    [/deepseek-reasoner|deepseek-r1/i, { in: 4, cache: 1, out: 16, currency: "CNY", dsDiscount: 0.25 }],
    [/deepseek-chat|deepseek-v3|deepseek/i, { in: 2, cache: 0.5, out: 8, currency: "CNY", dsDiscount: 0.5 }],
    [/claude-.*opus/i, { in: 15, cache: 1.5, out: 75, currency: "USD" }],
    [/claude-.*sonnet/i, { in: 3, cache: 0.3, out: 15, currency: "USD" }],
    [/claude-.*haiku/i, { in: 0.8, cache: 0.08, out: 4, currency: "USD" }],
    [/gemini-2\.5-pro|gemini-.*pro/i, { in: 1.25, cache: 0.31, out: 10, currency: "USD" }],
    [/gemini-.*flash/i, { in: 0.15, cache: 0.04, out: 0.6, currency: "USD" }],
    [/gpt-4o-mini|gpt-4\.1-mini|gpt-4\.1-nano|gpt-5-mini/i, { in: 0.15, cache: 0.075, out: 0.6, currency: "USD" }],
    [/gpt-4o|gpt-4\.1|gpt-5/i, { in: 2.5, cache: 1.25, out: 10, currency: "USD" }],
    [/\bo1\b|\bo3\b|\bo4\b/i, { in: 10, cache: 2.5, out: 40, currency: "USD" }],
    [/grok-3-mini/i, { in: 0.3, cache: 0.08, out: 0.5, currency: "USD" }],
    [/grok/i, { in: 3, cache: 0.75, out: 15, currency: "USD" }],
    [/kimi|moonshot/i, { in: 4, cache: 1, out: 16, currency: "CNY" }],
    [/qwen/i, { in: 2, cache: 0.5, out: 6, currency: "CNY" }],
    [/glm/i, { in: 1, cache: 0.25, out: 4, currency: "CNY" }]
  ];
  var records = [];
  var loaded = false;
  var listeners2 = /* @__PURE__ */ new Set();
  function emit() {
    for (const fn of listeners2) {
      try {
        fn();
      } catch {
      }
    }
  }
  function openDB() {
    return new Promise((resolve, reject) => {
      try {
        const idb = host.indexedDB || window.indexedDB;
        if (!idb) return reject(new Error("IndexedDB unavailable"));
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
        const tx = db.transaction(IDB_STORE, "readonly");
        const req = tx.objectStore(IDB_STORE).get(KEY_RECORDS);
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => reject(req.error);
      });
      if (Array.isArray(saved)) records = saved.slice(-MAX_RECORDS);
    } catch {
    }
    emit();
    return records;
  }
  async function saveRecords() {
    try {
      const db = await openDB();
      await new Promise((resolve, reject) => {
        const tx = db.transaction(IDB_STORE, "readwrite");
        tx.objectStore(IDB_STORE).put(records.slice(-MAX_RECORDS), KEY_RECORDS);
        tx.oncomplete = () => resolve();
        tx.onerror = () => reject(tx.error);
      });
    } catch {
    }
  }
  function isDeepSeekOffPeak(ts = Date.now()) {
    const utcMin = (Math.floor(ts / 6e4) + 8 * 60) % 1440;
    return utcMin >= 30 && utcMin < 510;
  }
  function matchCustomModelPrice(model, rulesText, defaultCurrency) {
    if (!rulesText || !model) return null;
    const m = String(model).toLowerCase();
    const parts = String(rulesText).split(/[,;\n]+/).map((s) => s.trim()).filter(Boolean);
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
  function estimatePrice(model, profile, ts = Date.now()) {
    const mb = profile?.manualBalance;
    const baseCur = mb?.currency === "USD" ? "USD" : "CNY";
    const customModel = matchCustomModelPrice(model, mb?.modelPrices, baseCur);
    if (customModel) return customModel;
    if (mb && (mb.inputPrice != null || mb.outputPrice != null)) {
      const inp = mb.inputPrice ?? 2;
      const out = mb.outputPrice ?? inp * 3;
      return { in: inp, cache: inp * 0.25, out, currency: baseCur };
    }
    const m = String(model || "");
    const isOfficialDs = /api\.deepseek\.com/i.test(profile?.url || "");
    for (const [re, price] of REF_PRICING) {
      if (re.test(m)) {
        if (isOfficialDs && price.dsDiscount && isDeepSeekOffPeak(ts)) {
          return {
            in: price.in * price.dsDiscount,
            cache: price.cache * price.dsDiscount,
            out: price.out * price.dsDiscount,
            currency: price.currency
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
    const outputCost = outputTokens * price.out / 1e6;
    return { inputCost, outputCost, totalCost: inputCost + outputCost };
  }
  function extractUsageFromObject(obj) {
    if (!obj || typeof obj !== "object") return null;
    const u = obj.usage || obj.message?.usage || obj.usageMetadata;
    if (!u || typeof u !== "object") return null;
    const input = Number(u.prompt_tokens ?? u.input_tokens ?? u.promptTokenCount ?? 0);
    const output = Number(u.completion_tokens ?? u.output_tokens ?? u.candidatesTokenCount ?? 0);
    const cached = Number(
      u.prompt_cache_hit_tokens ?? u.prompt_tokens_details?.cached_tokens ?? u.cache_read_input_tokens ?? u.cachedContentTokenCount ?? 0
    );
    const reasoning = Number(
      u.completion_tokens_details?.reasoning_tokens ?? u.output_tokens_details?.reasoning_tokens ?? u.reasoning_tokens ?? u.thoughtsTokenCount ?? 0
    );
    if (!(input > 0 || output > 0)) return null;
    return {
      input: Math.max(0, Math.round(input)),
      cached: Math.max(0, Math.min(Math.round(cached), Math.round(input))),
      output: Math.max(0, Math.round(output)),
      reasoning: Math.max(0, Math.round(reasoning)),
      model: String(obj.model || obj.message?.model || "").trim()
    };
  }
  function detectReasoningInChunk(obj) {
    if (!obj || typeof obj !== "object") return false;
    const delta = obj.choices?.[0]?.delta;
    const msg = obj.choices?.[0]?.message;
    if (delta?.reasoning_content || delta?.reasoning || msg?.reasoning_content || msg?.reasoning) return true;
    const text = delta?.content || msg?.content || obj.delta?.thinking || "";
    if (typeof text === "string" && /<think>|<thinking>/i.test(text)) return true;
    if (obj.delta?.type === "thinking_delta" || obj.content_block?.type === "thinking") return true;
    return false;
  }
  function hasVisibleTokenInChunk(obj) {
    if (!obj || typeof obj !== "object") return false;
    const delta = obj.choices?.[0]?.delta;
    if (delta && (delta.content || delta.reasoning_content || delta.reasoning)) return true;
    if (obj.delta?.text || obj.delta?.thinking) return true;
    if (obj.choices?.[0]?.message?.content) return true;
    return false;
  }
  async function inspectResponseStream(res, startedAt) {
    let ttftMs = 0;
    let sawReasoning = false;
    let foundModel = "";
    let finalUsage = null;
    let reasoningChars = 0;
    const processJson = (obj) => {
      if (!obj || typeof obj !== "object") return;
      if (!foundModel && (obj.model || obj.message?.model)) {
        foundModel = String(obj.model || obj.message?.model).trim();
      }
      if (!ttftMs && hasVisibleTokenInChunk(obj)) {
        ttftMs = Math.max(1, Date.now() - startedAt);
      }
      if (detectReasoningInChunk(obj)) {
        sawReasoning = true;
        const rText = obj.choices?.[0]?.delta?.reasoning_content || obj.choices?.[0]?.delta?.reasoning || obj.choices?.[0]?.message?.reasoning_content || obj.delta?.thinking || "";
        if (typeof rText === "string") reasoningChars += rText.length;
      }
      const u = extractUsageFromObject(obj);
      if (u) finalUsage = u;
    };
    const contentType = String(res.headers?.get?.("content-type") || "").toLowerCase();
    if (res.body && typeof res.body.getReader === "function" && contentType.includes("event-stream")) {
      const reader = res.body.getReader();
      const decoder = new TextDecoder("utf-8");
      let buf = "";
      while (true) {
        const { value, done } = await reader.read();
        if (done) break;
        buf += decoder.decode(value, { stream: true });
        const lines = buf.split(/\r?\n/);
        buf = lines.pop() || "";
        for (const rawLine of lines) {
          const line = rawLine.trim();
          if (!line.startsWith("data:")) continue;
          const payload = line.slice(5).trim();
          if (!payload || payload === "[DONE]") continue;
          try {
            processJson(JSON.parse(payload));
          } catch {
          }
        }
      }
      if (buf.trim().startsWith("data:")) {
        const payload = buf.trim().slice(5).trim();
        if (payload && payload !== "[DONE]") {
          try {
            processJson(JSON.parse(payload));
          } catch {
          }
        }
      }
    } else {
      const text = await res.text();
      const trimmed = text.trim();
      if (trimmed.startsWith("{")) {
        try {
          processJson(JSON.parse(trimmed));
        } catch {
        }
      } else {
        for (const rawLine of text.split(/\r?\n/)) {
          const line = rawLine.trim();
          if (!line.startsWith("data:")) continue;
          const payload = line.slice(5).trim();
          if (!payload || payload === "[DONE]") continue;
          try {
            processJson(JSON.parse(payload));
          } catch {
          }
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
      ttftMs: ttftMs || durationMs
    };
  }
  function recordUsage({ input, cached, output, reasoning, hasReasoning, model, durationMs, ttftMs }) {
    const now = Date.now();
    const activeProfile = store.profiles.find((p) => isActiveInST(p)) || null;
    const info = st.currentChannelInfo(activeProfile?.name || "");
    const finalModel = model || info.model || "unknown";
    const price = estimatePrice(finalModel, activeProfile, now);
    const { inputCost, outputCost, totalCost } = calcCostSplit(input, cached, output, price);
    const genSec = Math.max(0.1, (durationMs - Math.min(ttftMs || 0, durationMs * 0.85)) / 1e3);
    const tokPerSec = output > 0 ? +(output / genSec).toFixed(1) : 0;
    const entry = {
      at: now,
      profileId: activeProfile?.id || "",
      channel: info.channel || "未连接",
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
      currency: price.currency
    };
    records.push(entry);
    if (records.length > MAX_RECORDS) records = records.slice(-MAX_RECORDS);
    saveRecords();
    if (activeProfile?.manualBalance && Number.isFinite(activeProfile.manualBalance.amount)) {
      const walletCur = activeProfile.manualBalance.currency || "CNY";
      if (walletCur === "CALLS") {
        activeProfile.manualBalance.amount = Math.max(0, Math.round(activeProfile.manualBalance.amount - 1));
      } else {
        let delta = totalCost;
        if (price.currency === "USD" && walletCur === "CNY") delta = totalCost * USD_TO_CNY;
        else if (price.currency === "CNY" && walletCur === "USD") delta = totalCost / USD_TO_CNY;
        activeProfile.manualBalance.amount = Math.max(0, +(activeProfile.manualBalance.amount - delta).toFixed(4));
      }
      activeProfile.manualBalance.updatedAt = now;
      store.save();
    }
    emit();
  }
  function isGenerationRequest(input, init2) {
    const method = String(init2?.method || (input instanceof Request ? input.method : "GET")).toUpperCase();
    if (method !== "POST") return false;
    const url = typeof input === "string" ? input : input?.url || "";
    return /\/api\/backends\/chat-completions\/generate|\/chat\/completions(?:\?|$)/i.test(url);
  }
  function initUsage() {
    loadRecords();
    const origFetch = host.fetch;
    if (typeof origFetch !== "function") return;
    const wrappedFetch = function(input, init2) {
      if (!isGenerationRequest(input, init2)) {
        return origFetch.apply(this, arguments);
      }
      const startedAt = Date.now();
      const promise = origFetch.apply(this, arguments);
      promise.then((res) => {
        if (!res || !res.ok || typeof res.clone !== "function") return;
        inspectResponseStream(res.clone(), startedAt).then((parsed) => {
          if (parsed) recordUsage(parsed);
        }).catch(() => {
        });
      }).catch(() => {
      });
      return promise;
    };
    host.fetch = wrappedFetch;
    onCleanup(() => {
      if (host.fetch === wrappedFetch) host.fetch = origFetch;
    });
  }
  function onUsageChange(fn) {
    listeners2.add(fn);
    return () => listeners2.delete(fn);
  }
  function clearUsageRecords() {
    records = [];
    saveRecords();
    emit();
  }
  function formatTokens(n) {
    const v = Number(n) || 0;
    if (v >= 1e6) return `${(v / 1e6).toFixed(2)}M`;
    if (v >= 1e3) return `${(v / 1e3).toFixed(1)}K`;
    return String(Math.round(v));
  }
  function formatCost(amount, currency = "CNY") {
    const v = Number(amount) || 0;
    if (currency === "CALLS") return `${Math.round(v)} 次`;
    const sym = currency === "USD" ? "$" : "¥";
    if (v === 0) return `${sym}0.00`;
    if (v < 0.01) return `${sym}${v.toFixed(4)}`;
    return `${sym}${v.toFixed(2)}`;
  }
  function formatMixedCost(cny, usd) {
    if (cny > 0 && usd > 0) return `${formatCost(cny, "CNY")} + ${formatCost(usd, "USD")}`;
    if (usd > 0) return formatCost(usd, "USD");
    return formatCost(cny, "CNY");
  }
  function summarizeUsage(range = "today", modelFilter = "") {
    const now = /* @__PURE__ */ new Date();
    let since = 0;
    if (range === "today") {
      since = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
    } else if (range === "7d") {
      since = Date.now() - 7 * 864e5;
    } else if (range === "month") {
      since = new Date(now.getFullYear(), now.getMonth(), 1).getTime();
    }
    const isLast = range === "last";
    const cleanFilter = String(modelFilter || "").trim();
    const availableModels = [];
    const seenModels = /* @__PURE__ */ new Set();
    for (let i = records.length - 1; i >= 0; i--) {
      const m = records[i]?.model;
      if (m && !seenModels.has(m)) {
        seenModels.add(m);
        availableModels.push(m);
      }
    }
    const rangePool = since ? records.filter((r) => r.at >= since) : records;
    const modelPool = cleanFilter ? rangePool.filter((r) => (r.model || "unknown") === cleanFilter) : rangePool;
    const filtered = isLast ? modelPool.length ? [modelPool[modelPool.length - 1]] : [] : modelPool;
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
    const byChannelMap = /* @__PURE__ */ new Map();
    const byModelMap = /* @__PURE__ */ new Map();
    for (const r of filtered) {
      inputTokens += r.input || 0;
      cachedTokens += r.cached || 0;
      outputTokens += r.output || 0;
      reasoningTokens += r.reasoning || 0;
      if (r.hasReasoning || (r.reasoning || 0) > 0) reasoningHits++;
      else reasoningMisses++;
      if (r.tokPerSec > 0) {
        speedSum += r.tokPerSec;
        speedCount++;
      }
      if (r.durationMs > 0) {
        durSum += r.durationMs;
        durCount++;
      }
      if (r.ttftMs > 0) {
        ttftSum += r.ttftMs;
        ttftCount++;
      }
      const inC = r.inputCost != null ? r.inputCost : (r.cost || 0) * 0.4;
      const outC = r.outputCost != null ? r.outputCost : (r.cost || 0) * 0.6;
      if (r.currency === "USD") {
        costUsd += r.cost || 0;
        inputCostUsd += inC;
        outputCostUsd += outC;
      } else {
        costCny += r.cost || 0;
        inputCostCny += inC;
        outputCostCny += outC;
      }
      const chKey = r.profileId || r.channel || "未命名";
      const curCh = byChannelMap.get(chKey) || {
        key: chKey,
        profileId: r.profileId || "",
        channel: r.channel || "未命名",
        count: 0,
        tokens: 0,
        costCny: 0,
        costUsd: 0
      };
      curCh.count++;
      curCh.tokens += (r.input || 0) + (r.output || 0);
      if (r.currency === "USD") curCh.costUsd += r.cost || 0;
      else curCh.costCny += r.cost || 0;
      byChannelMap.set(chKey, curCh);
    }
    for (const r of byModelSource) {
      const mKey = r.model || "unknown";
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
        costUsd: 0
      };
      curM.count++;
      curM.inputTokens += r.input || 0;
      curM.cachedTokens += r.cached || 0;
      curM.outputTokens += r.output || 0;
      curM.reasoningTokens += r.reasoning || 0;
      if (r.hasReasoning || (r.reasoning || 0) > 0) curM.reasoningHits++;
      if (r.tokPerSec > 0) {
        curM.speedSum += r.tokPerSec;
        curM.speedCount++;
      }
      if (r.durationMs > 0) {
        curM.durSum += r.durationMs;
        curM.durCount++;
      }
      if (r.currency === "USD") curM.costUsd += r.cost || 0;
      else curM.costCny += r.cost || 0;
      byModelMap.set(mKey, curM);
    }
    const totalTokens = inputTokens + outputTokens;
    const cacheRate = inputTokens > 0 ? Math.round(cachedTokens / inputTokens * 100) : 0;
    const avgTokPerSec = speedCount > 0 ? +(speedSum / speedCount).toFixed(1) : 0;
    const avgDurationSec = durCount > 0 ? +(durSum / durCount / 1e3).toFixed(1) : 0;
    const avgTtftSec = ttftCount > 0 ? +(ttftSum / ttftCount / 1e3).toFixed(2) : 0;
    const byChannel = [...byChannelMap.values()].sort((a, b) => b.costCny + b.costUsd * USD_TO_CNY - (a.costCny + a.costUsd * USD_TO_CNY));
    const byModel = [...byModelMap.values()].map((m) => ({
      ...m,
      totalTokens: m.inputTokens + m.outputTokens,
      cacheRate: m.inputTokens > 0 ? Math.round(m.cachedTokens / m.inputTokens * 100) : 0,
      avgTokPerSec: m.speedCount > 0 ? +(m.speedSum / m.speedCount).toFixed(1) : 0,
      avgDurationSec: m.durCount > 0 ? +(m.durSum / m.durCount / 1e3).toFixed(1) : 0
    })).sort((a, b) => b.costCny + b.costUsd * USD_TO_CNY - (a.costCny + a.costUsd * USD_TO_CNY) || b.count - a.count);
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
      recent: [...filtered].reverse().slice(0, 30)
    };
  }

  // src/sheet.js
  var isCompact = () => matchMedia("(max-width: 768px)").matches;
  var isTouch = () => matchMedia("(hover: none) and (pointer: coarse)").matches;
  var refreshViewport = () => {
  };
  function syncViewport() {
    refreshViewport();
  }
  function trackViewport() {
    const vv = window.visualViewport;
    const root2 = document.documentElement.style;
    let lastH = 0;
    const update = () => {
      let h = document.documentElement.clientHeight || window.innerHeight;
      if (!(h >= 200)) h = lastH || Math.max(document.documentElement.clientHeight || 0, window.screen?.height || 0, 480);
      lastH = h;
      root2.setProperty("--avm-vh", `${h / 100}px`);
      let kb = vv && vv.scale <= 1.01 ? Math.round(h - vv.height - vv.offsetTop) : 0;
      if (!(kb > 0) || kb > h * 0.6) kb = 0;
      root2.setProperty("--avm-kb", `${kb}px`);
    };
    const sig = { signal: hostSignal };
    window.addEventListener("resize", update, sig);
    window.addEventListener("orientationchange", () => setTimeout(update, 300), sig);
    vv?.addEventListener("resize", update, sig);
    vv?.addEventListener("scroll", update, sig);
    document.addEventListener("visibilitychange", () => document.visibilityState === "visible" && update(), sig);
    window.addEventListener("pageshow", update, sig);
    refreshViewport = update;
    update();
  }
  function normalizeFabSize(value) {
    return typeof value === "number" && Number.isFinite(value) ? Math.min(80, Math.max(36, Math.round(value))) : 48;
  }
  function createFab({ onTap, getPos, setPos, getSize = () => 48 }) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "avm-root avm-fab";
    btn.innerHTML = '<i class="fa-solid fa-key" aria-hidden="true"></i>';
    const clamp = (v, lo, hi) => Math.min(Math.max(v, lo), hi);
    let lastView = null;
    const viewport = () => {
      const w = document.documentElement.clientWidth || window.innerWidth;
      const h = document.documentElement.clientHeight || window.innerHeight;
      if (w >= 120 && h >= 200) lastView = { width: w, height: h };
      return lastView || { width: Math.max(320, w || 0), height: Math.max(480, h || 0) };
    };
    const position = () => {
      const p = getPos();
      return {
        x: Number.isFinite(p?.x) && p.x < 0.5 ? 0 : 1,
        y: Number.isFinite(p?.y) ? clamp(p.y, 0, 1) : 0.62,
        collapsed: p?.collapsed === true
      };
    };
    let start = null;
    let moved = false;
    let suppressClick = false;
    let width = 48;
    let height = 48;
    let collapsed = false;
    let side = 1;
    let foldSide = null;
    const present = (folded, edge) => {
      const v = viewport();
      const diameter = Math.min(normalizeFabSize(getSize()), Math.max(1, v.width - 12), Math.max(1, v.height - 12));
      collapsed = folded;
      side = edge;
      width = folded ? Math.min(22, v.width) : diameter;
      height = folded ? Math.min(Math.max(48, diameter), Math.max(1, v.height - 12)) : diameter;
      btn.style.setProperty("--avm-fab-size", `${diameter}px`);
      btn.style.width = `${width}px`;
      btn.style.height = `${height}px`;
      btn.classList.toggle("is-collapsed", folded);
      btn.classList.toggle("is-left", edge === 0);
      btn.setAttribute("aria-label", folded ? "展开悬浮钥匙按钮" : "打开 STAPI");
      btn.title = folded ? "点击展开，或向屏幕内拖出" : "STAPI（拖动移动，贴边后向外拖可收起）";
    };
    const place = (left, top) => {
      const v = viewport();
      const px = collapsed ? 0 : Math.min(6, Math.max(0, (v.width - width) / 2));
      const py = Math.min(6, Math.max(0, (v.height - height) / 2));
      btn.style.left = `${clamp(left, px, Math.max(px, v.width - width - px))}px`;
      btn.style.top = `${clamp(top, py, Math.max(py, v.height - height - py))}px`;
    };
    const restore = () => {
      if (start) return;
      const p = position();
      present(p.collapsed, p.x);
      place(p.x ? viewport().width - width - (collapsed ? 0 : 6) : collapsed ? 0 : 6, p.y * viewport().height);
    };
    btn.addEventListener("pointerdown", (e) => {
      if (e.button > 0 || start || e.isPrimary === false) return;
      const rect = btn.getBoundingClientRect();
      start = {
        id: e.pointerId,
        x: e.clientX,
        y: e.clientY,
        left: rect.left,
        top: rect.top,
        side,
        // A thumb drifts several px during a plain tap; 6px turned many taps into tiny drags that did nothing.
        // 10px is just above Android's own touch slop (8dp).
        slop: e.pointerType === "mouse" ? 6 : 10
      };
      btn.classList.add("is-dragging");
      btn.style.left = `${rect.left}px`;
      btn.style.top = `${rect.top}px`;
      moved = false;
      suppressClick = false;
      foldSide = null;
      btn.setPointerCapture?.(e.pointerId);
    });
    btn.addEventListener("pointermove", (e) => {
      if (!start || e.pointerId !== start.id) return;
      const dx = e.clientX - start.x;
      const dy = e.clientY - start.y;
      if (!moved && Math.hypot(dx, dy) < start.slop) return;
      moved = true;
      btn.classList.add("is-dragging");
      if (collapsed && (start.side === 0 ? dx > 12 : dx < -12)) {
        present(false, start.side);
        start.left = start.side ? viewport().width - width - 6 : 6;
      }
      const rawLeft = start.left + dx;
      foldSide = collapsed ? start.side : rawLeft <= -12 ? 0 : rawLeft + width >= viewport().width + 12 ? 1 : null;
      place(collapsed ? side ? viewport().width - width : 0 : rawLeft, start.top + dy);
      btn.classList.toggle("is-collapse-ready", !collapsed && foldSide !== null);
      if (!collapsed) btn.title = foldSide !== null ? "松开后收起到屏幕边缘" : "拖到边缘后继续向外拖，可收起按钮";
    });
    const end = (e, cancel = false) => {
      if (!start || e.pointerId !== start.id) return;
      const pointerId = start.id;
      start = null;
      btn.classList.remove("is-dragging", "is-collapse-ready");
      suppressClick = cancel || moved;
      if (!cancel && moved) {
        const left = parseFloat(btn.style.left);
        setPos({
          x: foldSide ?? (left + width / 2 < viewport().width / 2 ? 0 : 1),
          y: parseFloat(btn.style.top) / viewport().height,
          collapsed: foldSide !== null
        });
      }
      if (btn.hasPointerCapture?.(pointerId)) btn.releasePointerCapture(pointerId);
      restore();
    };
    let tappedAt = 0;
    const activate = () => {
      const p = position();
      if (p.collapsed) {
        setPos({ ...p, collapsed: false });
        restore();
      } else onTap();
    };
    btn.addEventListener("pointerup", (e) => {
      const tap = start && e.pointerId === start.id && !moved && e.pointerType !== "mouse";
      end(e);
      if (!tap) return;
      tappedAt = Date.now();
      suppressClick = true;
      activate();
    });
    btn.addEventListener("touchend", (e) => {
      if (Date.now() - tappedAt < 100 && e.cancelable) e.preventDefault();
    }, { passive: false });
    btn.addEventListener("pointercancel", (e) => end(e, true));
    btn.addEventListener("lostpointercapture", (e) => end(e, true));
    btn.addEventListener("click", (e) => {
      if (suppressClick && e.detail !== 0) {
        suppressClick = false;
        return;
      }
      suppressClick = false;
      if (e.detail !== 0 && Date.now() - tappedAt < 800) return;
      activate();
    });
    const sig = { signal: hostSignal };
    window.addEventListener("resize", restore, sig);
    document.addEventListener?.("visibilitychange", () => document.visibilityState === "visible" && setTimeout(restore, 50), sig);
    window.addEventListener?.("pageshow", restore, sig);
    window.visualViewport?.addEventListener?.("resize", restore, sig);
    document.body.append(btn);
    onCleanup(() => btn.remove());
    restore();
    return { button: btn, refresh: restore };
  }
  function swipeToClose(handle, sheet, onClose) {
    let startY = 0;
    let dy = 0;
    let dragging = false;
    handle.addEventListener("pointerdown", (e) => {
      if (!isCompact() || e.button > 0) return;
      if (e.target.closest("button, input, select, textarea, a, label")) return;
      dragging = true;
      startY = e.clientY;
      dy = 0;
      sheet.style.transition = "none";
      handle.setPointerCapture?.(e.pointerId);
    });
    handle.addEventListener("pointermove", (e) => {
      if (!dragging) return;
      dy = Math.max(0, e.clientY - startY);
      sheet.style.transform = dy ? `translateY(${dy}px)` : "";
    });
    const end = () => {
      if (!dragging) return;
      dragging = false;
      sheet.style.transition = "";
      if (dy > 80) onClose();
      sheet.style.transform = "";
    };
    handle.addEventListener("pointerup", end);
    handle.addEventListener("pointercancel", end);
  }

  // src/fill.js
  var TITLE = "STAPI";
  var UUID2 = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
  var ST_PROXY_FIELDS = /* @__PURE__ */ new Set(["openai_reverse_proxy", "openai_proxy_access_key"]);
  var KIND_LABEL = { [KIND.KEY]: "密钥", [KIND.URL]: "地址" };
  function stKeySlot(el) {
    if (!el) return "";
    const slot = el.getAttribute("name") || "";
    if (!/^api_key_[a-z0-9_]+$/.test(slot) || shadowRootOf(el) || !el.closest("#rm_api_block")) return "";
    return st.secretKeys().includes(slot) ? slot : "";
  }
  var other = (kind) => kind === KIND.KEY ? KIND.URL : KIND.KEY;
  var target = null;
  var pill = null;
  var pillShown = false;
  var pop = null;
  var popIndex = 0;
  var PICKER_PAGE_SIZE = 40;
  var popPage = 0;
  var displayedUsable = [];
  var popTag = "";
  var filling = false;
  var frame = 0;
  var backdrop = null;
  var pressAt = 0;
  var rescueTimer = 0;
  var rescued = false;
  var openPanel = () => {
  };
  var listeners3 = /* @__PURE__ */ new Set();
  function fieldBinding(el) {
    const fp = fingerprint(el);
    return fp ? store.binding(fp) : null;
  }
  function emit2() {
    const t = currentTarget();
    for (const fn of listeners3) fn(t);
  }
  function currentTarget() {
    if (!target?.el.isConnected || !defaultVisible(target.el)) return null;
    const phone = phoneFrame(target.el);
    if (phone && (!phone.isConnected || !phone.parentElement?.open || phone.contentDocument !== target.el.ownerDocument)) return null;
    const { el, kind } = target;
    return { el, kind, scope: scopeTitle(el), label: fieldLabel(el), binding: fieldBinding(el) };
  }
  function canFill(p, kind) {
    return kind === KIND.URL ? !!p.url : !!(p.key || p.stRef);
  }
  function readPair(el, kind) {
    const partner = findPartner(el, other(kind));
    const val = (f) => String(f?.value || "").trim();
    return kind === KIND.KEY ? { key: val(el), url: val(partner), partner } : { url: val(el), key: val(partner), partner };
  }
  function flash(el) {
    const accent = getComputedStyle(document.documentElement).getPropertyValue("--SmartThemeQuoteColor").trim() || "rgb(139, 156, 255)";
    el.animate?.(
      [{ boxShadow: `0 0 0 3px ${accent}` }, { boxShadow: "0 0 0 3px transparent" }],
      { duration: 1e3, easing: "ease-out" }
    );
  }
  function bindingEntry(el, kind, profileId) {
    const fp = rememberField(el);
    const value = String(el.value || "").trim();
    const place = fieldPlace(el, { opener: openerFor(el) });
    return fp ? [fp, { profileId, kind, scope: scopeTitle(el), label: fieldLabel(el), place, valueHash: value ? hashKey(value) : "" }] : null;
  }
  var OPENER_SELECTOR = '#extensionsMenu .list-group-item, #extensionsMenu [class*="item"], #top-bar [title], #top-settings-holder .drawer-toggle, [id$="-topbar-btn"], [class*="topbar"] button';
  var lastOpener = null;
  var windowOpeners = /* @__PURE__ */ new WeakMap();
  function openerName(node) {
    const t = String(node.getAttribute("title") || node.getAttribute("aria-label") || node.textContent || "").replace(/\s+/g, " ").trim();
    return t.length <= 30 ? t : "";
  }
  function noteOpener(t) {
    const node = closestComposed(t, OPENER_SELECTOR);
    if (!node || node.closest(".avm-root") || node.id === "avm_menu_entry") return;
    const name = openerName(node);
    if (name) lastOpener = { name, at: Date.now() };
  }
  function windowOf(el) {
    const up2 = (n) => n.parentElement || shadowRootOf(n)?.host || null;
    for (let n = up2(el); n && n !== document.body && n !== document.documentElement; n = up2(n)) {
      if (n.matches?.('dialog, .popup, [role="dialog"]') || getComputedStyle(n).position === "fixed") return n;
    }
    return null;
  }
  function openerFor(el) {
    if (closestComposed(el, ".inline-drawer")) return "";
    const win = windowOf(el);
    if (!win) return "";
    if (windowOpeners.has(win)) return windowOpeners.get(win);
    const name = lastOpener && Date.now() - lastOpener.at < 12e4 ? lastOpener.name : "";
    if (name) windowOpeners.set(win, name);
    return name;
  }
  var liveFields = /* @__PURE__ */ new Map();
  var knownRoots = /* @__PURE__ */ new Set();
  function rememberField(el) {
    const fp = fingerprint(el);
    if (fp) liveFields.set(fp, el);
    return fp;
  }
  function findField(fp, kind) {
    if (fp.startsWith("iphonie:")) {
      const fields = openPhoneDocument()?.querySelectorAll("input[data-field],textarea[data-field]") || [];
      return Array.from(fields).find((el) => defaultVisible(el) && fingerprint(el) === fp) || null;
    }
    const known = liveFields.get(fp);
    if (known?.isConnected) return known;
    for (const tree of [document, ...knownRoots]) {
      if (tree.host && !tree.host.isConnected) continue;
      for (const c of tree.querySelectorAll("input, textarea")) {
        if (c.closest(".avm-root") || kind && classifyElement(c) !== kind) continue;
        if (fingerprint(c) === fp) {
          liveFields.set(fp, c);
          return c;
        }
      }
    }
    return null;
  }
  async function writeBound(fp, b, el, { force = false } = {}) {
    const p = store.get(b.profileId);
    if (!p) return "nodata";
    const want = b.kind === KIND.URL ? p.url : await resolveKey(p);
    if (!want) return "nodata";
    const cur = String(el.value || "").trim();
    if (cur === want) {
      if (b.valueHash !== hashKey(want)) store.updateBinding(fp, { valueHash: hashKey(want) });
      return "same";
    }
    if (!force) {
      const h = cur ? hashKey(cur) : "";
      const ours = !!cur && (h === b.valueHash || b.kind === KIND.KEY && (p.prevKeys || []).includes(h));
      if (!ours) return "skip";
    }
    filling = true;
    try {
      setFieldValue(el, want);
      flash(el);
    } finally {
      filling = false;
    }
    store.updateBinding(fp, { valueHash: hashKey(want) });
    return "done";
  }
  async function syncBinding(fp) {
    const b = store.binding(fp);
    if (!b) return "nodata";
    const el = findField(fp, b.kind);
    if (!el) return "absent";
    return writeBound(fp, b, el, { force: true });
  }
  async function syncProfileFields(profileId, { force = false } = {}) {
    let n = 0;
    for (const [fp, b] of store.bindingsFor(profileId)) {
      const el = findField(fp, b.kind);
      if (el && await writeBound(fp, b, el, { force }) === "done") n++;
    }
    return n;
  }
  async function refreshStale(el, kind) {
    const fields = [el, findPartner(el, other(kind))].filter(Boolean);
    let done = 0;
    let name = "";
    for (const f of fields) {
      const fp = fingerprint(f);
      const b = fp && store.binding(fp);
      if (!b) continue;
      if (await writeBound(fp, b, f) === "done") {
        done++;
        name = store.get(b.profileId)?.name || "";
      }
    }
    if (done) toastr.info(`已把「${esc(name)}」的最新地址 / 密钥同步到这里`, TITLE, { timeOut: 2200 });
  }
  function linkSoon(profileId) {
    for (const ms of [1500, 5e3]) {
      setTimeout(() => {
        try {
          linkExtensionsFor(profileId);
        } catch (err) {
          console.warn("[API Vault] linking plugin settings failed", err);
        }
      }, ms);
    }
  }
  async function fillProfile(profile, el = target?.el, { quiet = false, keepFilled = false } = {}) {
    if (!el?.isConnected) {
      if (!quiet) toastr.warning("先点一下插件里的 API 地址或密钥输入框", TITLE);
      return false;
    }
    if (ST_PROXY_FIELDS.has(el.id)) {
      if (quiet) return false;
      try {
        const what = await syncToST(profile);
        toastr.success(`酒馆现在使用${esc(what)}`, TITLE, { timeOut: 1800 });
        emit2();
        return true;
      } catch (err) {
        toastr.error(esc(err.message || String(err)), TITLE);
        return false;
      }
    }
    const kind = classifyElement(el) || target?.kind;
    if (!kind) return false;
    const slot = stKeySlot(kind === KIND.KEY ? el : findPartner(el, KIND.KEY));
    if (slot) {
      if (quiet) return false;
      try {
        const what = await syncToST(profile, slot, { remember: false });
        const cur = store.get(profile.id) || profile;
        toastr.success(`酒馆的「${esc(what)}」现在使用「${esc(cur.name)}」`, TITLE, { timeOut: 1800 });
        emit2();
        return true;
      } catch (err) {
        toastr.error(esc(err.message || String(err)), TITLE);
        return false;
      }
    }
    const phone = phoneFrame(el);
    const destination = target;
    const key = await resolveKey(profile);
    if (phone && (!phone.parentElement?.open || phone.contentDocument !== el.ownerDocument || !el.isConnected || target !== destination || el.closest("[hidden],[inert]"))) return false;
    const p = store.get(profile.id) || profile;
    const values = { [KIND.URL]: p.url, [KIND.KEY]: key };
    if (!values[kind]) {
      if (!quiet) {
        toastr.warning(kind === KIND.KEY ? "这个配置只有酒馆里的掩码，读不到密钥原文。可在 config.yaml 打开 allowKeysExposure，或在配置里补上密钥。" : "这个配置没有填写地址", TITLE);
      }
      return false;
    }
    const fields = [[el, kind]];
    const partner = findPartner(el, other(kind));
    const urlField = kind === KIND.URL ? el : partner;
    const keyField = kind === KIND.KEY ? el : partner;
    const currentUrl = urlField?.value.trim() || "";
    const currentKey = keyField?.value.trim() || "";
    const conflict = keepFilled && (currentUrl && !sameUrl(currentUrl, p.url) || currentKey && currentKey !== key) || keyField && key && urlField && !p.url || urlField && p.url && keyField && currentKey && !key && !sameUrl(currentUrl, p.url);
    const masked = phone && keyField && /已保存/.test(keyField.placeholder);
    if (conflict || masked && (quiet || !key && urlField && !sameUrl(currentUrl, p.url))) {
      if (!quiet) toastr.warning("当前地址和密钥无法与该配置配对，请补全配置或先核对输入框", TITLE);
      return false;
    }
    if (partner && values[other(kind)]) fields.push([partner, other(kind)]);
    const todo = keepFilled ? fields.filter(([f]) => !f.value.trim()) : fields;
    const modelEl = p.model ? findModelField(el) : null;
    const fillModel = modelEl && (!keepFilled || !modelEl.value.trim()) && modelEl.value.trim() !== p.model;
    filling = true;
    try {
      const writes = todo.map(([f, k]) => [f, values[k]]);
      if (fillModel) writes.push([modelEl, p.model]);
      if (phone) writes.sort(([a], [b]) => Number(a === keyField) - Number(b === keyField));
      for (const [f, value] of writes) {
        setFieldValue(f, value);
        flash(f);
      }
    } finally {
      filling = false;
    }
    store.bindMany(fields.map(([f, k]) => bindingEntry(f, k, p.id)).filter(Boolean));
    store.touch(p.id);
    linkSoon(p.id);
    if (!quiet) {
      const parts = todo.length > 1 ? "地址和密钥" : KIND_LABEL[todo[0]?.[1] ?? kind];
      const what = fillModel ? `${parts}、模型` : parts;
      toastr.success(`已填入「${esc(p.name)}」的${what}`, TITLE, { timeOut: 1800 });
    }
    emit2();
    return true;
  }
  function captureFrom(el = target?.el) {
    if (!el?.isConnected) return null;
    const kind = classifyElement(el) || target?.kind;
    const { url, key, partner } = readPair(el, kind);
    if (!key && !url) {
      toastr.warning("输入框还是空的", TITLE);
      return null;
    }
    const dup = key ? findProfileByPair(store.profiles, key, url) : store.profiles.find((p2) => !p2.key && sameUrl(p2.url, url));
    if (dup) {
      toastr.info(`「${esc(dup.name)}」已经存过了`, TITLE);
      return dup;
    }
    const scope = scopeTitle(el);
    const p = store.upsert({ name: guessName(url, scope), url, key, tags: [] });
    const entries = [bindingEntry(el, kind, p.id)];
    if (partner) entries.push(bindingEntry(partner, other(kind), p.id));
    const bindings = entries.filter(Boolean);
    store.bindMany(bindings);
    linkSoon(p.id);
    toastr.success(`已保存为「${esc(p.name)}」${bindings.length ? "并绑定输入框" : ""}`, TITLE);
    emit2();
    return p;
  }
  function floatingWindowOf(el, { any = false } = {}) {
    const up2 = (n) => n.parentElement || shadowRootOf(n)?.host || null;
    for (let n = up2(el); n && n !== document.body && n !== document.documentElement; n = up2(n)) {
      const cs = getComputedStyle(n);
      if (cs.position !== "fixed") continue;
      return !any && containsFixed(n) && cs.overflow !== "visible" ? null : n;
    }
    return null;
  }
  function containsFixed(n) {
    const cs = getComputedStyle(n);
    return cs.transform !== "none" || cs.filter !== "none" || cs.perspective !== "none" || cs.backdropFilter && cs.backdropFilter !== "none" || cs.webkitBackdropFilter && cs.webkitBackdropFilter !== "none" || /transform|filter|perspective/.test(cs.willChange) || /paint|layout|strict|content/.test(cs.contain);
  }
  function hostFor(el) {
    if (phoneFrame(el)) return phoneFrame(el).parentElement;
    const host2 = closestComposed(el, "dialog[open]") || floatingWindowOf(el) || document.body;
    return host2.shadowRoot || host2;
  }
  var boxOf = (host2) => host2.nodeType === 11 ? host2.host : host2;
  function targetHost() {
    if (!target?.el) return document.body;
    if (!target.host?.isConnected) target.host = hostFor(target.el);
    return target.host;
  }
  var styledRoots = /* @__PURE__ */ new WeakSet();
  function ensureStyles(host2) {
    const root2 = shadowRootOf(host2);
    if (!root2 || styledRoots.has(root2)) return;
    styledRoots.add(root2);
    const style = document.createElement("style");
    style.className = "avm-root";
    style.textContent = getStyleCss();
    root2.append(style);
  }
  function mount(node, { sheet = false } = {}) {
    let host2 = targetHost();
    if (sheet && host2 !== document.body && host2.tagName !== "DIALOG" && containsFixed(boxOf(host2))) host2 = document.body;
    ensureStyles(host2);
    node.classList.toggle("is-hosted", host2 !== document.body);
    if (node.parentNode !== host2) host2.append(node);
  }
  var originProbe = null;
  function fixedOrigin(host2) {
    if (!originProbe) {
      originProbe = document.createElement("div");
      originProbe.className = "avm-root";
      originProbe.style.cssText = "position:fixed;left:0;top:0;bottom:0;width:0;height:auto;visibility:hidden;pointer-events:none;animation:none;transition:none";
    }
    host2.append(originProbe);
    const r = originProbe.getBoundingClientRect();
    originProbe.remove();
    return r;
  }
  function placeFixed(node, left, top) {
    const o = fixedOrigin(node.parentNode || document.body);
    const x = `${Math.round(left - o.left)}px`;
    const y = `${Math.round(top - o.top)}px`;
    if (node.style.left !== x) node.style.left = x;
    if (node.style.top !== y) node.style.top = y;
  }
  function schedule() {
    if (frame) return;
    frame = requestAnimationFrame(() => {
      frame = 0;
      if (pillShown) updatePill();
      if (pop?.isConnected) placePop();
    });
  }
  var PRESS_EVENTS = ["pointerdown", "mousedown", "touchstart"];
  var shieldOn = false;
  function onShieldPress(e) {
    const t = eventTarget(e);
    if (!(t instanceof Element) || !t.closest(".avm-pill, .avm-pop, .avm-backdrop:not(.avm-panel-backdrop)")) return;
    e.stopPropagation();
    if (t.closest(".avm-pill")) {
      if (e.type === "pointerdown") onPillPress(e);
      if (e.type === "mousedown") e.preventDefault();
    } else if (t.closest(".avm-pop") && e.type === "mousedown" && !t.closest(".avm-pop input")) {
      e.preventDefault();
    }
  }
  function setShield(on) {
    if (on === shieldOn) return;
    shieldOn = on;
    for (const type of PRESS_EVENTS) {
      if (on) window.addEventListener(type, onShieldPress, { capture: true, passive: false });
      else window.removeEventListener(type, onShieldPress, { capture: true });
    }
  }
  var ST_DRAWER = ".drawer-content.openDrawer";
  function needsShield() {
    if (!target?.el) return false;
    const host2 = targetHost();
    if (host2 === document.body) {
      return !!floatingWindowOf(target.el, { any: true }) || !!closestComposed(target.el, ST_DRAWER);
    }
    const drawer = closestComposed(target.el, ST_DRAWER);
    return !!drawer && !drawer.contains(host2.nodeType === 11 ? host2.host : host2);
  }
  var lastPress = null;
  function onPillPress(e) {
    if (e && e === lastPress) return;
    lastPress = e || null;
    pressAt = Date.now();
    rescued = false;
    clearTimeout(rescueTimer);
    rescueTimer = setTimeout(() => {
      if (currentTarget()) return;
      rescued = true;
      hidePill();
      openPanel();
    }, 350);
  }
  function ensurePill() {
    if (pill) return pill;
    pill = document.createElement("button");
    pill.type = "button";
    pill.className = "avm-root avm-pill";
    pill.title = isTouch() ? "STAPI" : "STAPI · Alt+K";
    pill.setAttribute("aria-label", "从 STAPI 选择");
    pill.addEventListener("mousedown", (e) => e.preventDefault());
    pill.addEventListener("pointerdown", onPillPress);
    pill.addEventListener("click", () => {
      clearTimeout(rescueTimer);
      if (rescued) return;
      if (!currentTarget()) {
        hidePill();
        openPanel();
        return;
      }
      togglePop();
    });
    return pill;
  }
  function anchorEl() {
    const a = target?.anchor;
    return a?.isConnected && defaultVisible(a) && phoneFieldExposed(a) ? a : target?.el;
  }
  function updatePill() {
    const t = currentTarget();
    if (!t || !store.options.pill) {
      pill?.remove();
      return;
    }
    const anchor = anchorEl();
    const rect = phoneRect(anchor);
    if (rect.bottom < 0 || rect.top > innerHeight || rect.width < 40 || !phoneFieldExposed(anchor)) {
      if (pill) pill.style.visibility = "hidden";
      return;
    }
    const node = ensurePill();
    const fresh = !node.isConnected;
    if (node.style.visibility) node.style.visibility = "";
    const bound = t.binding && store.get(t.binding.profileId);
    node.classList.toggle("is-bound", !!bound);
    node.classList.toggle("is-open", !!pop?.isConnected);
    const html = `<svg class="avm-key-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><circle cx="7.5" cy="7.5" r="4.5"></circle><path d="M11 11l9 9m-3-3 3-3m-6 0 3-3"></path></svg>${bound ? `<span>${esc(bound.name)}</span>` : ""}`;
    if (node.innerHTML !== html) node.innerHTML = html;
    mount(node);
    const phone = phoneFrame(anchor);
    const eye = phone && anchor.closest(".key-box")?.querySelector(".key-eye");
    const right = eye ? Math.min(rect.right, phoneRect(eye).left) : rect.right;
    node.style.maxWidth = phone ? Math.min(160, Math.max(26, right - rect.left - 12)) + "px" : "";
    const w = node.offsetWidth;
    const h = node.offsetHeight;
    const inside = phone || rect.width >= w + 120;
    const left = inside ? Math.max(rect.left, right - w - 6) : rect.right + 6;
    const band = anchor.tagName === "TEXTAREA" ? Math.min(rect.height, 44) : rect.height;
    const top = rect.top + (band - h) / 2;
    placeFixed(node, left, top);
    if (fresh && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
      node.animate?.([{ opacity: 0, transform: "scale(0.85)" }, { opacity: 1, transform: "none" }], { duration: 140, easing: "ease-out" });
    }
  }
  var settleTimers = [];
  function showPill() {
    pillShown = true;
    setShield(needsShield());
    updatePill();
    settleTimers.forEach(clearTimeout);
    settleTimers = [80, 200, 400].map((ms) => setTimeout(() => pillShown && updatePill(), ms));
  }
  function hidePill() {
    pillShown = false;
    pill?.remove();
    if (!pop?.isConnected) setShield(false);
  }
  function ensurePop() {
    if (pop) return pop;
    pop = document.createElement("div");
    pop.className = "avm-root avm-pop";
    pop.setAttribute("role", "dialog");
    pop.setAttribute("aria-label", "选择 API 配置");
    pop.innerHTML = `
        <div class="avm-pop-head">
            <div class="avm-grabber" aria-hidden="true"></div>
            <div class="avm-pop-titlebar">
                <div class="avm-pop-title"></div>
                <button type="button" class="avm-icon-btn avm-sheet-only" data-act="close" aria-label="关闭"><i class="fa-solid fa-xmark"></i></button>
            </div>
            <label class="avm-search">
                <i class="fa-solid fa-magnifying-glass"></i>
                <input type="text" placeholder="搜索名称、地址、标签" autocomplete="off" spellcheck="false" aria-label="搜索配置">
            </label>
            <div class="avm-pop-tags"></div>
        </div>
        <div class="avm-pop-list" role="listbox"></div>
        <nav class="avm-picker-pages avm-pages" aria-label="配置翻页" hidden>
            <button type="button" class="avm-btn" data-act="previous">上一页</button>
            <span></span>
            <button type="button" class="avm-btn" data-act="next">下一页</button>
        </nav>
        <div class="avm-pop-foot">
            <button type="button" data-act="capture"><i class="fa-solid fa-floppy-disk"></i>保存当前填写</button>
            <button type="button" data-act="panel"><i class="fa-solid fa-table-cells-large"></i>打开 STAPI</button>
        </div>`;
    const input = pop.querySelector("input");
    input.addEventListener("input", () => {
      popIndex = 0;
      popPage = 0;
      renderPopList();
    });
    input.addEventListener("keydown", onPopKey);
    pop.addEventListener("mousedown", (e) => {
      if (e.target !== input) e.preventDefault();
    });
    pop.addEventListener("click", (e) => {
      const tagBtn = e.target.closest("[data-tag]");
      if (tagBtn) {
        popTag = tagBtn.dataset.tag;
        popIndex = 0;
        popPage = 0;
        return renderPopList();
      }
      const row = e.target.closest(".avm-row");
      if (row && !row.classList.contains("is-disabled")) return pick(row.dataset.id);
      const act = e.target.closest("[data-act]")?.dataset.act;
      if (act === "previous" || act === "next") {
        popPage += act === "next" ? 1 : -1;
        popIndex = popPage * PICKER_PAGE_SIZE;
        renderPopList();
        pop.querySelector(".avm-pop-list").scrollTop = 0;
      } else if (act === "capture") {
        const el = target?.el;
        closePop(true);
        captureFrom(el);
      } else if (act === "close") {
        closePop(true);
      } else if (act === "panel") {
        closePop(false);
        openPanel();
      }
    });
    swipeToClose(pop.querySelector(".avm-pop-head"), pop, () => closePop(false));
    return pop;
  }
  function popRows(t) {
    const q = pop.querySelector("input").value;
    const boundId = t?.binding?.profileId;
    const tag2 = activePopTag();
    const list = sortProfiles(searchProfiles(store.profiles, q), store.options.sort, store.options.order).filter((p) => !tag2 || p.tags.includes(tag2)).sort((a, b) => (b.id === boundId) - (a.id === boundId));
    const usable = [], unusable = [];
    for (const p of list) (canFill(p, t.kind) ? usable : unusable).push(p);
    return { usable, unusable, boundId };
  }
  function activePopTag() {
    return store.options.tagBar && tagList(store.profiles).includes(popTag) ? popTag : "";
  }
  function renderPopList() {
    const t = currentTarget();
    if (!t || !pop) return closePop(false);
    pop.querySelector(".avm-pop-tags").innerHTML = store.options.tagBar ? tagBarHtml(tagList(store.profiles), activePopTag(), 0) : "";
    const { usable, unusable, boundId } = popRows(t);
    displayedUsable = usable;
    const total = usable.length + unusable.length;
    const pages = Math.max(1, Math.ceil(total / PICKER_PAGE_SIZE));
    popPage = Math.max(0, Math.min(pages - 1, popPage));
    const start = popPage * PICKER_PAGE_SIZE;
    const end = start + PICKER_PAGE_SIZE;
    if (popIndex < start || popIndex >= Math.min(end, usable.length)) popIndex = start < usable.length ? start : -1;
    const nav = pop.querySelector(".avm-picker-pages");
    nav.hidden = pages <= 1;
    nav.querySelector("span").textContent = `${popPage + 1} / ${pages}`;
    nav.querySelector('[data-act="previous"]').disabled = popPage === 0;
    nav.querySelector('[data-act="next"]').disabled = popPage === pages - 1;
    pop.querySelector(".avm-pop-title").innerHTML = `<span class="avm-chip">${KIND_LABEL[t.kind]}</span><span class="avm-pop-scope">${esc(t.scope || t.label || "当前输入框")}</span>`;
    const row = (p, i, disabled) => {
      const sub = `${hostOf(p.url) || "无地址"} · ${maskKey(p.key) || p.keyHint || "无密钥"}`;
      return `<div class="avm-row${disabled ? " is-disabled" : ""}${i === popIndex && !disabled ? " is-active" : ""}" data-id="${esc(p.id)}" role="option" aria-selected="${i === popIndex && !disabled}">
            <span class="avm-avatar" style="--c:${colorFor(p.name)}">${esc(initials(p.name))}</span>
            <span class="avm-row-text"><span class="avm-row-name">${esc(p.name)}</span><span class="avm-row-sub">${esc(sub)}</span></span>
            ${p.id === boundId ? '<span class="avm-badge is-accent">已绑定</span>' : ""}
        </div>`;
    };
    const listEl = pop.querySelector(".avm-pop-list");
    if (!store.profiles.length) {
      listEl.innerHTML = '<div class="avm-pop-empty">还没有配置。在这里填好后点「保存当前填写」，或去管理器新建 / 导入。</div>';
    } else if (!usable.length && !unusable.length) {
      listEl.innerHTML = '<div class="avm-pop-empty">没有匹配的配置</div>';
    } else {
      listEl.innerHTML = usable.slice(start, end).map((p, i) => row(p, start + i, false)).join("") + unusable.slice(Math.max(0, start - usable.length), Math.max(0, end - usable.length)).map((p) => row(p, -1, true)).join("");
    }
    listEl.querySelector(".is-active")?.scrollIntoView({ block: "nearest" });
  }
  function updatePopLayout() {
    const sheet = isCompact();
    if (pop.classList.contains("is-sheet") !== sheet) pop.removeAttribute("style");
    pop.classList.toggle("is-sheet", sheet);
    if (sheet) {
      if (!backdrop) {
        backdrop = Object.assign(document.createElement("div"), { className: "avm-root avm-backdrop" });
        backdrop.addEventListener("click", () => closePop(false));
      }
      mount(backdrop, { sheet });
    } else {
      backdrop?.remove();
    }
    mount(pop, { sheet });
    return sheet;
  }
  function placePop() {
    const t = currentTarget();
    if (!t) return closePop(false);
    const phone = phoneFrame(t.el);
    const view2 = phone ? phone.getBoundingClientRect() : new DOMRect(0, 0, innerWidth, innerHeight);
    if (updatePopLayout()) {
      const bounds = fixedOrigin(pop.parentNode);
      pop.style.setProperty("--avm-sheet-left", `${view2.left - bounds.left}px`);
      pop.style.setProperty("--avm-sheet-bottom", `${bounds.bottom - view2.bottom}px`);
      if (phone) pop.style.setProperty("width", `${view2.width}px`, "important");
      placeFixed(backdrop, view2.left, view2.top);
      return;
    }
    const rect = phoneRect(anchorEl());
    const width = Math.min(340, view2.width - 16);
    pop.style.width = `${width}px`;
    const left = Math.max(view2.left + 8, Math.min(rect.left, view2.right - width - 8));
    const h = pop.offsetHeight;
    const below = view2.bottom - rect.bottom - 8 >= h || rect.top < view2.top + view2.height / 2;
    const top = below ? Math.min(rect.bottom + 6, view2.bottom - h - 8) : Math.max(view2.top + 8, rect.top - h - 6);
    placeFixed(pop, left, top);
  }
  function openPop() {
    const t = currentTarget();
    if (!t) return;
    ensurePop();
    pop.removeAttribute("style");
    const sheet = updatePopLayout();
    popIndex = 0;
    popPage = 0;
    popTag = "";
    const input = pop.querySelector("input");
    input.value = "";
    renderPopList();
    placePop();
    if (sheet) {
      t.el.blur();
    } else {
      input.focus({ preventScroll: true });
    }
    updatePill();
  }
  function closePop(refocus = false) {
    if (!pop?.isConnected) return;
    displayedUsable = [];
    pop.remove();
    backdrop?.remove();
    pill?.classList.remove("is-open");
    if (!pillShown) setShield(false);
    if (refocus && !isCompact() && target?.el.isConnected) target.el.focus({ preventScroll: true });
  }
  function togglePop() {
    if (pop?.isConnected) closePop(true);
    else openPop();
  }
  async function pick(id) {
    const p = store.get(id);
    const el = target?.el;
    closePop(false);
    if (p && el) {
      await fillProfile(p, el);
      if (!isCompact()) el.focus({ preventScroll: true });
    }
  }
  function onPopKey(e) {
    if (!["ArrowUp", "ArrowDown", "Enter", "Escape"].includes(e.key)) return;
    if (!currentTarget()) {
      if (e.key === "Escape") e.preventDefault();
      return closePop(false);
    }
    const usable = displayedUsable;
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      if (!usable.length) return;
      if (popIndex < 0) popIndex = e.key === "ArrowDown" ? 0 : usable.length - 1;
      else popIndex = (popIndex + (e.key === "ArrowDown" ? 1 : -1) + usable.length) % usable.length;
      const nextPage = Math.floor(popIndex / PICKER_PAGE_SIZE);
      if (nextPage !== popPage) {
        popPage = nextPage;
        renderPopList();
      } else {
        const previous = pop.querySelector(".avm-row.is-active");
        previous?.classList.remove("is-active");
        previous?.setAttribute("aria-selected", "false");
        const current2 = pop.querySelectorAll(".avm-row")[popIndex % PICKER_PAGE_SIZE];
        current2.classList.add("is-active");
        current2.setAttribute("aria-selected", "true");
        current2.scrollIntoView({ block: "nearest" });
      }
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (usable[popIndex]) pick(usable[popIndex].id);
    } else if (e.key === "Escape") {
      e.preventDefault();
      e.stopPropagation();
      closePop(true);
    }
  }
  var watchedRoots = /* @__PURE__ */ new WeakSet();
  function watchShadowRoot(el) {
    for (let root2 = shadowRootOf(el); root2; root2 = shadowRootOf(root2.host)) {
      if (watchedRoots.has(root2)) continue;
      watchedRoots.add(root2);
      knownRoots.add(root2);
      root2.addEventListener("change", onChange, true);
      root2.addEventListener("focusin", onFocusIn, true);
      root2.addEventListener("focusout", onFocusOut, true);
    }
  }
  var seenEvents = /* @__PURE__ */ new WeakSet();
  var firstTime = (e) => !seenEvents.has(e) && !!seenEvents.add(e);
  function onFocusIn(e) {
    if (!firstTime(e)) return;
    const el = eventTarget(e);
    if (el?.nodeType !== 1 || el.closest(".avm-root")) return;
    watchShadowRoot(el);
    const kind = classifyElement(el);
    if (!kind) {
      hidePill();
      closePop(false);
      if (phoneFrame(el)) {
        target = null;
        emit2();
      }
      return;
    }
    if (target?.el !== el) closePop(false);
    const urlField = kind === KIND.KEY ? findPartner(el, KIND.URL) : null;
    target = { el, kind, anchor: urlField || el };
    rememberField(el);
    showPill();
    emit2();
    if (/已保存/.test(phoneFields(el)?.key?.placeholder || "")) return;
    try {
      autoBind(el, kind);
    } catch (err) {
      console.warn("[API Vault] auto-binding failed", err);
    }
    const refresh = store.options.autoSync ? refreshStale(el, kind) : Promise.resolve();
    refresh.catch((err) => console.warn("[API Vault] refreshing bound field failed", err)).then(() => maybeAutoFill(el)).catch((err) => console.warn("[API Vault] auto-fill failed", err));
  }
  function onFocusOut(e) {
    if (e && !firstTime(e)) return;
    setTimeout(() => {
      const a = deepActiveElement();
      if (a === target?.el || a?.closest?.(".avm-root")) return;
      if (Date.now() - pressAt < 800 || pop?.isConnected) return;
      hidePill();
    }, 0);
  }
  async function maybeAutoFill(el) {
    if (!store.options.autoFillBound || el.value.trim()) return;
    const b = fieldBinding(el);
    const p = b && store.get(b.profileId);
    if (p) await fillProfile(p, el, { quiet: true, keepFilled: true });
  }
  function autoBind(el, kind) {
    const { key, url, partner } = readPair(el, kind);
    if (key.length < 8 || UUID2.test(key)) return false;
    const p = findProfileByPair(store.profiles, key, url);
    if (!p) return false;
    const pairs = [[el, kind]];
    if (partner) pairs.push([partner, other(kind)]);
    const fresh = pairs.filter(([f]) => {
      const fp = fingerprint(f);
      return fp && store.binding(fp)?.profileId !== p.id;
    }).map(([f, k]) => bindingEntry(f, k, p.id)).filter(Boolean);
    if (fresh.length) {
      store.bindMany(fresh);
      linkSoon(p.id);
    }
    return true;
  }
  function onChange(e) {
    if (!firstTime(e) || filling) return;
    const el = eventTarget(e);
    if (el?.nodeType !== 1 || el.closest(".avm-root")) return;
    const kind = classifyElement(el);
    if (!kind) return;
    if (autoBind(el, kind) || !captureEnabled()) return;
    const { key, url, partner } = readPair(el, kind);
    if (stKeySlot(kind === KIND.KEY ? el : partner) || ST_PROXY_FIELDS.has(el.id)) return;
    if (key.length < 8 || UUID2.test(key) || /\s/.test(key) || /^[*•]+.{0,4}$/.test(key)) return;
    const scope = scopeTitle(el);
    const name = guessName(url, scope);
    offerCaptures([{ name, source: scope || "当前输入框", url, key, saveField() {
      if (findProfileByPair(store.profiles, key, url)) return false;
      const current2 = el.isConnected && readPair(el, kind);
      if (current2 && current2.key === key && current2.url === url) return !!captureFrom(el);
      const p = store.upsert({ name, url, key, tags: [] });
      linkSoon(p.id);
      return true;
    } }]);
  }
  function onPointerDown(e) {
    const t = eventTarget(e);
    if (t instanceof Element) {
      watchShadowRoot(t);
      noteOpener(t);
    }
    if (!pop?.isConnected) return;
    if (t.closest?.(".avm-pop, .avm-pill, .avm-backdrop") || t === target?.el) return;
    closePop(false);
  }
  function onKeyDown(e) {
    if (!e.altKey || e.ctrlKey || e.metaKey || e.code !== "KeyK") return;
    e.preventDefault();
    const inField = currentTarget() && (deepActiveElement() === target.el || pop?.isConnected);
    if (inField) togglePop();
    else openPanel();
  }
  function initFill(opts = {}) {
    openPanel = opts.openPanel || openPanel;
    const cap = { capture: true, signal: hostSignal };
    const sig = { signal: hostSignal };
    document.addEventListener("focusin", onFocusIn, cap);
    document.addEventListener("focusout", onFocusOut, cap);
    document.addEventListener("change", onChange, cap);
    document.addEventListener("pointerdown", onPointerDown, cap);
    document.addEventListener("keydown", onKeyDown, cap);
    document.addEventListener("scroll", schedule, cap);
    window.addEventListener("resize", schedule, sig);
    window.visualViewport?.addEventListener("resize", schedule, sig);
    window.visualViewport?.addEventListener("scroll", schedule, sig);
    onCleanup(() => {
      clearTimeout(rescueTimer);
      closePop(false);
      hidePill();
      pill?.remove();
      pop?.remove();
      backdrop?.remove();
      originProbe?.remove();
    });
    const clearPhone = (doc2) => {
      if (target?.el.ownerDocument !== doc2) return;
      clearTimeout(rescueTimer);
      closePop(false);
      hidePill();
      target = null;
      emit2();
    };
    watchPhone({
      focusin: onFocusIn,
      focusout: onFocusOut,
      change: onChange,
      pointerdown: onPointerDown,
      keydown: onKeyDown,
      scroll: schedule
    }, (doc2) => {
      if (target?.el.ownerDocument !== doc2) return;
      if (!currentTarget()) clearPhone(doc2);
      else if (pillShown || pop?.isConnected) schedule();
    }, clearPhone);
    store.onChange(() => {
      if (pillShown) updatePill();
      if (pop?.isConnected) renderPopList();
    });
  }

  // src/update.js
  var REPO_OWNER = "cone97218-alt";
  var REPO_NAME = "STAPI";
  var REPO = `${REPO_OWNER}/${REPO_NAME}`;
  var BRANCH = "main";
  var BUNDLE_PATH = "dist/stapi.bundle.js";
  var VERSION_PATH = "dist/version.json";
  var IDB_NAME2 = "stapi_db";
  var IDB_STORE2 = "kv";
  var KEY_CODE = "loader_bundle_code";
  var KEY_HASH = "loader_bundle_hash";
  var LS_HASH_KEY = "stapi_loader_hash";
  var META = typeof globalThis !== "undefined" && globalThis.__STAPI_META__ || {
    version: "1.0.0",
    buildHash: "dev",
    buildTime: ""
  };
  var state = {
    local: META.version || "1.0.0",
    buildHash: META.buildHash || "dev",
    remote: "",
    remoteHash: "",
    updatable: false,
    busy: false,
    checked: false,
    deferred: false,
    error: ""
  };
  var reloadInFlight = false;
  var listeners4 = /* @__PURE__ */ new Set();
  function emit3() {
    for (const fn of listeners4) {
      try {
        fn();
      } catch {
      }
    }
  }
  function openDB2() {
    return new Promise((resolve, reject) => {
      try {
        const idb = host.indexedDB || window.indexedDB;
        if (!idb) return reject(new Error("IndexedDB unavailable"));
        const req = idb.open(IDB_NAME2, 1);
        req.onupgradeneeded = () => {
          if (!req.result.objectStoreNames.contains(IDB_STORE2)) {
            req.result.createObjectStore(IDB_STORE2);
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
      const db = await openDB2();
      await new Promise((resolve, reject) => {
        const tx = db.transaction(IDB_STORE2, "readwrite");
        tx.objectStore(IDB_STORE2).put(val, key);
        tx.oncomplete = () => resolve();
        tx.onerror = () => reject(tx.error);
      });
    } catch {
    }
  }
  function fetchText(url, timeoutMs = 6500) {
    return new Promise((resolve, reject) => {
      let done = false;
      const timer2 = host.setTimeout(() => {
        if (done) return;
        done = true;
        reject(new Error("请求超时"));
      }, timeoutMs);
      host.fetch(url, { cache: "no-store" }).then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.text();
      }).then((text) => {
        if (done) return;
        done = true;
        host.clearTimeout(timer2);
        resolve(text);
      }).catch((err) => {
        if (done) return;
        done = true;
        host.clearTimeout(timer2);
        reject(err);
      });
    });
  }
  function firstFulfilled(promises) {
    return new Promise((resolve, reject) => {
      let pending2 = promises.length;
      let firstErr = null;
      if (!pending2) return reject(new Error("empty"));
      promises.forEach((p) => {
        Promise.resolve(p).then(resolve, (err) => {
          if (!firstErr) firstErr = err;
          pending2 -= 1;
          if (pending2 === 0) reject(firstErr || new Error("所有镜像节点均不可用"));
        });
      });
    });
  }
  async function resolveSha() {
    try {
      const raw = await fetchText(`https://api.github.com/repos/${REPO}/commits/${BRANCH}?t=${Date.now()}`, 4e3);
      const json = JSON.parse(raw);
      if (json && typeof json.sha === "string" && json.sha.length >= 7) return json.sha;
    } catch {
    }
    return null;
  }
  function cdnUrls(relPath, ref) {
    const bust = ref === BRANCH ? `?t=${Date.now()}` : "";
    return [
      `https://fastly.jsdelivr.net/gh/${REPO}@${ref}/${relPath}${bust}`,
      `https://gcore.jsdelivr.net/gh/${REPO}@${ref}/${relPath}${bust}`,
      `https://testingcf.jsdelivr.net/gh/${REPO}@${ref}/${relPath}${bust}`,
      `https://cdn.jsdelivr.net/gh/${REPO}@${ref}/${relPath}${bust}`,
      `https://raw.githubusercontent.com/${REPO}/${ref}/${relPath}${bust}`
    ];
  }
  async function fetchRemote(relPath, sha) {
    if (sha) {
      return firstFulfilled(cdnUrls(relPath, sha).map((u) => fetchText(u, 6500)));
    }
    try {
      return await fetchText(
        `https://raw.githubusercontent.com/${REPO}/${BRANCH}/${relPath}?t=${Date.now()}`,
        4500
      );
    } catch {
      host.fetch(`https://purge.jsdelivr.net/gh/${REPO}@${BRANCH}/${relPath}`).catch(() => {
      });
      return firstFulfilled(cdnUrls(relPath, BRANCH).slice(0, 4).map((u) => fetchText(u, 6500)));
    }
  }
  function bundleBuildHash(code) {
    const head = String(code || "").slice(0, 320);
    const m = /STAPI Bundle[^\n]*\|\s*build\s+([0-9a-f]{6,40})/i.exec(head);
    return m ? m[1].toLowerCase() : "";
  }
  function updateState() {
    return { ...state };
  }
  function onUpdateState(fn) {
    listeners4.add(fn);
    return () => listeners4.delete(fn);
  }
  function updateBadges() {
    const item = host.document.getElementById("avm_menu_entry");
    if (item) item.classList.toggle("is-updatable", !!state.updatable);
  }
  function initUpdates() {
    host.setTimeout(() => {
      checkForUpdates({ silent: true }).catch(() => {
      });
    }, 3500);
  }
  async function checkForUpdates({ silent = false } = {}) {
    if (state.busy) return updateState();
    state = { ...state, busy: true, error: "" };
    emit3();
    try {
      const sha = await resolveSha();
      const verRaw = await fetchRemote(VERSION_PATH, sha);
      const ver = JSON.parse(verRaw);
      const remoteHash = String(ver?.buildHash || "").toLowerCase();
      const remoteVer = String(ver?.version || "");
      const localHash = String(state.buildHash || "").toLowerCase();
      const updatable = !!(remoteHash && localHash && localHash !== "dev" && remoteHash !== localHash);
      state = {
        ...state,
        busy: false,
        checked: true,
        deferred: false,
        remote: remoteVer ? `${remoteVer}+${remoteHash.slice(0, 7)}` : remoteHash.slice(0, 7),
        remoteHash,
        updatable,
        error: ""
      };
      updateBadges();
      emit3();
      return updateState();
    } catch (err) {
      state = {
        ...state,
        busy: false,
        checked: !silent,
        deferred: silent,
        error: silent ? "" : err?.message || String(err)
      };
      emit3();
      return updateState();
    }
  }
  async function reloadNow({ silentIfSame = false } = {}) {
    if (reloadInFlight) return false;
    reloadInFlight = true;
    state = { ...state, busy: true, error: "" };
    emit3();
    try {
      const sha = await resolveSha();
      const verRaw = await fetchRemote(VERSION_PATH, sha);
      const ver = JSON.parse(verRaw);
      const remoteHash = String(ver?.buildHash || "").toLowerCase();
      const localHash = String(state.buildHash || "").toLowerCase();
      if (silentIfSame && remoteHash && localHash && remoteHash === localHash) {
        state = { ...state, busy: false, checked: true, updatable: false, remoteHash };
        emit3();
        return false;
      }
      const code = await fetchRemote(BUNDLE_PATH, sha);
      if (!code || code.length < 200 || !code.includes("STAPI Bundle")) {
        throw new Error("远端脚本内容异常");
      }
      const actualHash = bundleBuildHash(code);
      if (remoteHash && actualHash && actualHash !== remoteHash) {
        throw new Error(`版本校验不一致 (${actualHash} ≠ ${remoteHash})`);
      }
      const finalHash = actualHash || remoteHash;
      const prevHash = localHash;
      const wasOpen = !!host[RUNTIME_KEY]?.getState?.()?.wasOpen;
      idbSet(KEY_CODE, code).catch(() => {
      });
      idbSet(KEY_HASH, finalHash).catch(() => {
      });
      try {
        host.localStorage?.setItem(LS_HASH_KEY, finalHash);
      } catch {
      }
      host.__STAPI_RESTORE_OPEN__ = wasOpen;
      const fn = new Function(code);
      fn();
      if (prevHash && finalHash && prevHash !== finalHash) {
        host.toastr?.success?.(`热更新完成：${prevHash.slice(0, 7)} → ${finalHash.slice(0, 7)}`, "STAPI", { timeOut: 2600 });
      } else {
        host.toastr?.success?.(`已重新加载最新版本 (${finalHash.slice(0, 7) || state.local})`, "STAPI", { timeOut: 2e3 });
      }
      return true;
    } catch (err) {
      const msg = err?.message || String(err);
      state = { ...state, busy: false, error: msg };
      emit3();
      host.toastr?.error?.(`热更新失败：${msg}`, "STAPI");
      return false;
    } finally {
      reloadInFlight = false;
    }
  }
  async function runUpdate() {
    return reloadNow({ silentIfSame: false });
  }
  function showChangelog() {
    const url = `https://github.com/${REPO}/commits/${BRANCH}`;
    try {
      host.open(url, "_blank", "noopener");
    } catch {
    }
  }

  // src/panel.js
  var TITLE2 = "STAPI";
  var THEMES = [
    ["light", "莫兰迪白", "sun", ["#f5f4f1", "#5c6f84", "#6d8474"]],
    ["dark", "曜石炭黑", "moon", ["#121316", "#8fa3b8", "#8fa696"]],
    ["auto", "跟随酒馆", "wand-magic-sparkles", ["#2b2e3b", "#8fa3b8", "#c4ab8c"]],
    ["sage", "苔原雾绿", "leaf", ["#eef2ee", "#526e5e", "#7d9485"]],
    ["rose", "枯木玫瑰", "feather", ["#f6f1f1", "#9c6d74", "#b89499"]],
    ["latte", "燕麦拿铁", "mug-hot", ["#f4efe8", "#8c6d53", "#b59d84"]],
    ["midnight", "午夜松烟", "tree", ["#101715", "#84a994", "#5f7d6c"]],
    ["plum", "暮色烟紫", "sparkles", ["#151219", "#a996b8", "#847494"]]
  ];
  var normalizeTheme = (value) => THEMES.some(([name]) => name === value) ? value : "light";
  function applyTheme() {
    document.documentElement.dataset.avmTheme = normalizeTheme(store.options.theme);
  }
  function readJsonStorage(key) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  }
  var RUNTIME_FALLBACK_PROBES = [
    {
      id: "baibai-image",
      name: "柏宝绘",
      desc: "自动配图 · 漫画分镜 · 角色侧写",
      icon: "fa-palette",
      order: 10,
      detect: () => !!(window.STBaiBaiImage || document.getElementById("bbi-root")),
      getRoute: () => {
        const s = ctx7?.extensionSettings?.baibai_image;
        return {
          profileId: String(s?.assignments?.tagGen || "").trim(),
          model: String(s?.stApiParams?.model || "").trim()
        };
      }
    },
    {
      id: "baibai-album",
      name: "柏宝绘相册",
      desc: "画卷分镜 · 留声文稿",
      icon: "fa-images",
      order: 20,
      detect: () => !!(window.STBaiBaiAlbum || document.getElementById("st-baibai-album-root")),
      getRoute: () => {
        const s = readJsonStorage("bba:settings:v2");
        return {
          profileId: String(s?.stApiProfileId || "").trim(),
          model: String(s?.stApiModel || "").trim()
        };
      }
    },
    {
      id: "duanping",
      name: "晋江段评",
      desc: "楼层弹幕 · 读者段评",
      icon: "fa-comments",
      order: 30,
      detect: () => !!(window.__DUANPING__ || window[/* @__PURE__ */ Symbol.for("duanping-runtime")]),
      getRoute: () => {
        const s = ctx7?.extensionSettings?.rainday_paragraph_comments_settings_v1;
        return {
          profileId: String(s?.channelKey || "").trim(),
          model: String(s?.model || "").trim()
        };
      }
    },
    {
      id: "calendar",
      name: "剧情日历",
      desc: "节日 · 日程 · 天气 · 历法推演",
      icon: "fa-calendar-days",
      order: 40,
      detect: () => !!window.STCalendar,
      getRoute: () => {
        const s = readJsonStorage("st_calendar_global_fallback_v1");
        return {
          profileId: String(s?.aiConfig?.channelKey || "").trim(),
          model: String(s?.aiConfig?.model || "").trim()
        };
      }
    },
    {
      id: "language",
      name: "外语学习",
      desc: "语境翻译 · AI 精讲词典",
      icon: "fa-language",
      order: 50,
      detect: () => !!(window.__TAVERN_LANG_INSTANCE__ || document.getElementById("tl-vue-root")),
      getRoute: () => {
        const cfg = window.__TAVERN_LANG_INSTANCE__?.getConfig?.();
        return {
          profileId: String(cfg?.stApi?.profileId || "").trim(),
          model: String(cfg?.stApi?.model || "").trim()
        };
      }
    },
    {
      id: "voice",
      name: "独立语音端",
      desc: "正文配音标注 · AI 挑音色",
      icon: "fa-microphone-lines",
      order: 60,
      detect: () => !!(window.STVoice || document.getElementById("st-voice-root")),
      getRoute: () => {
        const s = readJsonStorage("st-voice:settings:v1");
        return {
          profileId: String(s?.general?.storyApiProfileId || "").trim(),
          model: String(s?.general?.storyApiModel || "").trim()
        };
      }
    }
  ];
  function listRegisteredConsumers() {
    const byId = /* @__PURE__ */ new Map();
    const reg = window.__STAPI_CONSUMERS__;
    if (reg && typeof reg === "object") {
      for (const [key, item] of Object.entries(reg)) {
        if (!item || typeof item !== "object") continue;
        const id = String(item.id || key).trim();
        if (!id) continue;
        byId.set(id, {
          id,
          name: String(item.name || id).trim(),
          desc: String(item.desc || "").trim(),
          icon: String(item.icon || "fa-puzzle-piece").trim(),
          order: Number.isFinite(Number(item.order)) ? Number(item.order) : 50,
          getRoute: typeof item.getRoute === "function" ? item.getRoute : null,
          onRouteChange: typeof item.onRouteChange === "function" ? item.onRouteChange : null
        });
      }
    }
    for (const probeDef of RUNTIME_FALLBACK_PROBES) {
      if (byId.has(probeDef.id)) continue;
      let running = false;
      try {
        running = !!probeDef.detect();
      } catch {
        running = false;
      }
      if (running) {
        byId.set(probeDef.id, {
          id: probeDef.id,
          name: probeDef.name,
          desc: probeDef.desc,
          icon: probeDef.icon,
          order: probeDef.order,
          getRoute: typeof probeDef.getRoute === "function" ? probeDef.getRoute : null,
          onRouteChange: null
        });
      }
    }
    return [...byId.values()].sort((a, b) => a.order - b.order || a.name.localeCompare(b.name, "zh"));
  }
  function notifyConsumerRoute(extId, route) {
    const consumers = listRegisteredConsumers();
    const target2 = consumers.find((c) => c.id === extId);
    if (target2?.onRouteChange) {
      try {
        target2.onRouteChange({ profileId: route.profileId, model: route.model });
      } catch (err) {
        console.warn("[STAPI] consumer onRouteChange failed:", extId, err);
      }
    }
    try {
      window.dispatchEvent(new CustomEvent("stapi:route-changed", {
        detail: { extId, profileId: route.profileId, model: route.model }
      }));
    } catch {
    }
  }
  var ctx7 = null;
  var root = null;
  var view = "list";
  var usageRange = "today";
  var usageModel = "";
  var usageMetricsOpen = false;
  var expandedCards = /* @__PURE__ */ new Set();
  var editId = null;
  var query = "";
  var PAGE_SIZE2 = 40;
  var listPage = 0;
  var reviewCopies = false;
  var tag = "";
  var importState = null;
  var backupBusy = false;
  var backupMessage = "";
  var backupSkipped = [];
  var probeState = null;
  var editorEpoch = 0;
  var queryComposing = false;
  var fabSizeEditing = false;
  var fabRenderPending = false;
  var testing = /* @__PURE__ */ new Set();
  var checkingBalance = /* @__PURE__ */ new Set();
  var armedDelete = null;
  var armTimer = 0;
  var selecting = false;
  var selected = /* @__PURE__ */ new Set();
  var dedupeJob = null;
  async function copy(text, what) {
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const focused = document.activeElement;
      const ta = Object.assign(document.createElement("textarea"), { value: text });
      ta.style.cssText = "position:fixed;opacity:0";
      (root.closest("dialog[open]") || document.body).append(ta);
      let copied = false;
      try {
        ta.focus({ preventScroll: true });
        ta.select();
        copied = document.execCommand("copy");
      } catch {
      } finally {
        ta.remove();
        focused?.focus({ preventScroll: true });
      }
      if (!copied) return toastr.error("复制失败，请在编辑页手动选择并复制", TITLE2);
    }
    toastr.success(`${what}已复制`, TITLE2, { timeOut: 1200 });
  }
  function closeAllDialogs() {
    document.querySelectorAll(".avm-dialog-overlay").forEach((el) => el.remove());
  }
  function openModalDialog({ title, text, input = null, confirmText = "确定", cancelText = "取消", danger = false }) {
    closeAllDialogs();
    return new Promise((resolve) => {
      const overlay = document.createElement("div");
      overlay.className = "avm-root avm-dialog-overlay";
      const stopProp = (e) => e.stopPropagation();
      for (const ev of ["pointerdown", "mousedown", "touchstart", "touchend", "click"]) overlay.addEventListener(ev, stopProp);
      overlay.innerHTML = `
            <div class="avm-dialog-box" role="dialog" aria-modal="true">
                <div class="avm-dialog-title">${esc(title)}</div>
                ${text ? `<div class="avm-dialog-text">${esc(text)}</div>` : ""}
                ${input !== null ? `<input type="text" class="avm-dialog-input" value="${esc(input.value || "")}" placeholder="${esc(input.placeholder || "")}" autocomplete="off" spellcheck="false">` : ""}
                <div class="avm-dialog-actions">
                    <button type="button" class="avm-btn" data-dlg="cancel">${esc(cancelText)}</button>
                    <button type="button" class="avm-btn ${danger ? "is-confirm" : "is-primary"}" data-dlg="ok">${esc(confirmText)}</button>
                </div>
            </div>`;
      let done = false;
      const finish = (val) => {
        if (done) return;
        done = true;
        document.removeEventListener("keydown", onKey, true);
        overlay.style.opacity = "0";
        setTimeout(() => overlay.remove(), 120);
        resolve(val);
      };
      const inputEl = overlay.querySelector(".avm-dialog-input");
      const submit = () => finish(input !== null ? inputEl?.value ?? "" : true);
      const onKey = (e) => {
        if (e.key === "Escape") {
          e.preventDefault();
          e.stopPropagation();
          finish(input !== null ? null : false);
        } else if (e.key === "Enter" && (input !== null || document.activeElement?.closest(".avm-dialog-box"))) {
          e.preventDefault();
          e.stopPropagation();
          submit();
        }
      };
      overlay.addEventListener("click", (e) => {
        if (e.target === overlay || e.target.closest('[data-dlg="cancel"]')) {
          e.preventDefault();
          e.stopPropagation();
          finish(input !== null ? null : false);
        } else if (e.target.closest('[data-dlg="ok"]')) {
          e.preventDefault();
          e.stopPropagation();
          submit();
        }
      });
      document.addEventListener("keydown", onKey, true);
      (root?.closest("dialog[open]") || document.body).append(overlay);
      if (inputEl) {
        inputEl.focus({ preventScroll: true });
        inputEl.select();
      } else overlay.querySelector('[data-dlg="ok"]')?.focus({ preventScroll: true });
    });
  }
  async function confirmDialog(title, text) {
    return !!await openModalDialog({ title, text, confirmText: "确认", cancelText: "取消", danger: /删除|清空/.test(title) });
  }
  function relTime(ts) {
    if (!ts) return "从未使用";
    const s = (Date.now() - ts) / 1e3;
    if (s < 60) return "刚刚用过";
    if (s < 3600) return `${Math.floor(s / 60)} 分钟前用过`;
    if (s < 86400) return `${Math.floor(s / 3600)} 小时前用过`;
    return `${Math.floor(s / 86400)} 天前用过`;
  }
  function healthBadge(p) {
    if (testing.has(p.id)) return '<span class="avm-badge"><i class="fa-solid fa-spinner fa-spin"></i>测试中</span>';
    const h = p.health;
    if (!h) return "";
    const when = relTime(h.at).replace("用过", "测试");
    if (h.ok) {
      return `<span class="avm-badge is-ok" title="${esc(`${when} · ${h.count} 个模型 · ${h.base}`)}"><i class="fa-solid fa-circle-check"></i>${h.ms}ms · ${h.count} 模型</span>`;
    }
    return `<span class="avm-badge is-bad" title="${esc(`${when}：${h.error}`)}"><i class="fa-solid fa-circle-xmark"></i>连接失败</span>`;
  }
  function formatManualBal(mb) {
    if (!mb || !Number.isFinite(mb.amount)) return "";
    if (mb.currency === "CALLS") return `~${Math.round(mb.amount)} 次`;
    const sym = mb.currency === "USD" ? "$" : "¥";
    return `~${sym}${mb.amount.toFixed(2)}`;
  }
  function balanceBadge(p) {
    if (checkingBalance.has(p.id)) return '<span class="avm-badge"><i class="fa-solid fa-spinner fa-spin"></i></span>';
    const b = p.balance;
    const mb = p.manualBalance;
    const isUnlimited = b?.ok && /无限额/.test(b.text || "");
    if (b?.ok && b.text && !isUnlimited) {
      return `<button type="button" class="avm-badge is-balance is-clickable" data-act="wallet-edit" title="${esc(b.detail || "剩余余额（点击管理钱包）")}"><i class="fa-solid fa-wallet"></i>${esc(b.text)}</button>`;
    }
    if (mb && Number.isFinite(mb.amount)) {
      return `<button type="button" class="avm-badge is-balance is-clickable" data-act="wallet-edit" title="手工估算余额（每次聊天自动扣减，点击修改）"><i class="fa-solid fa-wallet"></i>${esc(formatManualBal(mb))}</button>`;
    }
    if (b?.ok && b.text) {
      return `<button type="button" class="avm-badge is-balance is-clickable" data-act="wallet-edit" title="${esc(b.detail || "令牌无限额（点击可填系统令牌查账号钱包或设手工余额）")}"><i class="fa-solid fa-wallet"></i>${esc(b.text)}</button>`;
    }
    if (b && !b.ok) {
      return `<button type="button" class="avm-badge is-muted is-clickable" data-act="wallet-edit" title="${esc(b.reason || "不支持自动查额，点击设置手工余额")}"><i class="fa-solid fa-wallet"></i>设余额</button>`;
    }
    return "";
  }
  function openWalletDialog(p) {
    closeAllDialogs();
    return new Promise((resolve) => {
      const mb = p.manualBalance || {};
      const cur = ["USD", "CNY", "CALLS"].includes(mb.currency) ? mb.currency : "CNY";
      const overlay = document.createElement("div");
      overlay.className = "avm-root avm-dialog-overlay";
      const stopProp = (e) => e.stopPropagation();
      for (const ev of ["pointerdown", "mousedown", "touchstart", "touchend", "click"]) overlay.addEventListener(ev, stopProp);
      overlay.innerHTML = `
            <div class="avm-dialog-box avm-wallet-box" role="dialog" aria-modal="true">
                <div class="avm-dialog-title">渠道钱包 · ${esc(p.name)}</div>
                <div class="avm-wallet-form">
                    <div class="avm-wallet-row">
                        <label class="avm-label" style="flex:1">手工余额 / 剩余次数
                            <input type="text" inputmode="decimal" class="avm-dialog-input" data-w="amount" value="${mb.amount != null ? esc(String(mb.amount)) : ""}" placeholder="如 50 或 200">
                        </label>
                        <label class="avm-label" style="width:128px">计费单位
                            <div class="avm-wallet-cur is-3">
                                <button type="button" class="avm-cur-btn${cur === "CNY" ? " is-on" : ""}" data-cur="CNY">¥</button>
                                <button type="button" class="avm-cur-btn${cur === "USD" ? " is-on" : ""}" data-cur="USD">$</button>
                                <button type="button" class="avm-cur-btn${cur === "CALLS" ? " is-on" : ""}" data-cur="CALLS">次</button>
                            </div>
                        </label>
                    </div>
                    <div class="avm-wallet-row">
                        <label class="avm-label" style="flex:1">默认输入价 (/1M)
                            <input type="text" inputmode="decimal" class="avm-dialog-input" data-w="inPrice" value="${mb.inputPrice != null ? esc(String(mb.inputPrice)) : ""}" placeholder="留空按内置价">
                        </label>
                        <label class="avm-label" style="flex:1">默认输出价 (/1M)
                            <input type="text" inputmode="decimal" class="avm-dialog-input" data-w="outPrice" value="${mb.outputPrice != null ? esc(String(mb.outputPrice)) : ""}" placeholder="留空按内置价">
                        </label>
                    </div>
                    <label class="avm-label">按模型分价（可选，格式：模型关键字:输入/输出）
                        <input type="text" class="avm-dialog-input" data-w="modelPrices" value="${esc(mb.modelPrices || "")}" placeholder="如 sonnet:3/15, flash:0.15/0.6, r1:4/16">
                    </label>
                    <div class="avm-wallet-row">
                        <label class="avm-label" style="width:104px">New-Api-User
                            <input type="text" class="avm-dialog-input" data-w="newApiUser" value="${esc(mb.newApiUser || "")}" placeholder="用户 ID">
                        </label>
                        <label class="avm-label" style="flex:1">系统访问令牌（查账号真余额）
                            <input type="text" class="avm-dialog-input" data-w="systemToken" value="${esc(mb.systemToken || "")}" placeholder="个人设置里的 Access Token">
                        </label>
                    </div>
                </div>
                <div class="avm-dialog-actions">
                    ${p.manualBalance ? '<button type="button" class="avm-btn is-danger" data-dlg="clear" style="margin-right:auto">清除</button>' : ""}
                    <button type="button" class="avm-btn" data-dlg="cancel">取消</button>
                    <button type="button" class="avm-btn is-primary" data-dlg="ok">保存</button>
                </div>
            </div>`;
      let selectedCur = cur;
      let done = false;
      const finish = (val) => {
        if (done) return;
        done = true;
        document.removeEventListener("keydown", onKey, true);
        overlay.style.opacity = "0";
        setTimeout(() => overlay.remove(), 120);
        resolve(val);
      };
      const onKey = (e) => {
        if (e.key === "Escape") {
          e.preventDefault();
          e.stopPropagation();
          finish(null);
        }
      };
      overlay.addEventListener("click", (e) => {
        const curBtn = e.target.closest("[data-cur]");
        if (curBtn) {
          e.preventDefault();
          e.stopPropagation();
          selectedCur = curBtn.dataset.cur;
          overlay.querySelectorAll("[data-cur]").forEach((b) => b.classList.toggle("is-on", b === curBtn));
          return;
        }
        if (e.target === overlay || e.target.closest('[data-dlg="cancel"]')) {
          e.preventDefault();
          e.stopPropagation();
          return finish(null);
        }
        if (e.target.closest('[data-dlg="clear"]')) {
          e.preventDefault();
          e.stopPropagation();
          return finish({ clear: true });
        }
        if (e.target.closest('[data-dlg="ok"]')) {
          e.preventDefault();
          e.stopPropagation();
          const rawAmt = overlay.querySelector('[data-w="amount"]').value.trim();
          const rawIn = overlay.querySelector('[data-w="inPrice"]').value.trim();
          const rawOut = overlay.querySelector('[data-w="outPrice"]').value.trim();
          const modelPrices = overlay.querySelector('[data-w="modelPrices"]').value.trim();
          const newApiUser = overlay.querySelector('[data-w="newApiUser"]').value.trim();
          const systemToken = overlay.querySelector('[data-w="systemToken"]').value.trim();
          const amt = rawAmt === "" ? null : parseFloat(rawAmt);
          const inP = rawIn === "" ? null : parseFloat(rawIn);
          const outP = rawOut === "" ? null : parseFloat(rawOut);
          return finish({
            amount: Number.isFinite(amt) ? amt : null,
            currency: selectedCur,
            inputPrice: Number.isFinite(inP) ? inP : null,
            outputPrice: Number.isFinite(outP) ? outP : null,
            modelPrices,
            newApiUser,
            systemToken
          });
        }
      });
      document.addEventListener("keydown", onKey, true);
      (root?.closest("dialog[open]") || document.body).append(overlay);
      overlay.querySelector('[data-w="amount"]')?.focus({ preventScroll: true });
    });
  }
  function activeTitle(p) {
    if (p.proxyRef && !p.proxyMissing && !(p.stRef && !p.stMissing)) return `酒馆当前选中的代理预设是「${p.proxyRef.name}」`;
    return `酒馆「${st.providerName(p.stRef?.key)}」当前正在用这个密钥`;
  }
  function allTags() {
    return tagList(store.profiles);
  }
  function activeTag() {
    return store.options.tagBar && allTags().includes(tag) ? tag : "";
  }
  function shownProfiles() {
    const t = activeTag();
    let profiles = store.profiles;
    if (reviewCopies) {
      const groups = /* @__PURE__ */ new Map();
      for (const p of profiles) {
        if (!p.key && !(p.stRef && p.keyHint)) continue;
        const id = JSON.stringify([p.stRef?.key || "", urlIdentity(p.url), p.key ? "raw" : "mask", p.key || p.keyHint]);
        if (!groups.has(id)) groups.set(id, []);
        groups.get(id).push(p);
      }
      profiles = [...groups.values()].filter((g) => g.length > 1).flat();
    }
    const found = searchProfiles(profiles, query);
    const list = reviewCopies ? found : sortProfiles(found, store.options.sort, store.options.order);
    return t ? list.filter((p) => p.tags.includes(t)) : list;
  }
  function lastPage(n) {
    return Math.max(0, Math.ceil(n / PAGE_SIZE2) - 1);
  }
  function pageControls(page2, n) {
    const last = lastPage(n);
    if (!last) return "";
    return `<nav class="avm-pages" aria-label="列表翻页">
        <button type="button" class="avm-btn" data-act="prev-page" ${page2 ? "" : "disabled"}>上一页</button>
        <span>${page2 + 1} / ${last + 1}</span>
        <button type="button" class="avm-btn" data-act="next-page" ${page2 < last ? "" : "disabled"}>下一页</button></nav>`;
  }
  function card(p, bindings) {
    const out = store.isOutOfSync(p);
    const synced = p.stRef && !out;
    const keyText = maskKey(p.key) || (p.keyHint ? `${p.keyHint}` : "");
    const active = isActiveInST(p);
    const compactMode = store.options.cardMode === "compact";
    const isExpanded = expandedCards.has(p.id);
    if (compactMode && !isExpanded && !selecting) {
      const bal = balanceBadge(p);
      return `<article class="avm-card avm-card-compact${active ? " is-active" : ""}" data-id="${esc(p.id)}">
            <div class="avm-compact-row">
                <button type="button" class="avm-compact-main" data-act="toggle-expand" title="点击展开详情">
                    <span class="avm-compact-dot${active ? " is-on" : ""}" aria-hidden="true"></span>
                    <span class="avm-compact-name">${esc(p.name)}</span>
                </button>
                ${bal}
                <div class="avm-compact-actions">
                    <button type="button" class="avm-icon-btn" data-act="sync" ${(p.key || p.stRef && !p.stMissing || p.proxyRef && !p.proxyMissing) && !active ? "" : "disabled"} title="${active ? "当前使用中" : "用于酒馆"}" aria-label="用于酒馆"><i class="fa-solid fa-${active ? "bolt" : "plug"}"></i></button>
                    <button type="button" class="avm-icon-btn" data-act="edit" title="编辑" aria-label="编辑 ${esc(p.name)}"><i class="fa-solid fa-pen"></i></button>
                    <button type="button" class="avm-icon-btn" data-act="toggle-expand" title="展开详情" aria-label="展开 ${esc(p.name)}"><i class="fa-solid fa-chevron-down"></i></button>
                </div>
            </div>
        </article>`;
    }
    const hasExtraParams = !!(p.includeBody?.trim() || p.excludeBody?.trim() || p.includeHeaders?.trim());
    const badges = [
      balanceBadge(p),
      healthBadge(p),
      active ? `<span class="avm-badge is-accent" title="${esc(activeTitle(p))}"><i class="fa-solid fa-bolt"></i>酒馆在用</span>` : "",
      p.toolCalling === false ? '<span class="avm-badge is-warn" title="已标记不支持工具调用，上下文转工具脚本将自动跳过"><i class="fa-solid fa-wrench"></i>无工具调用</span>' : "",
      hasExtraParams ? '<span class="avm-badge" title="已配置附加参数，切到此配置时会自动同步到酒馆"><i class="fa-solid fa-sliders"></i>附加参数</span>' : "",
      p.proxyRef && !p.proxyMissing ? `<span class="avm-badge is-ok" title="${esc(`酒馆的反向代理预设「${p.proxyRef.name}」，在这里改了会同步回去`)}"><i class="fa-solid fa-route"></i>代理预设</span>` : "",
      p.proxyMissing ? '<span class="avm-badge is-warn" title="酒馆里这个代理预设已被删除"><i class="fa-solid fa-unlink"></i>预设已删除</span>' : "",
      p.stMissing ? '<span class="avm-badge is-warn" title="酒馆里这条密钥已被删除，点「用于酒馆」可以重新写入"><i class="fa-solid fa-unlink"></i>酒馆已删除</span>' : "",
      p.extRefs.length ? `<span class="avm-badge" title="${esc(`同步到：${[...new Set(p.extRefs.map((r) => r.source))].join("、")}`)}"><i class="fa-solid fa-puzzle-piece"></i>${p.extRefs.length} 个扩展</span>` : "",
      synced && !active && !p.stMissing ? `<span class="avm-badge is-ok" title="已存进酒馆：${esc(st.providerName(p.stRef.key))}"><i class="fa-solid fa-link"></i>酒馆</span>` : "",
      out ? '<span class="avm-badge is-warn" title="密钥改过，酒馆里还是旧的"><i class="fa-solid fa-rotate"></i>待同步</span>' : "",
      !p.key && p.stRef ? '<span class="avm-badge" title="酒馆只给了掩码，只能在酒馆内切换使用"><i class="fa-solid fa-lock"></i>仅酒馆</span>' : "",
      bindings.length ? `<span class="avm-badge" title="${esc(bindings.map(([, b]) => b.place?.plugin || b.scope || b.label).filter(Boolean).join("、"))}"><i class="fa-solid fa-thumbtack"></i>${bindings.length} 处</span>` : ""
    ].join("");
    const picked = selecting && selected.has(p.id);
    return `<article class="avm-card${active ? " is-active" : ""}${selecting ? " is-selecting" : ""}${picked ? " is-picked" : ""}" data-id="${esc(p.id)}">
        <div class="avm-card-head">
            ${selecting ? `<input type="checkbox" class="avm-card-check" data-role="select" ${picked ? "checked" : ""} aria-label="选择 ${esc(p.name)}">` : ""}
            <span class="avm-avatar" style="--c:${colorFor(p.name)}">${esc(initials(p.name))}</span>
            <div class="avm-card-title">
                <div class="avm-card-name">${esc(p.name)}</div>
                <div class="avm-card-host">${esc(hostOf(p.url) || "未填地址")}${p.model ? ` · ${esc(p.model)}` : ""}</div>
                ${reviewCopies ? `<small>记录 ID · ${esc(p.stRef?.id || p.id)}</small>` : ""}
            </div>
            ${selecting ? "" : `${compactMode ? '<button type="button" class="avm-icon-btn" data-act="toggle-expand" title="收起" aria-label="收起"><i class="fa-solid fa-chevron-up"></i></button>' : ""}${!reviewCopies && normalizeSort(store.options.sort) === "custom" ? `<span class="avm-move">
                <button type="button" class="avm-icon-btn" data-act="move-up" title="上移" aria-label="上移 ${esc(p.name)}"><i class="fa-solid fa-chevron-up"></i></button>
                <button type="button" class="avm-icon-btn" data-act="move-down" title="下移" aria-label="下移 ${esc(p.name)}"><i class="fa-solid fa-chevron-down"></i></button>
            </span>` : ""}
            <button type="button" class="avm-icon-btn" data-act="edit" title="编辑" aria-label="编辑 ${esc(p.name)}"><i class="fa-solid fa-pen"></i></button>
            ${armedDelete === p.id ? `<button type="button" class="avm-btn is-confirm" data-act="card-delete" title="再点一次删除" aria-label="确认删除 ${esc(p.name)}"><i class="fa-solid fa-trash"></i>确认删除</button>` : `<button type="button" class="avm-icon-btn is-danger" data-act="card-delete" title="删除" aria-label="删除 ${esc(p.name)}"><i class="fa-solid fa-trash"></i></button>`}`}
        </div>
        <div class="avm-card-fields">
            <button type="button" class="avm-field" data-act="copy-url" ${p.url ? "" : "disabled"} title="复制地址">
                <i class="fa-solid fa-globe"></i><span>${esc(p.url || "—")}</span><i class="fa-regular fa-copy avm-field-copy"></i>
            </button>
            <button type="button" class="avm-field" data-act="copy-key" ${keyText ? "" : "disabled"} title="复制密钥">
                <i class="fa-solid fa-key"></i><span class="avm-mono">${esc(keyText || "—")}</span><i class="fa-regular fa-copy avm-field-copy"></i>
            </button>
        </div>
        ${badges || p.tags.length ? `<div class="avm-card-meta">${badges}${p.tags.map((x) => `<span class="avm-tag">#${esc(x)}</span>`).join("")}</div>` : ""}
        <div class="avm-card-actions">
            <button type="button" class="avm-btn is-primary" data-act="sync" ${(p.key || p.stRef && !p.stMissing || p.proxyRef && !p.proxyMissing) && !active ? "" : "disabled"} title="${active ? "酒馆已经在用这个配置" : "按此配置的「在酒馆里怎么用」设置启用"}">
                <i class="fa-solid fa-plug"></i>${active ? "使用中" : "用于酒馆"}
            </button>
            <button type="button" class="avm-icon-btn" data-act="test" ${testing.has(p.id) ? "disabled" : ""} title="测试连接并获取模型列表" aria-label="测试 ${esc(p.name)} 的连接">
                <i class="fa-solid fa-stethoscope"></i>
            </button>
            <button type="button" class="avm-icon-btn" data-act="balance" ${checkingBalance.has(p.id) ? "disabled" : ""} title="查询该渠道剩余余额" aria-label="查询 ${esc(p.name)} 的余额">
                <i class="fa-solid fa-wallet"></i>
            </button>
            <span class="avm-card-used">${relTime(p.usedAt)}</span>
        </div>
    </article>`;
  }
  function testSection(p) {
    const s = probeState;
    const h = !s && p?.health;
    let status = '<div class="avm-test-status"><span class="avm-dot"></span>未连接</div>';
    if (s?.busy) status = '<div class="avm-test-status"><i class="fa-solid fa-spinner fa-spin"></i>正在连接…</div>';
    else if (s?.dirty) status = '<div class="avm-test-status"><span class="avm-dot"></span>配置已更改，尚未测试</div>';
    else if (s) status = `<div class="avm-test-status ${s.ok ? "is-ok" : "is-bad"}"><span class="avm-dot"></span>${esc(s.text)}</div>`;
    else if (h) status = `<div class="avm-test-status ${h.ok ? "is-ok" : "is-bad"}"><span class="avm-dot"></span>${esc(h.ok ? `有效 · ${h.ms}ms · ${h.count} 个模型（${relTime(h.at).replace("用过", "测试")}）` : `无效 · ${h.error}`)}</div>`;
    return `<div class="avm-test">
        <div class="avm-test-head">
            <button type="button" class="avm-btn" data-act="probe" ${s?.busy ? "disabled" : ""} title="测试连接并拉取模型列表">
                <i class="fa-solid fa-plug-circle-check"></i>连接
            </button>
            ${status}
        </div>
    </div>`;
  }
  function customSelectHtml({ id, name, role, value, options, compact = false, disabled = false, icon = "" }) {
    const flat = [];
    for (const opt of options) {
      if (opt.group) flat.push(...opt.items);
      else flat.push(opt);
    }
    const current2 = flat.find((o) => o.value === value) || flat[0] || { value: "", label: "" };
    const menuItems = options.map((opt) => {
      if (opt.group) {
        return `<div class="avm-select-group">${esc(opt.group)}</div>` + opt.items.map((it) => `<button type="button" class="avm-select-opt${it.value === current2.value ? " is-selected" : ""}" data-select-opt="${esc(it.value)}" role="option" aria-selected="${it.value === current2.value}"><span>${esc(it.label)}</span>${it.value === current2.value ? '<i class="fa-solid fa-check"></i>' : ""}</button>`).join("");
      }
      return `<button type="button" class="avm-select-opt${opt.value === current2.value ? " is-selected" : ""}" data-select-opt="${esc(opt.value)}" role="option" aria-selected="${opt.value === current2.value}"><span>${esc(opt.label)}</span>${opt.value === current2.value ? '<i class="fa-solid fa-check"></i>' : ""}</button>`;
    }).join("");
    return `<div class="avm-select-wrap${compact ? " is-compact" : ""}${disabled ? " is-disabled" : ""}" data-select-id="${esc(id)}">
        ${name ? `<input type="hidden" name="${esc(name)}" value="${esc(current2.value)}">` : ""}
        <button type="button" class="avm-select-trigger" data-act="select-toggle" data-select-role="${esc(role || "")}" ${disabled ? "disabled" : ""} aria-haspopup="listbox" aria-expanded="false">
            ${icon ? `<i class="fa-solid fa-${icon} avm-select-lead" aria-hidden="true"></i>` : ""}
            <span class="avm-select-val">${esc(current2.label)}</span>
            <i class="fa-solid fa-chevron-down avm-select-caret" aria-hidden="true"></i>
        </button>
        <div class="avm-select-menu" role="listbox" hidden>${menuItems}</div>
    </div>`;
  }
  function closeAllSelects(except = null) {
    root?.querySelectorAll(".avm-select-wrap.is-open").forEach((wrap) => {
      if (wrap === except) return;
      wrap.classList.remove("is-open");
      wrap.querySelector(".avm-select-trigger")?.setAttribute("aria-expanded", "false");
      const menu = wrap.querySelector(".avm-select-menu");
      if (menu) menu.hidden = true;
    });
  }
  function listView() {
    const list = shownProfiles();
    listPage = Math.min(listPage, lastPage(list.length));
    const page2 = list.slice(listPage * PAGE_SIZE2, (listPage + 1) * PAGE_SIZE2);
    const pageBindings = new Map(page2.map((p) => [p.id, []]));
    for (const entry of Object.entries(store.settings.bindings)) pageBindings.get(entry[1].profileId)?.push(entry);
    const empty = store.profiles.length ? '<div class="avm-empty"><i class="fa-solid fa-magnifying-glass"></i><p>没有匹配的配置</p></div>' : `<div class="avm-empty">
            <i class="fa-solid fa-box-open"></i>
            <p>还没有任何 API 配置</p>
            <p class="avm-hint">点「一键扫描」看看酒馆和其他插件里已经存了哪些，想要哪个就勾哪个</p>
            <div class="avm-empty-actions">
                <button type="button" class="avm-btn is-primary" data-act="import"><i class="fa-solid fa-magnifying-glass-plus"></i>一键扫描</button>
                <button type="button" class="avm-btn" data-act="new"><i class="fa-solid fa-plus"></i>手动新建</button>
            </div>
        </div>`;
    return `
        <div class="avm-toolbar">
            <label class="avm-search">
                <i class="fa-solid fa-magnifying-glass"></i>
                <input type="text" data-role="query" value="${esc(query)}" placeholder="搜索名称、地址、模型、标签" autocomplete="off" spellcheck="false" aria-label="搜索配置">
            </label>
            <button type="button" class="avm-btn avm-tool-icon" data-act="import" title="扫描导入"><i class="fa-solid fa-magnifying-glass-plus"></i></button>
            <button type="button" class="avm-btn is-primary avm-tool-icon" data-act="new" title="新建配置"><i class="fa-solid fa-plus"></i></button>
        </div>
        ${store.profiles.length ? `<div class="avm-listbar">
            <span class="avm-list-count">${list.length === store.profiles.length ? `${list.length} 个` : `${list.length} / ${store.profiles.length}`}</span>
            <div class="avm-listbar-tools">
                ${customSelectHtml({
      id: "sort",
      role: "sort",
      value: normalizeSort(store.options.sort),
      options: SORTS.map(([v, label]) => ({ value: v, label })),
      compact: true,
      disabled: reviewCopies
    })}
                <button type="button" class="avm-chip-control is-icon-only${store.options.cardMode === "compact" ? " is-active-pill" : ""}" data-act="toggle-card-mode" aria-pressed="${store.options.cardMode === "compact"}" title="${store.options.cardMode === "compact" ? "当前：极简模式（点击切回完整）" : "当前：完整模式（点击切为极简）"}" aria-label="切换显示模式">
                    <i class="fa-solid fa-${store.options.cardMode === "compact" ? "bars-staggered" : "bars"}" aria-hidden="true"></i>
                </button>
                ${store.profiles.length > 1 || reviewCopies ? `<button type="button" class="avm-chip-control is-icon-only${reviewCopies ? " is-active-pill" : ""}" data-act="review-copies" aria-pressed="${reviewCopies}" title="${reviewCopies ? "退出查重" : "查看疑似重复配置"}" aria-label="查重">
                    <i class="fa-solid fa-${reviewCopies ? "xmark" : "clone"}" aria-hidden="true"></i>
                </button>` : ""}
                <button type="button" class="avm-chip-control is-icon-only${selecting ? " is-on" : ""}" data-act="select-mode" aria-pressed="${selecting}" title="${selecting ? "退出批量删除" : "批量删除"}" aria-label="批量删除">
                    <i class="fa-solid fa-${selecting ? "xmark" : "list-check"}" aria-hidden="true"></i>
                </button>
            </div>
        </div>` : ""}
        ${store.options.tagBar ? tagBarHtml(allTags(), activeTag(), store.profiles.length) : ""}
        <div class="avm-list">${page2.length ? page2.map((p) => card(p, pageBindings.get(p.id))).join("") : empty}</div>
        ${pageControls(listPage, list.length)}
        ${selecting && store.profiles.length ? batchFoot(list) : store.profiles.length && !reviewCopies ? `<div class="avm-list-foot">
            <button type="button" class="avm-link-btn is-danger" data-act="clear-all"><i class="fa-solid fa-trash-can"></i>清空全部 ${store.profiles.length} 个配置</button>
        </div>` : ""}`;
  }
  function batchFoot(list) {
    for (const id of [...selected]) if (!store.get(id)) selected.delete(id);
    const shownIds = list.map((p) => p.id);
    const allShown = shownIds.length > 0 && shownIds.every((id) => selected.has(id));
    return `<div class="avm-batch-foot">
        <button type="button" class="avm-btn" data-act="select-all" ${shownIds.length ? "" : "disabled"}>${allShown ? "全不选" : `全选${query || activeTag() ? "当前显示的" : ""}`}</button>
        <span class="avm-hint">已选 ${selected.size} 个</span>
        <span class="avm-flex"></span>
        <button type="button" class="avm-btn is-confirm" data-act="delete-selected" ${selected.size ? "" : "disabled"}><i class="fa-solid fa-trash"></i>删除选中 ${selected.size} 个</button>
    </div>`;
  }
  function editView() {
    const p = editId ? store.get(editId) : null;
    const v = p || { name: "", url: "", key: "", model: "", tags: [], note: "", includeBody: "", excludeBody: "", includeHeaders: "", toolCalling: true, syncTarget: "", keyHint: "", stRef: null };
    const hasExtraParams = !!(v.includeBody?.trim() || v.excludeBody?.trim() || v.includeHeaders?.trim());
    const slots = st.secretKeys();
    const current2 = v.syncTarget;
    if (current2 && !slots.includes(current2)) slots.unshift(current2);
    const bindings = p ? store.bindingsFor(p.id) : [];
    const keyPlaceholder = !v.key && v.stRef ? `酒馆里已保存（${v.keyHint || "掩码"}），原文不可见` : "sk-...";
    const models = probeState ? probeState.models || [] : p?.models || [];
    return `
        <div class="avm-subhead">
            <button type="button" class="avm-icon-btn" data-act="back" aria-label="返回列表"><i class="fa-solid fa-arrow-left"></i></button>
            <h3>${p ? "编辑配置" : "新建配置"}</h3>
        </div>
        <form class="avm-form" data-role="editor" autocomplete="off">
            <details class="avm-paste" ${p ? "" : "open"}>
                <summary><i class="fa-solid fa-paste"></i>粘贴一整段文字，自动识别地址和密钥</summary>
                <textarea data-role="paste" rows="3" placeholder="例如：地址 https://api.openai.com/v1  密钥 sk-xxxx"></textarea>
                <button type="button" class="avm-btn" data-act="parse"><i class="fa-solid fa-wand-magic"></i>识别</button>
            </details>
            <label class="avm-label">名称
                <input name="name" type="text" value="${esc(v.name)}" placeholder="留空则用网站域名">
            </label>
            <label class="avm-label">API 地址
                <input name="url" type="text" inputmode="url" value="${esc(v.url)}" placeholder="https://api.openai.com/v1" spellcheck="false">
            </label>
            <label class="avm-label">密钥
                <span class="avm-input-group">
                    <input name="key" type="text" class="avm-masked" value="${esc(v.key)}" placeholder="${esc(keyPlaceholder)}" spellcheck="false" autocomplete="off" autocapitalize="off" data-lpignore="true" data-1p-ignore data-bwignore data-form-type="other">
                    <button type="button" class="avm-icon-btn" data-act="toggle-key" title="显示 / 隐藏" aria-label="显示或隐藏密钥"><i class="fa-solid fa-eye"></i></button>
                    ${!v.key && v.stRef ? '<button type="button" class="avm-icon-btn" data-act="reveal" title="尝试从酒馆读取原文" aria-label="从酒馆读取密钥原文"><i class="fa-solid fa-unlock"></i></button>' : ""}
                </span>
            </label>
            ${testSection(p)}
            <div class="avm-grid2">
                <div class="avm-label">模型（可选）
                    <div class="avm-combo" data-role="model-combo">
                        <input name="model" type="text" value="${esc(v.model)}" placeholder="${modelPlaceholder(models)}" spellcheck="false" autocomplete="off" aria-label="模型">
                        <button type="button" class="avm-combo-btn" data-act="model-clear" title="清空" aria-label="清空模型" ${v.model ? "" : "hidden"}><i class="fa-solid fa-xmark"></i></button>
                        <button type="button" class="avm-combo-btn" data-act="model-toggle" title="打开模型列表" aria-label="打开模型列表" ${models.length ? "" : "hidden"}><i class="fa-solid fa-chevron-down"></i></button>
                    </div>
                </div>
                <label class="avm-label">标签
                    <input name="tags" type="text" value="${esc(v.tags.join(", "))}" placeholder="主力, 翻译, 备用">
                </label>
            </div>
            <div class="avm-label">在酒馆里怎么用
                ${customSelectHtml({
      id: "syncTarget",
      name: "syncTarget",
      role: "syncTarget",
      value: current2 || "",
      options: [
        { value: "", label: "反向代理预设（推荐）" },
        { group: "高级：写进下面的 API 密钥栏", items: slots.map((k) => ({ value: k, label: `${st.providerName(k)} 密钥` })) }
      ]
    })}
            </div>
            <details class="avm-extra-params" ${hasExtraParams ? "open" : ""}>
                <summary>
                    <span class="avm-extra-params-title">附加参数${hasExtraParams ? '<span class="avm-badge is-accent">已配置</span>' : ""}</span>
                    <span class="avm-extra-params-actions">
                        <button type="button" class="avm-icon-btn" data-act="pull-st-params" title="读取酒馆当前参数" aria-label="读取酒馆当前参数"><i class="fa-solid fa-download"></i></button>
                        <i class="fa-solid fa-chevron-down avm-extra-params-chevron" aria-hidden="true"></i>
                    </span>
                </summary>
                <div class="avm-extra-params-body">
                    <label class="avm-label">包含在请求体中 (Include in Body)
                        <textarea name="includeBody" rows="3" spellcheck="false" placeholder="YAML / JSON，例如：&#10;reasoning_effort: high">${esc(v.includeBody || "")}</textarea>
                    </label>
                    <label class="avm-label">从请求体中排除 (Exclude from Body)
                        <textarea name="excludeBody" rows="2" spellcheck="false" placeholder="YAML / 逗号分隔字段，例如：&#10;frequency_penalty, presence_penalty">${esc(v.excludeBody || "")}</textarea>
                    </label>
                    <label class="avm-label">包含在请求头中 (Include in Headers)
                        <textarea name="includeHeaders" rows="2" spellcheck="false" placeholder="YAML / JSON，例如：&#10;X-Custom-Header: value">${esc(v.includeHeaders || "")}</textarea>
                    </label>
                </div>
            </details>
            <label class="avm-switch-row">
                <span><b>支持工具调用</b><small>关闭后，切换到此配置时「上下文转工具」会自动跳过，切回支持的渠道自动恢复</small></span>
                <input type="checkbox" name="toolCalling" class="avm-switch" ${v.toolCalling !== false ? "checked" : ""}>
            </label>
            <label class="avm-label">备注
                <textarea name="note" rows="2" placeholder="额度、到期时间、用途……">${esc(v.note)}</textarea>
            </label>
            ${p ? bindingsBlock(p) : ""}
            <div class="avm-form-actions">
                ${p ? '<button type="button" class="avm-btn is-danger" data-act="delete"><i class="fa-solid fa-trash"></i>删除</button>' : ""}
                <span class="avm-flex"></span>
                <button type="button" class="avm-btn" data-act="back">取消</button>
                <button type="submit" class="avm-btn is-primary"><i class="fa-solid fa-check"></i>保存</button>
            </div>
        </form>`;
  }
  function importView() {
    const s = importState;
    const head = `
        <div class="avm-subhead">
            <button type="button" class="avm-icon-btn" data-act="back" aria-label="返回列表"><i class="fa-solid fa-arrow-left"></i></button>
            <h3>从酒馆和扩展导入</h3>
            <button type="button" class="avm-icon-btn" data-act="import" title="重新扫描" aria-label="重新扫描"><i class="fa-solid fa-arrows-rotate"></i></button>
        </div>`;
    if (!s || s.loading) return `${head}<div class="avm-empty"><i class="fa-solid fa-spinner fa-spin"></i><p>正在读取…</p></div>`;
    if (!s.items.length) return `${head}<div class="avm-empty"><i class="fa-solid fa-inbox"></i><p>酒馆和其他扩展里都没找到已保存的密钥</p></div>`;
    const group = s.openGroup === null ? null : s.groups.get(s.openGroup);
    const entries = group || s.topRows;
    const page2 = group ? s.memberPage : s.groupPage;
    const indices = entries.slice(page2 * PAGE_SIZE2, (page2 + 1) * PAGE_SIZE2);
    const row = (i) => {
      const it = s.items[i];
      const tail = maskKey(it.key) || it.keyHint || "—";
      if (!group && it.choiceGroup != null) {
        const members = s.groups.get(it.choiceGroup);
        return `<button type="button" class="avm-btn" data-act="open-group" data-group="${it.choiceGroup}">
                ${esc(it.provider)} · ${esc(tail)} · 疑似重复 ${members.length} 条 · 展开</button>`;
      }
      const status = it.existing ? "已有：" + it.existing.name : it.removed ? "已移除" : "新";
      const label = group ? [it.label, it.stRef.id].filter(Boolean).join(" · ") : "";
      return `<label class="avm-import-row">
            <input type="checkbox" data-pick="${i}" ${s.picked.has(i) ? "checked" : ""}>
            <span class="avm-avatar" style="--c:${colorFor(it.name)}">${esc(initials(it.name))}</span>
            <span class="avm-row-text">
                <span class="avm-row-name">${esc(it.name)}${it.active ? " · 酒馆在用" : ""}</span>
                <span class="avm-row-sub">${esc(it.source)} · ${esc(tail)}${it.copies > 1 ? " · 相同密钥 " + it.copies + " 份" : ""}</span>
                ${label ? `<small>${esc(label)}</small>` : ""}
            </span><span class="avm-badge">${esc(status)}</span></label>`;
    };
    return `${head}
        ${s.canView ? "" : `<div class="avm-note"><i class="fa-solid fa-circle-info"></i><div>
            酒馆没开 <code>allowKeysExposure</code>，酒馆里的密钥只能读到掩码。导入后可以一键切换酒馆正在用的密钥，
            但填进其他插件需要原文：在 <code>config.yaml</code> 设为 <code>true</code> 并重启，或在配置里手动补上密钥。
        </div></div>`}
        <p class="avm-hint">扫描到 ${s.total} 条 · 折叠后 ${s.topRows.length} 组 · 已选 ${s.picked.size} 项</p>
        ${group ? '<button class="avm-link-btn" data-act="close-group">返回全部分组</button><p class="avm-hint">尾号相同，请按标签或记录 ID 逐项选择。</p>' : ""}
        <div class="avm-import-list">${indices.map(row).join("")}</div>
        ${pageControls(page2, entries.length)}
        <div class="avm-form-actions">
            <button type="button" class="avm-btn" data-act="pick-all" ${!s.picked.size && !s.defaults.length ? "disabled" : ""}>${s.picked.size ? "全不选" : "选中新项"}</button>
            <span class="avm-hint avm-hide-sm">已有的配置只会补全缺的信息，不会重复创建</span>
            <span class="avm-flex"></span>
            <button type="button" class="avm-btn is-primary" data-act="do-import" ${s.picked.size ? "" : "disabled"}>
                <i class="fa-solid fa-file-import"></i>导入 ${s.picked.size} 项
            </button>
        </div>`;
  }
  function settingsView() {
    const o = store.options;
    const row = (name, title, desc) => `<label class="avm-switch-row">
        <span><b>${title}</b><small>${desc}</small></span>
        <input type="checkbox" class="avm-switch" data-opt="${name}" ${o[name] ? "checked" : ""}>
    </label>`;
    return `
        <div class="avm-subhead">
            <button type="button" class="avm-icon-btn" data-act="back" aria-label="返回列表"><i class="fa-solid fa-arrow-left"></i></button>
            <h3>设置</h3>
        </div>
        <div class="avm-settings">
            <fieldset class="avm-theme-settings">
                <legend>备份与恢复</legend>
                <div class="avm-backup-actions">
                    <button type="button" class="avm-btn" data-act="export-backup" ${backupBusy || !store.profiles.length ? "disabled" : ""}><i class="fa-solid fa-download"></i>导出备份</button>
                    <button type="button" class="avm-btn" data-act="restore-backup" ${backupBusy ? "disabled" : ""}><i class="fa-solid fa-file-arrow-up"></i>从文件恢复</button>
                </div>
                <small>备份文件含明文密钥，请私下保管。恢复时合并到当前列表，跳过相同配置。</small>
                <div role="status">${backupMessage ? `<small>${esc(backupMessage)}</small>` : ""}</div>
                ${backupSkipped.length ? `<details><summary>查看未备份的 ${backupSkipped.length} 项</summary><ul>${backupSkipped.map((n) => `<li>${esc(n)}</li>`).join("")}</ul></details>` : ""}
            </fieldset>
            <fieldset class="avm-theme-settings">
                <legend>外观配色</legend>
                <div class="avm-theme-grid">
                    ${THEMES.map(([value, label, icon, swatches]) => `<label class="avm-theme-card-opt">
                        <input type="radio" name="avm-theme" value="${value}" data-role="theme" ${normalizeTheme(o.theme) === value ? "checked" : ""}>
                        <span class="avm-theme-card-inner">
                            <span class="avm-theme-card-label"><i class="fa-solid fa-${icon}" aria-hidden="true"></i>${label}</span>
                            <span class="avm-theme-swatches" aria-hidden="true">${swatches.map((c) => `<i style="background:${c}"></i>`).join("")}</span>
                        </span>
                    </label>`).join("")}
                </div>
                <small>除「跟随酒馆」外均使用不透明底色，杜绝底层聊天文字透底重影。</small>
            </fieldset>
            <label class="avm-switch-row">
                <span><b>切换预设时保留 API</b><small>${presetProtection.supported ? "保留当前接口、地址、密钥和模型，提示词与采样参数仍随聊天补全预设切换。手动切换 API 不受影响；与酒馆的「将预设绑定到 API 连接」开关同步，勾选方向相反" : "当前酒馆未提供预设与 API 连接的绑定开关，此功能暂不可用"}</small></span>
                <input type="checkbox" class="avm-switch" data-role="preset-api-protection" ${presetProtection.enabled ? "checked" : ""} ${presetProtection.supported ? "" : "disabled"}>
            </label>
            ${row("pill", "输入框旁的钥匙按钮", "点进 API 地址或密钥框时，在框边上显示一个小钥匙，点开就能选配置")}
            ${row("autoFillBound", "自动填入已绑定的配置", "框是空的、之前在这里用过某个配置时，一点进去就自动填好")}
            ${row("capture", "发现新密钥时提示保存", "酒馆新增密钥或反向代理预设、插件保存可识别的 API 配置、手动填写新密钥时，弹窗询问是否新增。开启自动导入会跳过弹窗。")}
            ${row("autoImport", "自动导入新密钥", "开启后直接收录可识别的新配置，跳过保存弹窗。启动时也会检查已有配置，曾从管理器删除的记录会跳过。")}
            ${row("autoSync", "改动自动同步回去", "在管理器里改了密钥、地址或名称，保存时同步更新酒馆里对应的密钥和用到它的扩展设置")}
            ${row("autoConnect", "启动后自动连接 API", "重新进入酒馆后，如果没有连上，自动按一次上次成功连接时的「连接」按钮（只在接口和来源没变时，最多试 3 次）")}
            <div class="avm-switch-row">
                <span><b>清理酒馆里重复的密钥</b><small>酒馆「管理密钥」列表里同一个密钥存了好几份时，每组只留一份（正在用的那份优先），其余删除。需要 config.yaml 开启 allowKeysExposure 才能比对</small></span>
                <button type="button" class="avm-btn" data-act="dedupe-st" ${dedupeJob ? "disabled" : ""}>${dedupeJob ? `<i class="fa-solid fa-spinner fa-spin"></i>${dedupeJob.done} / ${dedupeJob.total}` : '<i class="fa-solid fa-broom"></i>检查'}</button>
            </div>
            ${row("tagBar", "标签筛选栏", "在列表和填写弹窗的搜索框下面显示一排标签，点一下只看带这个标签的配置。标签在编辑配置的「标签」框里填，多个用逗号隔开")}
            <label class="avm-switch-row">
                <span><b>悬浮钥匙按钮</b><small>点一下打开管理器，拖动后松手会贴边；贴到左、右边缘后继续向外拖，松手收成窄条。点窄条或向内拖可恢复按钮</small></span>
                <input type="checkbox" class="avm-switch" data-opt="fab" ${fabEnabled() ? "checked" : ""}>
            </label>
            <div class="avm-fab-size-row">
                <label for="avm-fab-size"><b>悬浮按钮大小</b><output for="avm-fab-size" data-role="fab-size-value">${normalizeFabSize(o.fabSize)} px</output></label>
                <div class="avm-fab-size-control">
                    <input id="avm-fab-size" type="range" min="36" max="80" step="2" value="${normalizeFabSize(o.fabSize)}" data-role="fab-size" aria-label="悬浮按钮大小">
                    <span class="avm-fab-preview" data-role="fab-size-preview" style="--avm-fab-size:${normalizeFabSize(o.fabSize)}px" aria-hidden="true"><i class="fa-solid fa-key"></i></span>
                </div>
            </div>
            <div class="avm-note"><i class="fa-regular fa-keyboard"></i><div>
                ${isCompact() || isTouch() ? "<b>手机上</b>：点进插件的地址或密钥框，框边会出现钥匙按钮，点它从底部弹出配置列表；屏幕边上的悬浮钥匙可以拖动，点它打开 STAPI。<br>" : "<b>Alt + K</b>：在输入框里按，打开快速选择；在别处按，打开 STAPI。<br>"}
                配置保存在酒馆的扩展设置里（settings.json），和酒馆本身的设置一起备份。
            </div></div>
            ${updateSection()}
        </div>`;
  }
  function updateSection() {
    const s = updateState();
    const status = s.busy ? "正在检查远端版本…" : s.error ? `检查失败：${esc(s.error)}` : s.deferred || !s.checked ? "酒馆助手远程热更新已就绪" : s.updatable ? `发现新版本 ${esc(s.remote || "")}` : "已是最新版本";
    return `<div class="avm-update">
        <div class="avm-update-head">
            <span><b>STAPI v${esc(s.local || "1.0.0")} <small style="opacity:.7">(${esc(String(s.buildHash || "").slice(0, 7))})</small></b><small>${status}</small></span>
            <button type="button" class="avm-btn is-primary" data-act="run-update" ${s.busy ? "disabled" : ""}><i class="fa-solid fa-bolt"></i>立即热更新</button>
            <button type="button" class="avm-btn" data-act="check-update" ${s.busy ? "disabled" : ""}><i class="fa-solid fa-arrows-rotate"></i>检查更新</button>
            <button type="button" class="avm-btn" data-act="changelog"><i class="fa-solid fa-scroll"></i>提交记录</button>
        </div>
    </div>`;
  }
  function updateHeaderStatus() {
    if (!root) return;
    const activeProfile = store.profiles.find((p) => isActiveInST(p));
    const info = st.currentChannelInfo(activeProfile?.name || "");
    const chEl = root.querySelector('[data-role="head-channel"]');
    const modelEl = root.querySelector('[data-role="head-model"]');
    if (chEl) {
      chEl.textContent = info.channel;
      chEl.title = `当前渠道：${info.channel}`;
    }
    if (modelEl) {
      modelEl.textContent = info.model;
      modelEl.title = `当前模型：${info.model}`;
    }
  }
  function selectedUsageMetrics() {
    const raw = store.options.usageMetrics;
    const valid = new Set(USAGE_METRIC_DEFS.map((m) => m.id));
    if (Array.isArray(raw) && raw.length) {
      const list = raw.filter((id) => valid.has(id));
      if (list.length) return list;
    }
    return DEFAULT_USAGE_METRICS;
  }
  function usageView() {
    const curStModel = st.currentModel();
    const resolvedModelFilter = usageModel === "__current__" ? curStModel : usageModel;
    const s = summarizeUsage(usageRange, resolvedModelFilter);
    const activeMetrics = selectedUsageMetrics();
    const ranges = [
      ["last", "上一轮"],
      ["today", "今日"],
      ["7d", "近 7 天"],
      ["month", "本月"],
      ["all", "全部"]
    ];
    const costText = formatMixedCost(s.costCny, s.costUsd);
    const inCostText = formatMixedCost(s.inputCostCny, s.inputCostUsd);
    const outCostText = formatMixedCost(s.outputCostCny, s.outputCostUsd);
    const lastRec = s.lastRecord;
    const lastSub = lastRec ? `${lastRec.channel || "未连接"} · ${lastRec.model || "unknown"}` : "暂无记录";
    const kpiData = s.isLast ? {
      cost: { label: "本轮消耗", val: costText, sub: lastSub },
      tokens: { label: "本轮 Token", val: formatTokens(s.totalTokens), sub: `↑${formatTokens(s.inputTokens)} · ↓${formatTokens(s.outputTokens)}` },
      cache: { label: "本轮缓存", val: `${s.cacheRate}%`, sub: `命中 ${formatTokens(s.cachedTokens)}` },
      speed: { label: "生成速率", val: s.avgTokPerSec ? `${s.avgTokPerSec}` : "—", sub: "tokens / s" },
      duration: { label: "本轮耗时", val: s.avgDurationSec ? `${s.avgDurationSec}s` : "—", sub: "单轮总耗时" },
      ttft: { label: "首字速度", val: s.avgTtftSec ? `${s.avgTtftSec}s` : "—", sub: "TTFT 实测" },
      reasoning: { label: "思维链", val: formatTokens(s.reasoningTokens), sub: "本轮思考 Token" },
      reasoningHit: { label: "思维链状态", val: s.count ? s.reasoningHits ? "已触发" : "未触发" : "—", sub: lastRec ? lastRec.model : "暂无记录" },
      inputCost: { label: "本轮输入费", val: inCostText, sub: `含缓存 ${formatTokens(s.cachedTokens)}` },
      outputCost: { label: "本轮输出费", val: outCostText, sub: `输出 ${formatTokens(s.outputTokens)}` }
    } : {
      cost: { label: "总消耗", val: costText, sub: `${s.count} 次调用` },
      tokens: { label: "总 Token", val: formatTokens(s.totalTokens), sub: `↑${formatTokens(s.inputTokens)} · ↓${formatTokens(s.outputTokens)}` },
      cache: { label: "缓存命中", val: `${s.cacheRate}%`, sub: `命中 ${formatTokens(s.cachedTokens)}` },
      speed: { label: "平均速率", val: s.avgTokPerSec ? `${s.avgTokPerSec}` : "—", sub: "tokens / s" },
      duration: { label: "平均耗时", val: s.avgDurationSec ? `${s.avgDurationSec}s` : "—", sub: "单轮总耗时" },
      ttft: { label: "首字速度", val: s.avgTtftSec ? `${s.avgTtftSec}s` : "—", sub: "TTFT 均值" },
      reasoning: { label: "思维链", val: formatTokens(s.reasoningTokens), sub: "思考过程 Token" },
      reasoningHit: { label: "思维链统计", val: `${s.reasoningHits} / ${s.reasoningMisses}`, sub: "命中 / 未命中" },
      inputCost: { label: "输入费用", val: inCostText, sub: `含缓存 ${formatTokens(s.cachedTokens)}` },
      outputCost: { label: "输出费用", val: outCostText, sub: `输出 ${formatTokens(s.outputTokens)}` }
    };
    const modelFilterOptions = [
      { value: "", label: "全部模型（混合）" },
      ...curStModel ? [{ value: "__current__", label: `当前：${curStModel}` }] : [],
      ...s.availableModels.length ? [{
        group: "按历史模型独立统计",
        items: s.availableModels.map((m) => ({ value: m, label: m }))
      }] : []
    ];
    const kpiCardsHtml = activeMetrics.map((id) => {
      const d = kpiData[id];
      if (!d) return "";
      return `<div class="avm-kpi-card">
            <span class="avm-kpi-label">${esc(d.label)}</span>
            <strong class="avm-kpi-val">${esc(d.val)}</strong>
            <span class="avm-kpi-sub">${esc(d.sub)}</span>
        </div>`;
    }).join("");
    const metricPickerHtml = usageMetricsOpen ? `<div class="avm-metric-picker">
        ${USAGE_METRIC_DEFS.map((m) => {
      const on = activeMetrics.includes(m.id);
      return `<button type="button" class="avm-metric-chip${on ? " is-on" : ""}" data-act="usage-metric-toggle" data-metric="${m.id}" aria-pressed="${on}">${esc(m.label)}</button>`;
    }).join("")}
    </div>` : "";
    const uncached = Math.max(0, s.inputTokens - s.cachedTokens);
    const sumTok = Math.max(1, uncached + s.cachedTokens + s.outputTokens);
    const pIn = Math.round(uncached / sumTok * 100);
    const pCache = Math.round(s.cachedTokens / sumTok * 100);
    const pOut = Math.max(0, 100 - pIn - pCache);
    const modelRows = s.byModel.map((m) => {
      const spent = formatMixedCost(m.costCny, m.costUsd);
      const picked = resolvedModelFilter === m.model;
      return `<button type="button" class="avm-model-stat-row${picked ? " is-on" : ""}" data-act="usage-pick-model" data-model="${esc(m.model)}" title="${picked ? "点击取消筛选，恢复全部模型" : "点击仅查看该模型的用量统计"}">
            <div class="avm-feed-top">
                <span class="avm-feed-model" title="${esc(m.model)}">${esc(m.model)}</span>
                <span class="avm-feed-cost">${esc(spent)}</span>
            </div>
            <div class="avm-feed-sub">
                <span>${m.count} 次</span>
                <span>${formatTokens(m.totalTokens)} tok</span>
                ${m.cacheRate > 0 ? `<span class="is-cache">⚡${m.cacheRate}%</span>` : ""}
                ${m.reasoningTokens > 0 ? `<span>思 ${formatTokens(m.reasoningTokens)}</span>` : ""}
                ${m.avgTokPerSec ? `<span>${m.avgTokPerSec} t/s</span>` : ""}
                ${m.avgDurationSec ? `<span>${m.avgDurationSec}s</span>` : ""}
            </div>
        </button>`;
    }).join("");
    const ledgerRows = s.byChannel.map((ch) => {
      const prof = ch.profileId ? store.get(ch.profileId) : null;
      const spent = formatMixedCost(ch.costCny, ch.costUsd);
      let balStr = "";
      let turnsStr = "";
      const isUnlimited = prof?.balance?.ok && /无限额/.test(prof.balance.text || "");
      if (prof?.balance?.ok && prof.balance.text && !isUnlimited) {
        balStr = prof.balance.text;
      } else if (prof?.manualBalance && Number.isFinite(prof.manualBalance.amount)) {
        balStr = formatManualBal(prof.manualBalance);
        if (prof.manualBalance.currency === "CALLS") {
          turnsStr = `约可聊 ${Math.round(prof.manualBalance.amount)} 轮`;
        } else {
          const avgCost = ch.count > 0 ? (prof.manualBalance.currency === "USD" ? ch.costUsd + ch.costCny / 7.2 : ch.costCny + ch.costUsd * 7.2) / ch.count : 0;
          if (avgCost > 1e-4 && prof.manualBalance.amount > 0) {
            const turns = Math.floor(prof.manualBalance.amount / avgCost);
            turnsStr = `约可聊 ${turns > 9999 ? "9999+" : turns} 轮`;
          }
        }
      }
      return `<div class="avm-ledger-row">
            <div class="avm-ledger-main">
                <div class="avm-ledger-name">${esc(ch.channel)}</div>
                <div class="avm-ledger-sub">${ch.count} 次 · ${formatTokens(ch.tokens)} tok${turnsStr ? ` · ${turnsStr}` : ""}</div>
            </div>
            <div class="avm-ledger-nums">
                <div class="avm-ledger-spent">-${esc(spent)}</div>
                ${balStr ? `<div class="avm-ledger-bal">余 ${esc(balStr)}</div>` : ""}
            </div>
        </div>`;
    }).join("");
    const recentRows = s.recent.map((r) => {
      const cRate = r.input > 0 ? Math.round(r.cached / r.input * 100) : 0;
      const sec = r.durationMs > 0 ? `${(r.durationMs / 1e3).toFixed(1)}s` : "";
      const ttft = r.ttftMs > 0 ? `首 ${(r.ttftMs / 1e3).toFixed(1)}s` : "";
      const when = relTime(r.at).replace("用过", "");
      return `<div class="avm-feed-row">
            <div class="avm-feed-top">
                <span class="avm-feed-model" title="${esc(r.model)}">${esc(r.model)}</span>
                <span class="avm-feed-cost">${esc(formatCost(r.cost, r.currency))}</span>
            </div>
            <div class="avm-feed-sub">
                <span>↑${formatTokens(r.input)}</span>
                ${cRate > 0 ? `<span class="is-cache">⚡${cRate}%</span>` : ""}
                <span>↓${formatTokens(r.output)}</span>
                ${r.reasoning > 0 ? `<span>思 ${formatTokens(r.reasoning)}</span>` : ""}
                ${ttft ? `<span>${ttft}</span>` : ""}
                ${sec ? `<span>${sec}</span>` : ""}
                ${r.tokPerSec ? `<span>${r.tokPerSec} t/s</span>` : ""}
                <span class="avm-feed-time">${esc(when)}</span>
            </div>
        </div>`;
    }).join("");
    return `
        <div class="avm-usage-bar">
            <div class="avm-range-seg">
                ${ranges.map(([k, lbl]) => `<button type="button" class="avm-range-btn${usageRange === k ? " is-on" : ""}" data-act="usage-range" data-range="${k}">${lbl}</button>`).join("")}
            </div>
            <button type="button" class="avm-icon-btn${usageMetricsOpen ? " is-on" : ""}" data-act="usage-metrics-toggle" title="自定义展示指标" aria-label="自定义展示指标"><i class="fa-solid fa-sliders"></i></button>
            ${s.count || s.availableModels.length ? '<button type="button" class="avm-icon-btn" data-act="usage-clear" title="清空用量记录" aria-label="清空用量记录"><i class="fa-solid fa-trash-can"></i></button>' : ""}
        </div>
        ${s.availableModels.length || curStModel ? `<div class="avm-usage-filter">
            ${customSelectHtml({
      id: "usageModel",
      role: "usageModel",
      value: usageModel,
      options: modelFilterOptions,
      compact: true,
      icon: "microchip"
    })}
            ${curStModel ? `<button type="button" class="avm-chip-control${usageModel === "__current__" ? " is-active-pill" : ""}" data-act="usage-current-model" aria-pressed="${usageModel === "__current__"}" title="仅看当前正在使用的模型"><i class="fa-solid fa-crosshairs" aria-hidden="true"></i><span>只看当前</span></button>` : ""}
        </div>` : ""}
        ${metricPickerHtml}
        <div class="avm-kpi-grid">${kpiCardsHtml}</div>
        ${s.totalTokens > 0 ? `<div class="avm-tok-bar-card">
            <div class="avm-tok-bar" aria-hidden="true">
                <span class="is-in" style="width:${pIn}%"></span>
                <span class="is-cache" style="width:${pCache}%"></span>
                <span class="is-out" style="width:${pOut}%"></span>
            </div>
            <div class="avm-tok-legend">
                <span><i class="is-in"></i>输入 ${pIn}%</span>
                <span><i class="is-cache"></i>缓存 ${pCache}%</span>
                <span><i class="is-out"></i>输出 ${pOut}%</span>
            </div>
        </div>` : ""}
        ${s.count || modelRows ? `
            ${modelRows ? `<div class="avm-usage-sec"><div class="avm-usage-sec-title">按模型统计${resolvedModelFilter ? "（点击可取消筛选）" : "（点击可独立筛选）"}</div><div class="avm-feed-list">${modelRows}</div></div>` : ""}
            ${s.count && ledgerRows ? `<div class="avm-usage-sec"><div class="avm-usage-sec-title">渠道账本</div><div class="avm-ledger-list">${ledgerRows}</div></div>` : ""}
            ${s.count ? `<div class="avm-usage-sec"><div class="avm-usage-sec-title">最近调用</div><div class="avm-feed-list">${recentRows}</div></div>` : ""}
        ` : `<div class="avm-empty">
            <i class="fa-solid fa-chart-simple"></i>
            <p>${resolvedModelFilter ? "该模型在此时间范围内暂无调用记录" : "暂无调用记录"}</p>
        </div>`}`;
  }
  function routesView() {
    const profiles = sortProfiles(store.profiles, store.options.sort, store.options.order);
    const defaultProfile = store.profiles[0] || profiles[0] || null;
    const consumers = listRegisteredConsumers();
    if (!profiles.length) {
      return `<div class="avm-empty">
            <i class="fa-solid fa-plug-circle-exclamation"></i>
            <p>还没有可用的 API 渠道</p>
            <span>先在「配置」页添加渠道，即可在这里为已启用的拓展快捷分配模型。</span>
        </div>`;
    }
    if (!consumers.length) {
      return `<div class="avm-empty">
            <i class="fa-solid fa-puzzle-piece"></i>
            <p>暂未检测到已启用的兼容拓展</p>
            <span>启用支持 ST-API 的拓展脚本后，它们会自动显示在这里；未启用的拓展不会占用界面。</span>
        </div>`;
    }
    const bulkOptions = [
      { value: "", label: "一键全部切换…" },
      ...profiles.map((p) => ({ value: p.id, label: p.name }))
    ];
    const cards = consumers.map((ext) => {
      const storedRoute = store.getExtensionRoute(ext.id);
      let liveRoute = null;
      if (!storedRoute.profileId && ext.getRoute) {
        try {
          liveRoute = ext.getRoute();
        } catch {
        }
      }
      const route = {
        profileId: storedRoute.profileId || String(liveRoute?.profileId || "").trim(),
        model: storedRoute.model || String(liveRoute?.model || "").trim()
      };
      const picked = route.profileId && store.get(route.profileId) || defaultProfile;
      const isAuto = !route.profileId || !store.get(route.profileId);
      const effModel = route.model || picked?.model || picked?.models?.[0] || "";
      const isOverrideModel = !!route.model;
      const noKey = picked && !picked.key;
      const profileOptions = profiles.map((p) => ({
        value: p.id,
        label: p.key ? p.name : `${p.name} (缺密钥)`
      }));
      return `
        <div class="avm-route-card" data-ext="${esc(ext.id)}">
            <div class="avm-route-head">
                <div class="avm-route-icon"><i class="fa-solid ${esc(ext.icon)}"></i></div>
                <div class="avm-route-meta">
                    <span class="avm-route-name">${esc(ext.name)}</span>
                    ${ext.desc ? `<span class="avm-route-desc">${esc(ext.desc)}</span>` : ""}
                </div>
                ${noKey ? '<span class="avm-route-warn" title="该渠道未保存明文密钥，拓展只读调用可能鉴权失败"><i class="fa-solid fa-triangle-exclamation"></i> 缺密钥</span>' : ""}
            </div>
            <div class="avm-route-controls">
                <div class="avm-route-ctrl-profile">
                    ${customSelectHtml({
        id: `route-profile-${ext.id}`,
        role: "routeProfile",
        value: picked?.id || "",
        options: profileOptions,
        icon: "plug"
      })}
                </div>
                <div class="avm-route-ctrl-model">
                    <button
                        type="button"
                        class="avm-route-model-btn${isOverrideModel ? " is-custom" : ""}"
                        data-act="route-pick-model"
                        data-ext="${esc(ext.id)}"
                        title="${esc(effModel ? `点击切换模型（当前：${effModel}）` : "点击选择模型")}"
                    >
                        <i class="fa-solid fa-microchip avm-route-model-ico" aria-hidden="true"></i>
                        <span class="avm-route-model-val">${esc(effModel || "选择模型")}</span>
                        <i class="fa-solid fa-chevron-down avm-route-model-caret" aria-hidden="true"></i>
                    </button>
                    ${isOverrideModel ? `<button type="button" class="avm-route-reset" data-act="route-clear-model" data-ext="${esc(ext.id)}" title="恢复跟随渠道默认模型" aria-label="恢复默认模型"><i class="fa-solid fa-rotate-left"></i></button>` : ""}
                </div>
            </div>
        </div>`;
    }).join("");
    return `
    <div class="avm-routes">
        <div class="avm-routes-bar">
            <span class="avm-routes-count">已启用 <b>${consumers.length}</b> 个拓展</span>
            ${customSelectHtml({
      id: "route-bulk",
      role: "routeBulk",
      value: "",
      options: bulkOptions,
      compact: true,
      icon: "bolt"
    })}
        </div>
        <div class="avm-routes-list">${cards}</div>
        <p class="avm-routes-hint">仅显示已启用拓展 · 渠道与模型实时双向同步，点右侧模型即可搜索切换。</p>
    </div>`;
  }
  function render2({ force = false } = {}) {
    updateHeaderStatus();
    if (!root?.classList.contains("is-open")) return;
    if (!force && fabSizeEditing) {
      fabRenderPending = true;
      return;
    }
    fabRenderPending = false;
    const body = root.querySelector(".avm-body");
    if (!force && (view === "edit" && body.querySelector('[data-role="editor"]') || queryComposing)) return;
    const focused = document.activeElement;
    const keepQuery = focused?.dataset?.role === "query";
    const caret = keepQuery ? focused.selectionStart : 0;
    const tabBar = root.querySelector(".avm-main-tabs");
    if (tabBar) {
      const showTabs = view === "list" || view === "routes" || view === "usage";
      tabBar.hidden = !showTabs;
      tabBar.querySelectorAll("[data-main-tab]").forEach((b) => b.classList.toggle("is-on", b.dataset.mainTab === view));
    }
    body.innerHTML = { list: listView, routes: routesView, usage: usageView, edit: editView, import: importView, settings: settingsView }[view]();
    root.querySelectorAll("[data-view-btn]").forEach((b) => b.classList.toggle("is-on", b.dataset.viewBtn === view));
    if (keepQuery) {
      const q = body.querySelector('[data-role="query"]');
      q?.focus({ preventScroll: true });
      q?.setSelectionRange(caret, caret);
    }
  }
  async function handleBackup(file) {
    if (backupBusy) return;
    backupBusy = true;
    backupSkipped = [];
    backupMessage = file ? "正在读取备份…" : "正在整理配置…";
    render2();
    try {
      if (file) {
        if (file.size > MAX_BACKUP_BYTES) throw new Error("备份文件超过 32 MB。");
        let content;
        try {
          content = await file.text();
        } catch {
          throw new Error("无法读取这个文件，请重新选择。");
        }
        const rows = readBackup(content);
        if (!await confirmDialog("从文件恢复", `将向管理器合并 ${rows.length} 项配置，已有配置会保留。继续恢复？`)) {
          backupMessage = "已取消恢复。";
          return;
        }
        const { added, duplicates } = restoreBackup(rows, store);
        backupMessage = `已恢复 ${added} 项，跳过 ${duplicates} 项重复配置。`;
      } else {
        const { backup, skipped } = await makeBackup(store.profiles, st);
        backupSkipped = skipped;
        const count = backup.profiles.length;
        if (!count) {
          backupMessage = "没有可导出的配置。请检查下列配置是否有地址或可读取的密钥原文。";
          return;
        }
        const blob = new Blob([JSON.stringify(backup, null, 2)], { type: "application/json" });
        if (blob.size > MAX_BACKUP_BYTES) throw new Error("备份超过 32 MB，无法生成可恢复的文件。");
        const partial = skipped.length ? `有 ${skipped.length} 项缺少地址或读不到密钥，无法备份。` : "";
        if (!await confirmDialog("导出备份", `${partial}文件将包含 ${count} 项配置，拿到文件的人可以直接读取其中的密钥。继续下载？`)) {
          backupMessage = "已取消导出。";
          return;
        }
        const link = document.createElement("a");
        link.href = URL.createObjectURL(blob);
        link.download = `st-api-vault-${(/* @__PURE__ */ new Date()).toISOString().replace(/[:.]/g, "-")}.json`;
        document.body.append(link);
        try {
          link.click();
        } finally {
          link.remove();
          setTimeout(() => URL.revokeObjectURL(link.href), 6e4);
        }
        backupMessage = `已发起下载，共 ${count} 项。${partial}`;
      }
    } catch (err) {
      backupMessage = err.message || "操作失败，请重试。";
    } finally {
      backupBusy = false;
      if (view === "settings") render2();
    }
  }
  function go(next2, id = null) {
    closeModelMenu();
    if (next2 !== "list") {
      selecting = false;
      selected.clear();
    }
    editorEpoch++;
    queryComposing = false;
    view = next2;
    editId = id;
    probeState = null;
    draftFavs = [];
    render2({ force: true });
    root.querySelector(".avm-body").scrollTop = 0;
  }
  async function startImport() {
    const request = { loading: true };
    importState = request;
    go("import");
    try {
      const { canView, items } = await collectCandidates();
      if (request !== importState) return;
      const groups = /* @__PURE__ */ new Map();
      const topRows = [];
      const defaults = [];
      let total = 0;
      items.forEach((it, i) => {
        total += it.copies || 1;
        if (it.choiceGroup == null) {
          topRows.push(i);
          if (!it.existing && !it.removed) defaults.push(i);
          return;
        }
        if (!groups.has(it.choiceGroup)) {
          groups.set(it.choiceGroup, []);
          topRows.push(i);
        }
        groups.get(it.choiceGroup).push(i);
      });
      importState = {
        canView,
        items,
        total,
        topRows,
        groups,
        defaults,
        picked: new Set(defaults),
        groupPage: 0,
        memberPage: 0,
        openGroup: null
      };
    } catch (err) {
      if (request !== importState) return;
      console.error("[API Vault] import scan failed", err);
      importState = { loading: false, canView: false, items: [], picked: /* @__PURE__ */ new Set() };
      toastr.error("读取酒馆密钥失败", TITLE2);
    }
    if (view === "import") render2();
  }
  function readForm(form) {
    const f = new FormData(form);
    const get = (k) => String(f.get(k) || "").trim();
    return {
      name: get("name"),
      url: get("url") ? normalizeUrl(get("url")) : "",
      key: get("key"),
      model: get("model"),
      tags: parseTags(get("tags")),
      note: String(f.get("note") || ""),
      includeBody: String(f.get("includeBody") || ""),
      excludeBody: String(f.get("excludeBody") || ""),
      includeHeaders: String(f.get("includeHeaders") || ""),
      toolCalling: !!form.querySelector('[name="toolCalling"]')?.checked,
      syncTarget: get("syncTarget")
    };
  }
  async function saveForm(form) {
    const data = readForm(form);
    const savingId = editId;
    const existing = editId && store.get(editId);
    if (!data.url && !data.key && !existing?.stRef) {
      toastr.warning("地址和密钥至少填一个", TITLE2);
      return;
    }
    const dup = findDuplicate(store.profiles.filter((p2) => p2.id !== editId), data);
    if (dup && !await confirmDialog("有重复的配置", `「${dup.name}」已经是同一个${data.key ? "密钥" : "地址"}，还要再存一份吗？`)) return;
    if (form !== root.querySelector('[data-role="editor"]') || editId !== savingId) return;
    if (existing && !data.key && existing.stRef) delete data.key;
    if (testedDraftMatches(form)) Object.assign(data, { models: probeState.models, modelsAt: Date.now(), health: probeState.health });
    const typedName = !!data.name && data.name !== existing?.name;
    if (typedName || !data.name) data.nameAuto = !data.name;
    if (existing) {
      try {
        linkExtensionsFor(existing.id);
      } catch (err) {
        console.warn("[API Vault] linking plugin settings failed", err);
      }
    }
    if (!existing && draftFavs.length) data.favModels = draftFavs;
    const p = store.upsert({ ...data, id: editId || void 0 });
    go("list");
    let pushed = [];
    try {
      pushed = await pushProfile(p, { isNew: !existing });
      if (store.options.autoSync) {
        const n = await syncProfileFields(p.id);
        if (n) pushed.push(`${n} 个打开着的插件输入框`);
      }
    } catch (err) {
      toastr.error(`已保存，但同步失败：${esc(err.message || String(err))}`, TITLE2);
      return;
    }
    toastr.success(pushed.length ? `已保存「${esc(p.name)}」，并更新了${esc(pushed.join("、"))}` : `已保存「${esc(p.name)}」`, TITLE2, { timeOut: 2200 });
  }
  function editorDraft(form) {
    const data = readForm(form);
    const saved = editId && store.get(editId);
    if (!saved) return data;
    const sameKey = data.key === saved.key || !data.key && !!saved.stRef;
    if (sameKey && (data.url || "") === (saved.url || "")) return { ...saved, ...data, key: data.key || saved.key };
    return { ...data, key: data.key || (sameKey ? saved.key : ""), stRef: sameKey ? saved.stRef : null, stMissing: saved.stMissing };
  }
  function probeSignature(form) {
    const p = editorDraft(form);
    return JSON.stringify([p.url, readForm(form).key, p.syncTarget, p.stRef?.key, p.stRef?.id, !!p.stMissing]);
  }
  function invalidateEditorTest() {
    editorEpoch++;
    if (probeState?.dirty) return;
    probeState = { dirty: true, models: [] };
    refreshTest();
  }
  function testedDraftMatches(form) {
    return probeState?.ok && probeState.signature === probeSignature(form) && probeState.key === editorDraft(form).key;
  }
  function refreshTest() {
    const box = root.querySelector(".avm-test");
    if (!box || view !== "edit") return;
    const p = editId ? store.get(editId) : null;
    box.outerHTML = testSection(p);
    const models = editorModels();
    const input = root.querySelector('[name="model"]');
    if (input) input.placeholder = modelPlaceholder(models);
    const toggle = root.querySelector('[data-act="model-toggle"]');
    if (toggle) toggle.hidden = !models.length;
    if (modelSheetOpen()) openModelMenu();
  }
  function editorModels() {
    const p = editId ? store.get(editId) : null;
    return probeState ? probeState.models || [] : p?.models || [];
  }
  function modelPlaceholder(models) {
    return models.length ? `点右侧箭头，从 ${models.length} 个模型里选` : "先点上面的「连接」获取模型，或直接输入";
  }
  var modelSheet = null;
  var modelSheetMode = "edit";
  var quickModelProfileId = null;
  var quickModelsFallback = [];
  var quickModelBusy = false;
  var modelSheetOpen = () => !!modelSheet?.isConnected;
  function opaqueBackground() {
    for (const el of [root, document.body, document.documentElement]) {
      const m = getComputedStyle(el).backgroundColor.match(/rgba?\(([^)]+)\)/);
      if (!m) continue;
      const [r, g, b, a = "1"] = m[1].split(/[\s,/]+/).filter(Boolean);
      if (Number(a) > 0) return `rgb(${r}, ${g}, ${b})`;
    }
    return "#1e1e22";
  }
  function ensureModelSheet() {
    if (modelSheet) return modelSheet;
    modelSheet = document.createElement("div");
    modelSheet.className = "avm-model-sheet";
    modelSheet.setAttribute("role", "dialog");
    modelSheet.setAttribute("aria-label", "选择模型");
    modelSheet.innerHTML = `
        <div class="avm-subhead">
            <button type="button" class="avm-icon-btn" data-act="model-close" aria-label="返回"><i class="fa-solid fa-arrow-left"></i></button>
            <h3>选择模型</h3>
            <span class="avm-model-count"></span>
        </div>
        <label class="avm-search">
            <i class="fa-solid fa-magnifying-glass"></i>
            <input type="text" data-role="model-search" placeholder="搜索模型" autocomplete="off" spellcheck="false" aria-label="搜索模型">
        </label>
        <ul class="avm-model-list" role="listbox"></ul>`;
    return modelSheet;
  }
  var routeModelExtId = null;
  var routeModelProfileId = null;
  function sheetModels() {
    if (modelSheetMode === "route") {
      const p = routeModelProfileId ? store.get(routeModelProfileId) : null;
      const base = [...new Set([p?.model, ...p?.models || []].filter(Boolean))];
      const cur = sheetCurrentModel();
      if (cur && !base.includes(cur)) return [cur, ...base];
      return base;
    }
    if (modelSheetMode === "quick") {
      const p = quickModelProfileId ? store.get(quickModelProfileId) : null;
      const base = p?.models?.length ? p.models : quickModelsFallback;
      const cur = st.currentModel();
      if (cur && !base.includes(cur)) return [cur, ...base];
      return base;
    }
    return editorModels();
  }
  function sheetCurrentModel() {
    if (modelSheetMode === "route") {
      const r = routeModelExtId ? store.getExtensionRoute(routeModelExtId) : null;
      const p = routeModelProfileId ? store.get(routeModelProfileId) : null;
      return r?.model || p?.model || "";
    }
    if (modelSheetMode === "quick") return st.currentModel() || "";
    return root.querySelector('[name="model"]')?.value.trim() || "";
  }
  function renderModelList() {
    if (!modelSheet) return;
    const models = sheetModels();
    const rawQ = modelSheet.querySelector('[data-role="model-search"]').value.trim();
    const q = rawQ.toLowerCase();
    const shown = q ? models.filter((m) => m.toLowerCase().includes(q)) : models;
    const cur = sheetCurrentModel();
    const favs = sheetFavs();
    const canFav = modelSheetMode === "edit" || modelSheetMode === "quick" && !!quickModelProfileId || modelSheetMode === "route" && !!routeModelProfileId;
    const { fav, rest } = splitFavorites(shown, favs);
    const item = (m, starred) => `<li role="option" data-model="${esc(m)}" aria-selected="${m === cur}" class="${m === cur ? "is-on" : ""}">
        <span class="avm-model-name">${esc(m)}</span>
        ${canFav ? `<button type="button" class="avm-model-fav${starred ? " is-fav" : ""}" data-fav="${esc(m)}" title="${starred ? "取消收藏" : "收藏，排到最上面"}" aria-label="${starred ? "取消收藏" : "收藏"} ${esc(m)}" aria-pressed="${starred}"><i class="fa-${starred ? "solid" : "regular"} fa-star"></i></button>` : ""}
    </li>`;
    const restShown = rest.slice(0, 300);
    const customRow = (modelSheetMode === "quick" || modelSheetMode === "route") && rawQ && !models.includes(rawQ) ? `<li role="option" class="avm-model-custom" data-model="${esc(rawQ)}"><span class="avm-model-name"><i class="fa-solid fa-wand-magic-sparkles"></i> 使用自定义模型：${esc(rawQ)}</span></li>` : "";
    modelSheet.querySelector(".avm-model-count").textContent = q ? `${shown.length} / ${models.length}` : `${models.length} 个`;
    modelSheet.querySelector(".avm-model-list").innerHTML = shown.length || customRow ? customRow + (fav.length ? `<li class="avm-model-group"><i class="fa-solid fa-star"></i>收藏</li>${fav.map((m) => item(m, true)).join("")}` : "") + (fav.length && restShown.length ? '<li class="avm-model-group">全部模型</li>' : "") + restShown.map((m) => item(m, false)).join("") + (rest.length > 300 ? `<li class="avm-model-more">还有 ${rest.length - 300} 个，输入关键字筛选</li>` : "") : '<li class="avm-model-more">没有匹配的模型</li>';
  }
  var draftFavs = [];
  function editorFavs() {
    const p = editId && store.get(editId);
    return p ? p.favModels : draftFavs;
  }
  function sheetFavs() {
    if (modelSheetMode === "route") {
      const p = routeModelProfileId ? store.get(routeModelProfileId) : null;
      return p ? p.favModels : [];
    }
    if (modelSheetMode === "quick") {
      const p = quickModelProfileId ? store.get(quickModelProfileId) : null;
      return p ? p.favModels : [];
    }
    return editorFavs();
  }
  function toggleFavModel(model) {
    const list = sheetFavs();
    const next2 = list.includes(model) ? list.filter((m) => m !== model) : [...list, model];
    const targetId = modelSheetMode === "route" ? routeModelProfileId : modelSheetMode === "quick" ? quickModelProfileId : editId;
    const p = targetId && store.get(targetId);
    if (p) {
      p.favModels = next2;
      ctx7.saveSettingsDebounced();
    } else if (modelSheetMode === "edit") {
      draftFavs = next2;
    }
    const scroll = modelSheet.querySelector(".avm-model-list").scrollTop;
    renderModelList();
    modelSheet.querySelector(".avm-model-list").scrollTop = scroll;
  }
  function openModelSheetUI(titleText = "选择模型") {
    ensureModelSheet();
    const titleEl = modelSheet.querySelector(".avm-subhead h3");
    if (titleEl) titleEl.textContent = titleText;
    if (!modelSheetOpen()) {
      const search = modelSheet.querySelector('[data-role="model-search"]');
      search.value = "";
      modelSheet.style.setProperty("--avm-model-opaque", opaqueBackground());
      root.append(modelSheet);
      if (!isTouch()) search.focus({ preventScroll: true });
    }
    renderModelList();
    modelSheet.querySelector(".is-on")?.scrollIntoView({ block: "center" });
  }
  function openModelMenu() {
    if (!editorModels().length || !root.querySelector('[name="model"]')) return closeModelMenu();
    modelSheetMode = "edit";
    openModelSheetUI("选择模型");
  }
  async function openQuickModelMenu() {
    if (quickModelBusy) return;
    const activeProfile = store.profiles.find((p) => isActiveInST(p)) || null;
    if (activeProfile) {
      if (!activeProfile.models?.length) {
        const fallback = st.availableModels();
        if (activeProfile.url || activeProfile.key || activeProfile.stRef) {
          quickModelBusy = true;
          toastr.info("正在获取当前渠道模型列表…", TITLE2, { timeOut: 1500 });
          try {
            const res = await probe(activeProfile);
            if (res.ok && res.models?.length) {
              store.upsert({ id: activeProfile.id, models: res.models, modelsAt: Date.now() });
            } else if (!fallback.length) {
              toastr.warning(res.text || "未能获取到模型列表，请先测试连接", TITLE2);
              return;
            }
          } finally {
            quickModelBusy = false;
          }
        } else if (!fallback.length) {
          toastr.info("当前渠道还没有缓存模型列表，请先测试连接", TITLE2);
          return;
        }
      }
      modelSheetMode = "quick";
      quickModelProfileId = activeProfile.id;
      quickModelsFallback = st.availableModels();
      openModelSheetUI(`切换模型 · ${activeProfile.name}`);
      return;
    }
    const nativeModels = st.availableModels();
    if (!nativeModels.length) {
      toastr.info("当前未匹配到已保存渠道，请先在配置列表启用一个渠道", TITLE2);
      return;
    }
    modelSheetMode = "quick";
    quickModelProfileId = null;
    quickModelsFallback = nativeModels;
    openModelSheetUI("切换当前模型");
  }
  async function openRouteModelMenu(extId) {
    if (quickModelBusy) return;
    const consumers = listRegisteredConsumers();
    const ext = consumers.find((c) => c.id === extId);
    const storedRoute = store.getExtensionRoute(extId);
    let liveRoute = null;
    if (!storedRoute.profileId && ext?.getRoute) {
      try {
        liveRoute = ext.getRoute();
      } catch {
      }
    }
    const effectivePid = storedRoute.profileId || String(liveRoute?.profileId || "").trim();
    const picked = effectivePid && store.get(effectivePid) || store.profiles[0] || null;
    if (!picked) {
      toastr.info("请先在配置页添加渠道", TITLE2);
      return;
    }
    if (!picked.models?.length && (picked.url || picked.key || picked.stRef)) {
      quickModelBusy = true;
      toastr.info(`正在拉取「${picked.name}」模型列表…`, TITLE2, { timeOut: 1500 });
      try {
        const res = await probe(picked);
        if (res.ok && res.models?.length) {
          store.upsert({ id: picked.id, models: res.models, modelsAt: Date.now() });
        }
      } catch {
      } finally {
        quickModelBusy = false;
      }
    }
    modelSheetMode = "route";
    routeModelExtId = extId;
    routeModelProfileId = picked.id;
    openModelSheetUI(`${ext?.name || extId} · 选择模型`);
  }
  function closeModelMenu() {
    modelSheet?.remove();
  }
  function setModel(value) {
    const input = root.querySelector('[name="model"]');
    if (!input) return;
    input.value = value;
    const clear = root.querySelector('[data-act="model-clear"]');
    if (clear) clear.hidden = !value;
  }
  var syncLabel = { done: "已同步", same: "已是最新", absent: "插件没打开", nodata: "没有可同步的内容" };
  function groupBindings(bindings) {
    const groups = /* @__PURE__ */ new Map();
    for (const [fp, b] of bindings) {
      const place = b.place || {};
      const plugin = place.plugin || b.scope || "未知插件";
      const where = place.path?.length ? place.path.slice(0, -1) : [];
      const id = JSON.stringify([plugin, where]);
      const g = groups.get(id) || { plugin, where, items: [] };
      g.items.push([fp, b]);
      groups.set(id, g);
    }
    return [...groups.values()];
  }
  function bindingsBlock(p) {
    const bindings = store.bindingsFor(p.id);
    if (!bindings.length) return "";
    const row = (g) => {
      const kinds = [...new Set(g.items.map(([, b]) => b.kind))].sort((a, b) => a === "url" ? -1 : b === "url" ? 1 : 0);
      const what = kinds.map((k) => KIND_LABEL[k] || "").filter(Boolean).join(" + ");
      const sub = [g.where.join(" › "), what].filter(Boolean).join(" · ");
      const states = g.items.map(([, b]) => bindingStatus(b, p));
      const status = states.includes("stale") ? "stale" : states.includes("ok") ? "ok" : "";
      const badge = status === "stale" ? '<span class="avm-badge is-warn" title="插件里还是旧的地址或密钥">待同步</span>' : status === "ok" ? '<span class="avm-badge is-ok" title="和当前配置一致">最新</span>' : "";
      const fps = esc(JSON.stringify(g.items.map(([fp]) => fp)));
      const full = g.items.map(([, b]) => [g.plugin, ...b.place?.path?.length ? b.place.path : [b.label || KIND_LABEL[b.kind] || ""]].filter(Boolean).join(" › ")).join("\n");
      const alias = g.items.map(([, b]) => b.alias).find(Boolean) || "";
      const title = alias || g.plugin;
      const detail = alias ? [g.plugin, sub].filter(Boolean).join(" · ") : sub;
      return `<li data-fps="${fps}" title="${esc(full)}">
            <span class="avm-binding-text"><b>${esc(title)}</b><small>${esc(detail)}</small></span>
            ${badge}
            <button type="button" class="avm-icon-btn" data-act="binding-rename" data-fps="${fps}" data-alias="${esc(alias)}" data-default="${esc(g.plugin)}" title="改名 / 备注" aria-label="给这一处改名或写备注"><i class="fa-solid fa-pen"></i></button>
            <button type="button" class="avm-icon-btn" data-act="binding-sync" data-fps="${fps}" title="把当前${esc(what || "地址 / 密钥")}写进这些输入框" aria-label="同步到这些输入框"><i class="fa-solid fa-rotate"></i></button>
            <button type="button" class="avm-icon-btn" data-act="unbind" data-fps="${fps}" title="解除绑定" aria-label="解除绑定"><i class="fa-solid fa-xmark"></i></button>
        </li>`;
    };
    const refRow = (r) => {
      const id = extRefId(r);
      const where = ["插件设置", r.nameSeen].filter(Boolean).join(" · ");
      return `<li title="${esc(`${r.source} 设置：${id}`)}">
            <span class="avm-binding-text"><b>${esc(r.alias || r.source)}</b><small>${esc(r.alias ? `${r.source} · ${where}` : where)}</small></span>
            <span class="avm-badge" title="保存时自动改成新的地址和密钥">自动</span>
            <button type="button" class="avm-icon-btn" data-act="ref-rename" data-ref="${esc(id)}" title="改名 / 备注" aria-label="给这一处改名或写备注"><i class="fa-solid fa-pen"></i></button>
            <button type="button" class="avm-icon-btn" data-act="ref-unlink" data-ref="${esc(id)}" title="不再同步到这个插件设置" aria-label="解除关联"><i class="fa-solid fa-xmark"></i></button>
        </li>`;
    };
    const rowsHtml = groupBindings(bindings).map(row).join("") + p.extRefs.map(refRow).join("");
    if (!rowsHtml) return "";
    return `<div class="avm-label">已绑定的位置
        <ul class="avm-bindings">${rowsHtml}</ul>
        <span class="avm-hint">改了密钥后点「保存」：插件设置里的副本立即更新，插件输入框下次点进去时自动换成新的。插件窗口开着时，也可以点 <i class="fa-solid fa-rotate"></i> 马上同步。点 <i class="fa-solid fa-pen"></i> 可以给每一处改名、写备注。</span>
    </div>`;
  }
  async function askAlias(current2, fallback) {
    const name = await openModalDialog({
      title: "改名 / 备注",
      text: `留空恢复为：${fallback}`,
      input: { value: current2 || "", placeholder: fallback },
      confirmText: "保存",
      cancelText: "取消"
    });
    if (name === null || name === false || name === void 0) return null;
    return String(name).trim().slice(0, 40);
  }
  function rowFps(el) {
    try {
      const list = JSON.parse(el.dataset.fps || "[]");
      return Array.isArray(list) ? list.filter((x) => typeof x === "string") : [];
    } catch {
      return [];
    }
  }
  function refreshBindings() {
    const p = editId && store.get(editId);
    const form = root.querySelector('[data-role="editor"]');
    if (!p || !form) return;
    const box = form.querySelector(".avm-bindings")?.closest(".avm-label");
    const html = bindingsBlock(p);
    if (box) box.outerHTML = html || "";
    else if (html) form.querySelector(".avm-form-actions")?.insertAdjacentHTML("beforebegin", html);
  }
  async function runEditorProbe(form) {
    const draft = editorDraft(form);
    const epoch = ++editorEpoch;
    const signature = probeSignature(form);
    const isCurrent = () => {
      if (epoch !== editorEpoch || form !== root.querySelector('[data-role="editor"]')) return false;
      if (signature === probeSignature(form)) return true;
      invalidateEditorTest();
      return false;
    };
    probeState = { busy: true };
    refreshTest();
    try {
      const r = await probe(draft);
      if (!isCurrent()) return;
      if (r.stale) return invalidateEditorTest();
      const health = { ok: true, ms: r.ms, at: Date.now(), count: r.models.length, base: r.base };
      const text = `有效 · ${r.ms}ms · ${r.models.length} 个模型${r.via ? `（${r.via}）` : ""}${r.base && r.base !== normalizeUrl(draft.url) ? ` · 实际地址 ${r.base}` : ""}`;
      probeState = { busy: false, ok: true, text, models: r.models, health, signature, key: editorDraft(form).key };
    } catch (err) {
      if (!isCurrent()) return;
      if (err.stale) return invalidateEditorTest();
      probeState = { busy: false, ok: false, text: `无效 · ${err.message || String(err)}`, models: [] };
    }
    refreshTest();
  }
  async function runBalanceCheck(p) {
    checkingBalance.add(p.id);
    render2();
    try {
      const res = await checkBalance(p);
      const cur = store.get(p.id);
      if (cur) {
        cur.balance = res;
        store.save();
      }
      if (res.ok) {
        toastr.success(`「${esc(p.name)}」剩余余额：${esc(res.text)}${res.detail ? `（${esc(res.detail)}）` : ""}`, TITLE2, { timeOut: 2800 });
      } else {
        toastr.info(`「${esc(p.name)}」${esc(res.reason || "暂不支持自动查额")}`, TITLE2, { timeOut: 2600 });
      }
    } finally {
      checkingBalance.delete(p.id);
      render2();
    }
  }
  async function runCardTest(p) {
    testing.add(p.id);
    render2();
    try {
      const r = await probe(p);
      if (r.stale) return;
      toastr.success(`「${esc(p.name)}」连接正常：${r.ms}ms，${r.models.length} 个模型`, TITLE2, { timeOut: 2200 });
    } catch (err) {
      if (err.stale) return;
      toastr.error(`「${esc(p.name)}」${esc(err.message || String(err))}`, TITLE2);
    } finally {
      testing.delete(p.id);
      render2();
    }
  }
  var testingAll = false;
  function updateTestAllBtn() {
    const btn = root?.querySelector('[data-act="test-all"]');
    if (!btn) return;
    btn.disabled = testingAll;
    btn.querySelector("i").className = testingAll ? "fa-solid fa-spinner fa-spin" : "fa-solid fa-stethoscope";
  }
  async function runTestAll() {
    if (testingAll) return;
    if (view !== "list" && view !== "edit") go("list");
    const list = shownProfiles().filter((p) => !testing.has(p.id) && (p.url || p.key || p.stRef && !p.stMissing));
    if (!list.length) return toastr.info("没有可以测试的配置", TITLE2, { timeOut: 1600 });
    testingAll = true;
    updateTestAllBtn();
    for (const p of list) testing.add(p.id);
    render2();
    let ok = 0;
    let bad = 0;
    const one = async (p) => {
      try {
        const r = await probe(p);
        if (!r.stale) ok++;
      } catch (err) {
        if (!err.stale) bad++;
      } finally {
        testing.delete(p.id);
        render2();
      }
    };
    try {
      await Promise.all(hostQueues(list).map(async (queue) => {
        for (const p of queue) await one(p);
      }));
    } finally {
      testingAll = false;
      updateTestAllBtn();
    }
    const text = `测试完成：${ok} 个正常${bad ? `，${bad} 个失败` : ""}`;
    toastr[bad ? "warning" : "success"](text, TITLE2, { timeOut: 2600 });
  }
  async function onClick(e) {
    const selOpt = e.target.closest(".avm-select-opt");
    if (selOpt) {
      e.stopPropagation();
      const wrap = selOpt.closest(".avm-select-wrap");
      const value = selOpt.dataset.selectOpt ?? "";
      const role = wrap?.querySelector(".avm-select-trigger")?.dataset.selectRole || "";
      const hidden = wrap?.querySelector('input[type="hidden"]');
      if (hidden) hidden.value = value;
      const valSpan = wrap?.querySelector(".avm-select-val");
      if (valSpan) valSpan.textContent = selOpt.querySelector("span")?.textContent || "";
      wrap?.querySelectorAll(".avm-select-opt").forEach((btn) => {
        const on = btn === selOpt;
        btn.classList.toggle("is-selected", on);
        btn.setAttribute("aria-selected", String(on));
        btn.querySelector("i.fa-check")?.remove();
        if (on) btn.insertAdjacentHTML("beforeend", '<i class="fa-solid fa-check"></i>');
      });
      closeAllSelects();
      if (role === "sort") {
        listPage = 0;
        store.setOption("sort", normalizeSort(value));
      } else if (role === "syncTarget" && view === "edit") {
        invalidateEditorTest();
      } else if (role === "usageModel") {
        usageModel = value;
        render2();
      } else if (role === "routeProfile") {
        const extId = wrap?.closest("[data-ext]")?.dataset.ext;
        if (extId) {
          const next2 = { profileId: value, model: "" };
          store.setExtensionRoute(extId, next2);
          notifyConsumerRoute(extId, next2);
          const p2 = value ? store.get(value) : null;
          const ext = listRegisteredConsumers().find((c) => c.id === extId);
          toastr.success(`${ext?.name || extId} → ${p2 ? p2.name : "默认首条"}`, TITLE2, { timeOut: 1400 });
          render2();
        }
      } else if (role === "routeBulk") {
        if (value) {
          const consumers = listRegisteredConsumers();
          const target2 = store.get(value);
          store.setAllExtensionRoutes(consumers.map((c) => c.id), value);
          for (const c of consumers) notifyConsumerRoute(c.id, { profileId: value, model: "" });
          toastr.success(`已将全部 ${consumers.length} 个拓展切换到「${target2?.name || value}」`, TITLE2, { timeOut: 1600 });
          render2();
        }
      }
      return;
    }
    const selToggle = e.target.closest('[data-act="select-toggle"]');
    if (selToggle) {
      e.stopPropagation();
      if (selToggle.disabled) return;
      const wrap = selToggle.closest(".avm-select-wrap");
      const willOpen = !wrap.classList.contains("is-open");
      closeAllSelects(willOpen ? wrap : null);
      wrap.classList.toggle("is-open", willOpen);
      selToggle.setAttribute("aria-expanded", String(willOpen));
      const menu = wrap.querySelector(".avm-select-menu");
      if (menu) {
        menu.hidden = !willOpen;
        if (willOpen) menu.querySelector(".is-selected")?.scrollIntoView({ block: "nearest" });
      }
      return;
    }
    if (!e.target.closest(".avm-select-wrap")) {
      closeAllSelects();
    }
    const favBtn = e.target.closest(".avm-model-list [data-fav]");
    if (favBtn) {
      e.stopPropagation();
      return toggleFavModel(favBtn.dataset.fav);
    }
    const tagBtn = e.target.closest("[data-tag]");
    if (tagBtn) {
      listPage = 0;
      tag = tagBtn.dataset.tag;
      return render2();
    }
    const modelItem = e.target.closest(".avm-model-list [data-model]");
    if (modelItem) {
      const chosen = modelItem.dataset.model;
      if (modelSheetMode === "route" && routeModelExtId) {
        const cur = store.getExtensionRoute(routeModelExtId);
        const next2 = { profileId: cur.profileId, model: chosen };
        store.setExtensionRoute(routeModelExtId, { model: chosen });
        notifyConsumerRoute(routeModelExtId, next2);
        const ext = listRegisteredConsumers().find((c) => c.id === routeModelExtId);
        closeModelMenu();
        render2();
        toastr.success(`${ext?.name || routeModelExtId} 模型 → ${chosen}`, TITLE2, { timeOut: 1500 });
        return;
      }
      if (modelSheetMode === "quick") {
        st.applyModel(chosen);
        if (quickModelProfileId) {
          const p2 = store.get(quickModelProfileId);
          if (p2 && p2.model !== chosen) {
            p2.model = chosen;
            store.save();
          }
        }
        closeModelMenu();
        updateHeaderStatus();
        render2();
        toastr.success(`已切换模型：${chosen}`, TITLE2, { timeOut: 1500 });
        return;
      }
      setModel(chosen);
      return closeModelMenu();
    }
    if (selecting && view === "list") {
      const card2 = e.target.closest(".avm-card[data-id]");
      if (card2 && !e.target.closest(".avm-card-check")) {
        e.preventDefault();
        const id2 = card2.dataset.id;
        selected.has(id2) ? selected.delete(id2) : selected.add(id2);
        return render2();
      }
    }
    const mainTab = e.target.closest("[data-main-tab]");
    if (mainTab) {
      return go(mainTab.dataset.mainTab);
    }
    const el = e.target.closest("[data-act], [data-view-btn]");
    if (!el || el.disabled) return;
    if (el.dataset.viewBtn) {
      if (el.dataset.viewBtn === "import") return startImport();
      return go(view === el.dataset.viewBtn ? "list" : el.dataset.viewBtn);
    }
    const id = el.closest("[data-id]")?.dataset.id;
    const p = id && store.get(id);
    const form = root.querySelector('[data-role="editor"]');
    switch (el.dataset.act) {
      case "route-pick-model": {
        const extId = el.dataset.ext;
        if (extId) return openRouteModelMenu(extId);
        return;
      }
      case "route-clear-model": {
        const extId = el.dataset.ext;
        if (extId) {
          const cur = store.getExtensionRoute(extId);
          store.setExtensionRoute(extId, { model: "" });
          notifyConsumerRoute(extId, { profileId: cur.profileId, model: "" });
          toastr.success("已恢复跟随渠道默认模型", TITLE2, { timeOut: 1200 });
          render2();
        }
        return;
      }
      case "export-backup":
        return handleBackup();
      case "restore-backup":
        return root.querySelector('[data-role="backup-file"]').click();
      case "prev-page":
      case "next-page": {
        const step = el.dataset.act === "next-page" ? 1 : -1;
        if (view === "list") listPage += step;
        else if (importState.openGroup === null) importState.groupPage += step;
        else importState.memberPage += step;
        render2();
        root.querySelector(".avm-body").scrollTop = 0;
        return;
      }
      case "open-group":
      case "close-group":
        importState.openGroup = el.dataset.act === "open-group" ? Number(el.dataset.group) : null;
        importState.memberPage = 0;
        render2();
        root.querySelector(".avm-body").scrollTop = 0;
        return;
      case "review-copies":
        reviewCopies = !reviewCopies;
        listPage = 0;
        selected.clear();
        selecting = false;
        return render2();
      case "close":
        return closePanel();
      case "hot-refresh": {
        const icon = el.querySelector("i");
        icon?.classList.add("fa-spin");
        updateHeaderStatus();
        render2({ force: view !== "edit" });
        try {
          const updated = await reloadNow({ silentIfSame: true });
          if (!updated) {
            toastr.success("已刷新，当前已是最新版本", TITLE2, { timeOut: 1600 });
          }
        } finally {
          icon?.classList.remove("fa-spin");
        }
        return;
      }
      case "test-all":
        return runTestAll();
      case "check-update": {
        el.disabled = true;
        const s = await checkForUpdates({ prompt: false, manual: true });
        toastr[s.error ? "error" : s.updatable ? "info" : "success"](s.error ? `检查失败：${esc(s.error)}` : s.updatable ? `有新版本${s.remote ? ` ${esc(s.remote)}` : ""}` : "已是最新版本", TITLE2, { timeOut: s.error ? 8e3 : 2e3 });
        return view === "settings" && render2();
      }
      case "run-update": {
        el.disabled = true;
        if (!await runUpdate()) el.disabled = false;
        return;
      }
      case "changelog":
        return showChangelog();
      case "new":
        return go("edit", null);
      case "edit":
        return go("edit", id);
      case "back":
        return go("list");
      case "import":
        return startImport();
      case "copy-url":
        return p && copy(p.url, "地址");
      case "copy-key": {
        if (!p) return;
        const key = await resolveKey(p);
        if (key) return copy(key, "密钥");
        return toastr.warning("酒馆只给了掩码，复制不了原文", TITLE2);
      }
      case "sync": {
        if (!p) return;
        el.disabled = true;
        try {
          const slot = await syncToST(p);
          const cur = store.get(p.id) || p;
          toastr.success(`酒馆的「${esc(slot)}」现在使用「${esc(cur.name)}」${cur.model ? `，模型切到 ${esc(cur.model)}` : ""}`, TITLE2);
        } catch (err) {
          toastr.error(esc(err.message || String(err)), TITLE2);
        } finally {
          render2();
        }
        return;
      }
      case "toggle-key": {
        const input = form?.querySelector('[name="key"]');
        if (!input) return;
        const masked = input.classList.toggle("avm-masked");
        el.querySelector("i").className = `fa-solid ${masked ? "fa-eye" : "fa-eye-slash"}`;
        return;
      }
      case "reveal": {
        const cur = store.get(editId);
        const epoch = editorEpoch;
        const signature = probeSignature(form);
        const key = cur && await resolveKey(cur);
        if (epoch !== editorEpoch || form !== root.querySelector('[data-role="editor"]') || signature !== probeSignature(form)) return;
        if (key) {
          form.querySelector('[name="key"]').value = key;
          invalidateEditorTest();
          toastr.success("已从酒馆读到密钥原文", TITLE2, { timeOut: 1500 });
        } else {
          toastr.warning("酒馆不允许读取原文（config.yaml 里的 allowKeysExposure 是关的）", TITLE2);
        }
        return;
      }
      case "parse": {
        const { url, key } = parseCredentialText(form.querySelector('[data-role="paste"]').value);
        if (!url && !key) return toastr.warning("没认出地址或密钥", TITLE2);
        if (url) form.querySelector('[name="url"]').value = url;
        if (key) form.querySelector('[name="key"]').value = key;
        invalidateEditorTest();
        const name = form.querySelector('[name="name"]');
        if (!name.value && url) name.placeholder = hostOf(url);
        toastr.success(`识别到${[url && "地址", key && "密钥"].filter(Boolean).join("和")}`, TITLE2, { timeOut: 1500 });
        return;
      }
      case "pull-st-params": {
        e.preventDefault();
        e.stopPropagation();
        if (!form) return;
        const details = form.querySelector(".avm-extra-params");
        if (details) details.open = true;
        const params = st.readAdditionalParams();
        if (!params.includeBody.trim() && !params.excludeBody.trim() && !params.includeHeaders.trim()) {
          return toastr.info("酒馆当前没有设置附加参数", TITLE2, { timeOut: 1600 });
        }
        form.querySelector('[name="includeBody"]').value = params.includeBody;
        form.querySelector('[name="excludeBody"]').value = params.excludeBody;
        form.querySelector('[name="includeHeaders"]').value = params.includeHeaders;
        toastr.success("已读取酒馆当前的附加参数", TITLE2, { timeOut: 1600 });
        return;
      }
      case "probe":
        return form && runEditorProbe(form);
      case "test":
        return p && !testing.has(p.id) && runCardTest(p);
      case "balance":
        return p && !checkingBalance.has(p.id) && runBalanceCheck(p);
      case "wallet-edit": {
        if (!p) return;
        const res = await openWalletDialog(p);
        if (!res) return;
        const cur = store.get(p.id);
        if (!cur) return;
        if (res.clear) {
          cur.manualBalance = null;
          store.save();
          toastr.info(`已清除「${esc(cur.name)}」的手工余额`, TITLE2, { timeOut: 1600 });
          return render2();
        }
        cur.manualBalance = res.amount != null || res.newApiUser || res.systemToken || res.modelPrices ? {
          amount: res.amount,
          currency: res.currency || "CNY",
          inputPrice: res.inputPrice,
          outputPrice: res.outputPrice,
          modelPrices: res.modelPrices || "",
          newApiUser: res.newApiUser || "",
          systemToken: res.systemToken || "",
          updatedAt: Date.now()
        } : null;
        store.save();
        toastr.success(`已保存「${esc(cur.name)}」钱包配置`, TITLE2, { timeOut: 1800 });
        return render2();
      }
      case "toggle-card-mode": {
        const next2 = store.options.cardMode === "compact" ? "full" : "compact";
        expandedCards.clear();
        store.setOption("cardMode", next2);
        return render2();
      }
      case "toggle-expand": {
        if (!id) return;
        if (expandedCards.has(id)) expandedCards.delete(id);
        else expandedCards.add(id);
        return render2();
      }
      case "usage-range": {
        usageRange = el.dataset.range || "today";
        return render2();
      }
      case "usage-current-model": {
        usageModel = usageModel === "__current__" ? "" : "__current__";
        return render2();
      }
      case "usage-pick-model": {
        const m = el.dataset.model || "";
        if (!m) return;
        const curStModel = st.currentModel();
        const resolved = usageModel === "__current__" ? curStModel : usageModel;
        usageModel = resolved === m ? "" : m;
        return render2();
      }
      case "usage-metrics-toggle": {
        usageMetricsOpen = !usageMetricsOpen;
        return render2();
      }
      case "usage-metric-toggle": {
        const metric = el.dataset.metric;
        if (!metric) return;
        const cur = [...selectedUsageMetrics()];
        const idx = cur.indexOf(metric);
        if (idx >= 0) {
          if (cur.length <= 1) return;
          cur.splice(idx, 1);
        } else {
          cur.push(metric);
        }
        const ordered = USAGE_METRIC_DEFS.map((d) => d.id).filter((id2) => cur.includes(id2));
        store.setOption("usageMetrics", ordered);
        return render2();
      }
      case "usage-clear": {
        if (!await confirmDialog("清空用量统计记录？", "将清空本地保存的调用历史与统计数据，不会影响已保存的 API 配置和手工余额。")) return;
        clearUsageRecords();
        toastr.success("已清空用量记录", TITLE2, { timeOut: 1600 });
        return render2();
      }
      case "unbind": {
        for (const fp of rowFps(el)) store.unbind(fp);
        return refreshBindings();
      }
      case "binding-rename": {
        const alias = await askAlias(el.dataset.alias, el.dataset.default);
        if (alias === null) return;
        for (const fp of rowFps(el)) store.updateBinding(fp, { alias });
        return refreshBindings();
      }
      case "ref-rename":
      case "ref-unlink": {
        const cur = editId && store.get(editId);
        const ref = cur?.extRefs.find((r) => extRefId(r) === el.dataset.ref);
        if (!ref) return;
        if (el.dataset.act === "ref-unlink") {
          cur.extRefs = cur.extRefs.filter((r) => r !== ref);
        } else {
          const alias = await askAlias(ref.alias, ref.source);
          if (alias === null) return;
          ref.alias = alias;
        }
        store.save();
        return refreshBindings();
      }
      case "binding-sync": {
        if (form && editorDraft(form).key !== (store.get(editId)?.key || "")) {
          return toastr.warning("密钥改了还没保存，先点「保存」再同步", TITLE2);
        }
        const results = [];
        for (const fp of rowFps(el)) results.push(await syncBinding(fp));
        const r = ["done", "same", "absent", "nodata"].find((x) => results.includes(x)) || "";
        toastr[r === "done" || r === "same" ? "success" : "info"](syncLabel[r] || "没有同步", TITLE2, { timeOut: 1600 });
        return refreshBindings();
      }
      case "head-model-pick":
        return openQuickModelMenu();
      case "model-toggle":
        return modelSheetOpen() ? closeModelMenu() : openModelMenu();
      case "model-close":
        return closeModelMenu();
      case "model-clear": {
        setModel("");
        root.querySelector('[name="model"]')?.focus({ preventScroll: true });
        return;
      }
      case "delete": {
        const cur = store.get(editId);
        if (!cur) return;
        const note = cur.stRef ? "只删除管理器里的记录，酒馆里保存的密钥不受影响。" : "删除后无法恢复。";
        if (!await confirmDialog(`删除「${cur.name}」？`, note)) return;
        store.remove(cur.id);
        return go("list");
      }
      case "card-delete": {
        if (!p) return;
        if (armedDelete !== p.id) {
          armedDelete = p.id;
          clearTimeout(armTimer);
          armTimer = setTimeout(() => {
            armedDelete = null;
            render2();
          }, 4e3);
          return render2();
        }
        armedDelete = null;
        clearTimeout(armTimer);
        store.remove(p.id);
        toastr.success(`已删除「${esc(p.name)}」${p.stRef || p.proxyRef || p.extRefs.length ? "，酒馆和插件里的原数据没动" : ""}`, TITLE2, { timeOut: 2e3 });
        return render2();
      }
      case "move-up":
      case "move-down": {
        if (!p) return;
        const next2 = moveInOrder(store.options.order, shownProfiles(), p.id, el.dataset.act === "move-up" ? -1 : 1);
        if (!next2) return;
        store.setOption("order", next2);
        root.querySelector(`.avm-card[data-id="${CSS.escape(p.id)}"] [data-act="${el.dataset.act}"]`)?.focus({ preventScroll: false });
        return;
      }
      case "dedupe-st": {
        if (dedupeJob) return;
        dedupeJob = { done: 0, total: 0 };
        el.disabled = true;
        const showProgress = () => {
          const b = root.querySelector('[data-act="dedupe-st"]');
          if (b) b.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i>${dedupeJob.done} / ${dedupeJob.total}`;
        };
        try {
          const { canView, groups } = await st.duplicates();
          if (!canView) {
            toastr.warning("酒馆没开 allowKeysExposure，只能看到掩码，没法判断哪些是重复的。在 config.yaml 设为 true 并重启后再试", TITLE2, { timeOut: 7e3 });
            return;
          }
          const n = groups.reduce((sum, g) => sum + g.drop.length, 0);
          if (!n) {
            toastr.success("没有重复的密钥", TITLE2, { timeOut: 2e3 });
            return;
          }
          const ok = await confirmDialog(
            `删除 ${n} 个重复的密钥？`,
            `共 ${groups.length} 组相同的密钥，每组保留一份（正在用的那份优先），其余 ${n} 份从酒馆的「管理密钥」里删除。不会影响能否连接。`
          );
          if (!ok) return;
          const cmProfiles = ctx7.extensionSettings?.connectionManager?.profiles || [];
          let done = 0;
          let failed = 0;
          dedupeJob.total = n;
          showProgress();
          for (const g of groups) {
            const ids = new Set(g.drop.map((s) => s.id));
            for (const p2 of store.profiles) {
              if (p2.stRef?.key === g.key && ids.has(p2.stRef.id)) p2.stRef = { key: g.key, id: g.keep.id };
            }
            for (const cp of cmProfiles) {
              if (ids.has(cp?.["secret-id"])) cp["secret-id"] = g.keep.id;
            }
            const r = await st.removeMany(g.key, [...ids], (d) => {
              dedupeJob.done = done + d;
              showProgress();
            });
            done += ids.size;
            failed += r.failed.length;
          }
          ctx7.saveSettingsDebounced();
          store.save();
          await reconcile();
          if (failed) toastr.warning(`已删除 ${n - failed} 个重复的密钥，${failed} 个没删掉，可以再点一次「检查」`, TITLE2, { timeOut: 6e3 });
          else toastr.success(`已删除 ${n} 个重复的密钥`, TITLE2, { timeOut: 2500 });
        } catch (err) {
          toastr.error(esc(err.message || String(err)), TITLE2);
        } finally {
          dedupeJob = null;
          if (view === "settings") render2();
        }
        return;
      }
      case "select-mode": {
        selecting = !selecting;
        selected.clear();
        armedDelete = null;
        return render2();
      }
      case "select-all": {
        const ids = shownProfiles().map((x) => x.id);
        const all = ids.length > 0 && ids.every((id2) => selected.has(id2));
        for (const id2 of ids) all ? selected.delete(id2) : selected.add(id2);
        return render2();
      }
      case "delete-selected": {
        const picks = [...selected].map((id2) => store.get(id2)).filter(Boolean);
        if (!picks.length) return;
        const names = picks.slice(0, 5).map((x) => `「${x.name}」`).join("、") + (picks.length > 5 ? ` 等 ${picks.length} 个` : "");
        const ok = await confirmDialog(
          `删除选中的 ${picks.length} 个配置？`,
          `${names}

只删除管理器里的记录和输入框绑定，酒馆里的密钥、代理预设和各插件自己的设置都不会动。删除后无法恢复。`
        );
        if (!ok) return;
        store.removeMany(picks.map((x) => x.id));
        selected.clear();
        selecting = false;
        toastr.success(`已删除 ${picks.length} 个配置`, TITLE2, { timeOut: 2e3 });
        return render2();
      }
      case "clear-all": {
        const n = store.profiles.length;
        if (!n) return;
        const ok = await confirmDialog(
          `清空全部 ${n} 个配置？`,
          "只清空管理器里的记录和输入框绑定，酒馆里的密钥、代理预设和各插件自己的设置都不会动。清空后可以用「扫描」重新导入。"
        );
        if (!ok) return;
        store.clearAll();
        toastr.success(`已清空 ${n} 个配置`, TITLE2, { timeOut: 2e3 });
        return render2();
      }
      case "pick-all": {
        const s = importState;
        if (!s?.items) return;
        s.picked = s.picked.size ? /* @__PURE__ */ new Set() : new Set(s.defaults);
        return render2();
      }
      case "do-import": {
        const s = importState;
        const { added, linked } = importItems([...s.picked].map((i) => s.items[i]));
        toastr.success(`导入 ${added} 个${linked ? `，补全 ${linked} 个已有配置` : ""}`, TITLE2);
        return go("list");
      }
    }
  }
  function onInput(e) {
    if (e.target.dataset.role === "fab-size") {
      fabSizeEditing = true;
      const size = normalizeFabSize(Number(e.target.value));
      root.querySelector('[data-role="fab-size-value"]').textContent = `${size} px`;
      root.querySelector('[data-role="fab-size-preview"]').style.setProperty("--avm-fab-size", `${size}px`);
    } else if (e.target.dataset.role === "query") {
      query = e.target.value;
      listPage = 0;
      if (!e.isComposing && !queryComposing) render2();
    } else if (view === "edit" && ["url", "key"].includes(e.target.name)) {
      invalidateEditorTest();
    } else if (e.target.dataset.role === "model-search") {
      renderModelList();
    } else if (view === "edit" && e.target.name === "model") {
      const clear = root.querySelector('[data-act="model-clear"]');
      if (clear) clear.hidden = !e.target.value;
    }
  }
  function onChange2(e) {
    const t = e.target;
    if (t.dataset.role === "backup-file") {
      const file = t.files?.[0];
      t.value = "";
      if (file) void handleBackup(file);
      return;
    }
    if (t.dataset.role === "theme" && t.checked) {
      const focused = document.activeElement === t;
      store.setOption("theme", normalizeTheme(t.value));
      if (focused) root.querySelector('[name="avm-theme"]:checked')?.focus({ preventScroll: true });
      return;
    }
    if (t.dataset.role === "select") {
      const id = t.closest("[data-id]")?.dataset.id;
      if (id) t.checked ? selected.add(id) : selected.delete(id);
      return render2();
    }
    if (t.dataset.role === "sort") {
      listPage = 0;
      store.setOption("sort", normalizeSort(t.value));
      return;
    }
    if (t.dataset.role === "preset-api-protection") {
      presetProtection.setEnabled(t.checked);
      return;
    }
    if (t.dataset.role === "fab-size") {
      fabSizeEditing = false;
      const focused = document.activeElement === t;
      store.setOption("fabSize", normalizeFabSize(Number(t.value)));
      if (focused) root.querySelector('[data-role="fab-size"]')?.focus({ preventScroll: true });
      return;
    }
    if (view === "edit" && ["url", "key", "syncTarget"].includes(t.name)) invalidateEditorTest();
    if (t.dataset.opt) store.setOption(t.dataset.opt, t.checked);
    if (t.dataset.pick !== void 0 && importState) {
      const i = Number(t.dataset.pick);
      if (t.checked) importState.picked.add(i);
      else importState.picked.delete(i);
      render2();
    }
  }
  var fab = null;
  var panelBackdrop = null;
  var panelDialog = null;
  var backdropPressed = false;
  var pageLayer = false;
  var layerCheck = 0;
  function verifyMobileLayer() {
    clearTimeout(layerCheck);
    layerCheck = setTimeout(() => {
      if (!isCompact() || !root?.classList.contains("is-open") || document.hidden) return;
      const targetEl = modelSheetOpen() ? modelSheet : root.querySelector('[data-act="close"]');
      if (!targetEl) return;
      const r = targetEl.getBoundingClientRect();
      const hit = r.width && r.height ? document.elementFromPoint(r.left + Math.min(r.width / 2, 24), r.top + Math.min(r.height / 2, 24)) : null;
      const visible = (el) => Number(getComputedStyle(el).opacity) > 0 && getComputedStyle(el).visibility === "visible";
      if (r.width && r.height && (root.querySelector(".avm-body")?.clientHeight || 0) > 0 && hit && root.contains(hit) && visible(root) && (!panelDialog?.open || visible(panelDialog))) return;
      if (!pageLayer) {
        usePageLayer();
        verifyMobileLayer();
      } else {
        closePanel();
        globalThis.toastr?.warning("当前页面遮住了管理器，请关闭其他弹窗后重试。", TITLE2);
      }
    }, 60);
  }
  function updatePanelLayer() {
    if (!isCompact() || !root.classList.contains("is-open")) {
      clearTimeout(layerCheck);
      pageLayer = false;
      backdropPressed = false;
      root.classList.remove("avm-page-sheet");
      panelBackdrop?.remove();
      if (panelDialog?.open) {
        try {
          panelDialog.close();
        } catch {
        }
      }
      if (root.parentElement !== document.body) document.body.append(root);
      return;
    }
    if (pageLayer) {
      usePageLayer();
      return;
    }
    if (!panelBackdrop) {
      panelBackdrop = Object.assign(document.createElement("div"), { className: "avm-root avm-backdrop avm-panel-backdrop" });
      const stopProp = (e) => e.stopPropagation();
      for (const ev of ["pointerdown", "mousedown", "touchstart"]) panelBackdrop.addEventListener(ev, stopProp, { passive: true });
      const downEvent = window.PointerEvent ? "pointerdown" : "touchstart";
      panelBackdrop.addEventListener(downEvent, () => {
        backdropPressed = true;
      }, { passive: true });
      if (!window.PointerEvent) panelBackdrop.addEventListener("mousedown", () => {
        backdropPressed = true;
      });
      panelBackdrop.addEventListener(window.PointerEvent ? "pointercancel" : "touchcancel", () => {
        backdropPressed = false;
      });
      panelBackdrop.addEventListener("click", (e) => {
        e.preventDefault();
        e.stopPropagation();
        if (!backdropPressed) return;
        backdropPressed = false;
        closePanel();
      });
    }
    if (!panelDialog && typeof HTMLDialogElement !== "undefined" && typeof HTMLDialogElement.prototype.showModal === "function") {
      panelDialog = Object.assign(document.createElement("dialog"), { className: "avm-root avm-panel-layer" });
      panelDialog.setAttribute("aria-label", TITLE2);
      panelDialog.addEventListener("cancel", (e) => {
        e.preventDefault();
        closePanel();
      });
      document.body.append(panelDialog);
    }
    if (panelDialog) {
      if (root.parentElement !== panelDialog) panelDialog.append(panelBackdrop, root);
      root.style.removeProperty("--avm-sheet-bottom");
      Object.assign(panelBackdrop.style, { top: "", height: "", bottom: "" });
      if (!panelDialog.open) {
        try {
          panelDialog.showModal();
          verifyMobileLayer();
        } catch (err) {
          console.warn("[API Vault] showModal failed, using the page layer", err);
          usePageLayer();
          verifyMobileLayer();
        }
      }
    } else {
      usePageLayer();
      verifyMobileLayer();
    }
  }
  function usePageLayer() {
    pageLayer = true;
    if (panelDialog?.open) panelDialog.close();
    root.classList.add("avm-page-sheet");
    if (root.parentElement !== document.body || !panelBackdrop.isConnected) document.body.append(panelBackdrop, root);
    const probe2 = Object.assign(document.createElement("div"), { className: "avm-root" });
    probe2.style.cssText = "position:fixed;left:0;top:0;bottom:0;width:0;visibility:hidden;pointer-events:none";
    document.body.append(probe2);
    const r = probe2.getBoundingClientRect();
    probe2.remove();
    const h = window.innerHeight || document.documentElement.clientHeight;
    const shift = Math.round(r.bottom - h);
    root.style.setProperty("--avm-sheet-bottom", `${shift}px`);
    Object.assign(panelBackdrop.style, { top: `${-r.top}px`, height: `${h}px`, bottom: "auto" });
  }
  function fabEnabled() {
    const v = store.options.fab;
    return v === "auto" ? isTouch() || isCompact() : !!v;
  }
  function updateFab() {
    const on = fabEnabled();
    if (on && !fab) {
      fab = createFab({
        onTap: () => togglePanel(),
        getPos: () => store.options.fabPos,
        setPos: (pos) => store.setOption("fabPos", pos),
        getSize: () => store.options.fabSize
      });
    }
    if (fab) {
      fab.button.hidden = !on || root.classList.contains("is-open");
      fab.refresh();
    }
  }
  function isPanelOpen() {
    return !!root?.classList.contains("is-open");
  }
  function openPanel2() {
    closeModelMenu();
    closeAllSelects();
    closeAllDialogs();
    document.querySelectorAll(".avm-model-sheet").forEach((el) => el.remove());
    backdropPressed = false;
    pageLayer = false;
    syncViewport();
    void root.offsetWidth;
    root.classList.add("is-open");
    root.setAttribute("aria-hidden", "false");
    if (view === "import" && !importState) view = "list";
    updateHeaderStatus();
    render2();
    updatePanelLayer();
    updateFab();
  }
  function closePanel() {
    closeModelMenu();
    closeAllSelects();
    closeAllDialogs();
    clearTimeout(layerCheck);
    backdropPressed = false;
    pageLayer = false;
    root.classList.remove("is-open");
    root.setAttribute("aria-hidden", "true");
    root.style.transform = "";
    updatePanelLayer();
    updateFab();
  }
  function togglePanel() {
    if (root.classList.contains("is-open")) closePanel();
    else openPanel2();
  }
  function initPanel(context) {
    ctx7 = context;
    applyTheme();
    root = document.createElement("div");
    root.setAttribute("role", "region");
    root.className = "avm-root avm-panel";
    root.setAttribute("aria-label", TITLE2);
    root.setAttribute("aria-hidden", "true");
    root.innerHTML = `
        <header class="avm-head">
            <div class="avm-grabber" aria-hidden="true"></div>
            <div class="avm-head-top">
                <div class="avm-head-channel-row">
                    <span class="avm-status-dot" aria-hidden="true"></span>
                    <span class="avm-channel-pill" data-role="head-channel">未连接</span>
                </div>
                <nav class="avm-head-actions">
                    <button type="button" class="avm-icon-btn" data-act="hot-refresh" title="刷新并检查热更新" aria-label="刷新并检查热更新"><i class="fa-solid fa-arrows-rotate"></i></button>
                    <button type="button" class="avm-icon-btn" data-act="test-all" title="一键测试列表里显示的全部配置（只拉模型列表，不消耗额度）" aria-label="一键测试全部配置"><i class="fa-solid fa-stethoscope"></i></button>
                    <button type="button" class="avm-icon-btn" data-view-btn="import" title="从酒馆导入" aria-label="从酒馆导入"><i class="fa-solid fa-file-import"></i></button>
                    <button type="button" class="avm-icon-btn" data-view-btn="settings" title="设置" aria-label="设置"><i class="fa-solid fa-sliders"></i></button>
                    <button type="button" class="avm-icon-btn" data-act="close" title="关闭" aria-label="关闭"><i class="fa-solid fa-xmark"></i></button>
                </nav>
            </div>
            <button type="button" class="avm-head-model-bar" data-act="head-model-pick" title="点击切换当前渠道模型" aria-label="切换当前渠道模型">
                <span class="avm-model-tag">MODEL</span>
                <span class="avm-header-model" data-role="head-model">未选择模型</span>
                <i class="fa-solid fa-chevron-down avm-head-model-caret" aria-hidden="true"></i>
            </button>
        </header>
        <div class="avm-main-tabs" role="tablist">
            <button type="button" class="avm-main-tab is-on" data-main-tab="list" role="tab">配置</button>
            <button type="button" class="avm-main-tab" data-main-tab="routes" role="tab">拓展</button>
            <button type="button" class="avm-main-tab" data-main-tab="usage" role="tab">用量</button>
        </div>
        <input type="file" accept=".json,application/json" data-role="backup-file" hidden>
        <div class="avm-body"></div>`;
    document.body.append(root);
    updateHeaderStatus();
    const stopProp = (e) => e.stopPropagation();
    for (const ev of ["pointerdown", "mousedown", "touchstart", "click"]) root.addEventListener(ev, stopProp);
    root.addEventListener("click", (e) => onClick(e).catch((err) => console.error("[STAPI]", err)));
    root.addEventListener("input", onInput);
    root.addEventListener("pointerdown", (e) => {
      if (e.target.dataset.role === "fab-size") fabSizeEditing = true;
    });
    const finishSizeInput = () => {
      fabSizeEditing = false;
      if (fabRenderPending) requestAnimationFrame(() => render2());
    };
    const sig = { signal: hostSignal };
    window.addEventListener("pointerup", finishSizeInput, sig);
    window.addEventListener("pointercancel", finishSizeInput, sig);
    root.addEventListener("focusout", (e) => {
      if (e.target.dataset.role === "fab-size") finishSizeInput();
    });
    root.addEventListener("compositionstart", (e) => {
      if (e.target.dataset.role === "query") queryComposing = true;
    });
    root.addEventListener("compositionend", (e) => {
      if (e.target.dataset.role === "query") {
        queryComposing = false;
        onInput(e);
      }
    });
    root.addEventListener("change", onChange2);
    root.addEventListener("submit", (e) => {
      e.preventDefault();
      saveForm(e.target).catch((err) => console.error("[STAPI]", err));
    });
    root.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        e.preventDefault();
        e.stopPropagation();
        if (root.querySelector(".avm-select-wrap.is-open")) closeAllSelects();
        else if (modelSheetOpen()) closeModelMenu();
        else if (view !== "list") go("list");
        else closePanel();
      }
    });
    swipeToClose(root.querySelector(".avm-head"), root, () => closePanel());
    trackViewport();
    window.addEventListener("resize", () => {
      updatePanelLayer();
      updateFab();
    }, sig);
    window.addEventListener("stapi:consumers-changed", () => {
      if (view === "routes") render2();
    }, sig);
    window.addEventListener("stapi:route-updated-from-ext", () => {
      if (view === "routes") render2();
    }, sig);
    store.onChange(() => {
      applyTheme();
      updateFab();
      updateHeaderStatus();
      if (view !== "edit") render2();
      else if (probeState?.ok) {
        const form = root.querySelector('[data-role="editor"]');
        if (form && !testedDraftMatches(form)) invalidateEditorTest();
      }
    });
    onUpdateState(() => {
      updateBadges();
      if (view === "settings") render2();
    });
    const offUsage = onUsageChange(() => {
      if (view === "usage" || view === "list") render2();
    });
    onCleanup(() => {
      offUsage?.();
      clearTimeout(layerCheck);
      clearTimeout(armTimer);
      closeModelMenu();
      closeAllSelects();
      if (panelDialog?.open) {
        try {
          panelDialog.close();
        } catch {
        }
      }
      panelDialog?.remove();
      panelBackdrop?.remove();
      root?.remove();
      fab?.button?.remove();
      document.querySelectorAll(".avm-dialog-overlay").forEach((el) => el.remove());
    });
    updateFab();
  }

  // src/autoconnect.js
  var MEMO = "avm_last_connection";
  var BUTTONS = {
    openai: "#api_button_openai",
    kobold: "#api_button",
    novel: "#api_button_novel",
    textgenerationwebui: "#api_button_textgenerationwebui"
  };
  var DELAYS = [4e3, 8e3, 15e3];
  var WAIT_RESULT = 12e3;
  var ctx8 = null;
  var attempt = 0;
  var timer = 0;
  var started = false;
  var stopped = false;
  var live = () => globalThis.SillyTavern?.getContext?.() || ctx8;
  var storage = () => ctx8?.accountStorage || globalThis.localStorage;
  function current() {
    const c = live();
    const api = c?.mainApi;
    if (!api) return null;
    const source = api === "openai" ? c.chatCompletionSettings?.chat_completion_source || "" : "";
    return { api, source };
  }
  function readMemo() {
    try {
      const m = JSON.parse(storage()?.getItem(MEMO) || "null");
      return m && typeof m.api === "string" ? m : null;
    } catch {
      return null;
    }
  }
  function writeMemo(value) {
    try {
      storage()?.setItem(MEMO, JSON.stringify(value));
    } catch {
    }
  }
  var isOnline = (status) => !!status && status !== "no_connection";
  var isChecking = () => !!document.querySelector(".api_button.disabled");
  function stop() {
    stopped = true;
    clearTimeout(timer);
  }
  function next() {
    if (stopped || attempt >= DELAYS.length) return;
    timer = setTimeout(tryConnect, DELAYS[attempt]);
  }
  function tryConnect() {
    if (stopped || !store.options.autoConnect) return;
    const c = live();
    if (isOnline(c?.onlineStatus)) return stop();
    const memo = readMemo();
    const now = current();
    if (!memo || !now || memo.api !== now.api || (memo.source || "") !== now.source) return stop();
    const button = BUTTONS[now.api] && document.querySelector(BUTTONS[now.api]);
    if (!button) return stop();
    if (now.api === "textgenerationwebui" && [...document.querySelectorAll('#textgenerationwebui_api input[id^="api_key_"], #api_key_vllm')].some((el) => el.value.trim())) {
      return stop();
    }
    attempt++;
    if (isChecking()) {
      if (attempt < DELAYS.length) timer = setTimeout(tryConnect, WAIT_RESULT);
      return;
    }
    const $ = globalThis.jQuery;
    if ($) $(button).trigger("click");
    else button.click();
    next();
  }
  function initAutoConnect(context) {
    ctx8 = context;
    const { eventSource, eventTypes } = context;
    if (eventTypes?.ONLINE_STATUS_CHANGED) {
      eventSource.on(eventTypes.ONLINE_STATUS_CHANGED, (status) => {
        if (!isOnline(status)) return;
        const now = current();
        if (now) writeMemo({ ...now, at: Date.now() });
        stop();
      });
    }
    const start = () => {
      if (started) return;
      started = true;
      next();
    };
    if (eventTypes?.APP_READY) eventSource.on(eventTypes.APP_READY, start);
    setTimeout(start, 6e3);
  }

  // src/main.js
  function addMenuEntry() {
    const menu = document.getElementById("extensionsMenu");
    if (!menu) return;
    document.getElementById("avm_menu_entry")?.remove();
    const item = document.createElement("div");
    item.id = "avm_menu_entry";
    item.className = "list-group-item flex-container flexGap5 interactable";
    item.tabIndex = 0;
    item.title = "STAPI · Alt+K";
    item.innerHTML = '<div class="fa-fw fa-solid fa-key extensionsMenuExtensionButton"></div><span>API</span>';
    item.addEventListener("click", () => openPanel2());
    item.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openPanel2();
      }
    });
    menu.append(item);
    onCleanup(() => item.remove());
  }
  function registerSlashCommand(ctx9) {
    try {
      ctx9.registerSlashCommand?.("stapi", () => {
        togglePanel();
        return "";
      }, ["apivault", "apimgr", "api"], "– 打开 / 关闭 STAPI", true, true);
    } catch (err) {
      console.warn("[STAPI] slash command not registered", err);
    }
  }
  async function init() {
    const ctx9 = host.SillyTavern?.getContext?.();
    if (!ctx9) {
      host.setTimeout(() => {
        init().catch((err) => console.error("[STAPI] failed to start", err));
      }, 400);
      return;
    }
    const prevState = registerRuntime({
      getState: () => ({ wasOpen: isPanelOpen() }),
      openPanel: openPanel2,
      closePanel,
      togglePanel
    });
    injectHostStyles();
    store.init(ctx9);
    initPresetProtection(ctx9);
    st.init(ctx9);
    proxy.init(ctx9);
    initSync(ctx9);
    initCapture(saveCaptured);
    primeCapture();
    initProbe(ctx9);
    initPanel(ctx9);
    initFill({ openPanel: openPanel2 });
    document.getElementById("avm_settings")?.remove();
    addMenuEntry();
    registerSlashCommand(ctx9);
    initUpdates(ctx9);
    initAutoConnect(ctx9);
    initUsage();
    publishActiveProfile();
    const unsubActive = store.onChange(() => publishActiveProfile());
    onCleanup(() => {
      unsubActive();
      try {
        delete window.__STAPI_ACTIVE_PROFILE__;
      } catch {
      }
    });
    document.getElementById("extensionsMenuButton")?.addEventListener("click", () => {
      setTimeout(() => {
        if (!document.getElementById("avm_menu_entry")) addMenuEntry();
        updateBadges();
      }, 0);
    }, { signal: hostSignal });
    const { eventSource, eventTypes } = ctx9;
    const on = (name, fn) => {
      const evt = eventTypes?.[name];
      if (!evt || !eventSource?.on) return;
      eventSource.on(evt, fn);
      onCleanup(() => {
        try {
          eventSource.removeListener?.(evt, fn);
        } catch {
        }
        try {
          eventSource.off?.(evt, fn);
        } catch {
        }
      });
    };
    on("MAIN_API_CHANGED", () => store.notify());
    on("CHATCOMPLETION_SOURCE_CHANGED", () => store.notify());
    on("CHATCOMPLETION_MODEL_CHANGED", () => store.notify());
    on("ONLINE_STATUS_CHANGED", () => store.notify());
    const secretEvents = ["SECRET_WRITTEN", "SECRET_DELETED", "SECRET_ROTATED", "SECRET_EDITED"];
    for (const name of secretEvents) on(name, () => scheduleSync({ secrets: true, discover: name === "SECRET_WRITTEN" }));
    const legacyEvents = secretEvents.some((name) => !eventTypes?.[name]);
    on("SETTINGS_UPDATED", () => {
      store.notify();
      scheduleSync({ secrets: legacyEvents, discover: true, delay: 1500 });
    });
    scheduleSync({ secrets: true, discover: true, delay: 2500 });
    const shouldRestoreOpen = !!(host.__STAPI_RESTORE_OPEN__ || prevState?.wasOpen);
    delete host.__STAPI_RESTORE_OPEN__;
    if (shouldRestoreOpen) {
      openPanel2();
    }
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => {
      init().catch((err) => console.error("[STAPI] failed to start", err));
    }, { once: true, signal: hostSignal });
  } else {
    init().catch((err) => console.error("[STAPI] failed to start", err));
  }
})();

})(typeof window !== 'undefined' ? window : globalThis);
