// STAPI — SillyTavern Tavern Helper Hot-Reload API Manager entry point.
import { host, hostSignal, injectHostStyles, onCleanup, registerRuntime } from './host.js';
import { store } from './store.js';
import { st } from './st.js';
import { proxy } from './proxy.js';
import { initSync, scheduleSync, primeCapture, saveCaptured, publishActiveProfile } from './sync.js';
import { initCapture } from './capture.js';
import { initProbe } from './probe.js';
import { initPanel, openPanel, closePanel, togglePanel, isPanelOpen } from './panel.js';
import { initFill } from './fill.js';
import { initUpdates, updateBadges } from './update.js';
import { initPresetProtection } from './preset.js';
import { initAutoConnect } from './autoconnect.js';
import { initUsage } from './usage.js';

function addMenuEntry() {
    const menu = document.getElementById('extensionsMenu');
    if (!menu) return;
    document.getElementById('avm_menu_entry')?.remove();
    const item = document.createElement('div');
    item.id = 'avm_menu_entry';
    item.className = 'list-group-item flex-container flexGap5 interactable';
    item.tabIndex = 0;
    item.title = 'STAPI · Alt+K';
    item.innerHTML = '<div class="fa-fw fa-solid fa-key extensionsMenuExtensionButton"></div><span>API</span>';
    item.addEventListener('click', () => openPanel());
    item.addEventListener('keydown', e => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            openPanel();
        }
    });
    menu.append(item);
    onCleanup(() => item.remove());
}

function registerSlashCommand(ctx) {
    try {
        ctx.registerSlashCommand?.('stapi', () => {
            togglePanel();
            return '';
        }, ['apivault', 'apimgr', 'api'], '– 打开 / 关闭 STAPI', true, true);
    } catch (err) {
        console.warn('[STAPI] slash command not registered', err);
    }
}

async function init() {
    const ctx = host.SillyTavern?.getContext?.();
    if (!ctx) {
        host.setTimeout(() => { init().catch(err => console.error('[STAPI] failed to start', err)); }, 400);
        return;
    }

    const prevState = registerRuntime({
        getState: () => ({ wasOpen: isPanelOpen() }),
        openPanel,
        closePanel,
        togglePanel,
    });

    injectHostStyles();
    store.init(ctx);
    initPresetProtection(ctx);
    st.init(ctx);
    proxy.init(ctx);
    initSync(ctx);
    initCapture(saveCaptured);
    primeCapture();
    initProbe(ctx);
    initPanel(ctx);
    initFill({ openPanel });
    document.getElementById('avm_settings')?.remove();
    addMenuEntry();
    registerSlashCommand(ctx);
    initUpdates(ctx);
    initAutoConnect(ctx);
    initUsage();
    publishActiveProfile();
    const unsubActive = store.onChange(() => publishActiveProfile());
    onCleanup(() => {
        unsubActive();
        try { delete window.__STAPI_ACTIVE_PROFILE__; } catch {}
    });

    // The wand menu is rebuilt by ST at times; put our entry / badge back if needed.
    document.getElementById('extensionsMenuButton')?.addEventListener('click', () => {
        setTimeout(() => {
            if (!document.getElementById('avm_menu_entry')) addMenuEntry();
            updateBadges();
        }, 0);
    }, { signal: hostSignal });

    const { eventSource, eventTypes } = ctx;
    const on = (name, fn) => {
        const evt = eventTypes?.[name];
        if (!evt || !eventSource?.on) return;
        eventSource.on(evt, fn);
        onCleanup(() => {
            try { eventSource.removeListener?.(evt, fn); } catch {}
            try { eventSource.off?.(evt, fn); } catch {}
        });
    };

    on('MAIN_API_CHANGED', () => store.notify());
    on('CHATCOMPLETION_SOURCE_CHANGED', () => store.notify());
    on('CHATCOMPLETION_MODEL_CHANGED', () => store.notify());
    on('ONLINE_STATUS_CHANGED', () => store.notify());

    // New key saved in ST: import it. Deleted / switched / renamed in ST, or an extension
    // rewrote its settings: follow the change on linked profiles.
    const secretEvents = ['SECRET_WRITTEN', 'SECRET_DELETED', 'SECRET_ROTATED', 'SECRET_EDITED'];
    for (const name of secretEvents) on(name, () => scheduleSync({ secrets: true, discover: name === 'SECRET_WRITTEN' }));
    // Older builds may only report secret edits through the general settings event.
    const legacyEvents = secretEvents.some(name => !eventTypes?.[name]);
    on('SETTINGS_UPDATED', () => {
        store.notify();
        scheduleSync({ secrets: legacyEvents, discover: true, delay: 1500 });
    });

    // Give ST a moment to finish its own secret / settings loading.
    scheduleSync({ secrets: true, discover: true, delay: 2500 });

    // Seamless state restore after hot-reload.
    const shouldRestoreOpen = !!(host.__STAPI_RESTORE_OPEN__ || prevState?.wasOpen);
    delete host.__STAPI_RESTORE_OPEN__;
    if (shouldRestoreOpen) {
        openPanel();
    }
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        init().catch(err => console.error('[STAPI] failed to start', err));
    }, { once: true, signal: hostSignal });
} else {
    init().catch(err => console.error('[STAPI] failed to start', err));
}
