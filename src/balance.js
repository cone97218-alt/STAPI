// Channel balance / quota checker for supported official APIs and OneAPI/NewAPI-compatible relays.
import { host } from './host.js';
import { normalizeUrl, hostOf } from './vault.js';
import { resolveKey } from './sync.js';

const NO_API_BALANCE_HOSTS = new Set([
    'api.openai.com',
    'api.anthropic.com',
    'generativelanguage.googleapis.com',
    'api.x.ai',
    'api.groq.com',
    'api.mistral.ai',
    'api.cohere.com',
    'api.cohere.ai',
    'api.perplexity.ai',
]);

function fetchJson(url, headers = {}, timeoutMs = 7000) {
    return new Promise((resolve, reject) => {
        let done = false;
        const timer = host.setTimeout(() => {
            if (done) return;
            done = true;
            reject(new Error('请求超时'));
        }, timeoutMs);
        host.fetch(url, { method: 'GET', headers, cache: 'no-store' })
            .then(async res => {
                if (!res.ok) throw new Error(`HTTP ${res.status}`);
                const text = await res.text();
                return text ? JSON.parse(text) : {};
            })
            .then(data => {
                if (done) return;
                done = true;
                host.clearTimeout(timer);
                resolve(data);
            })
            .catch(err => {
                if (done) return;
                done = true;
                host.clearTimeout(timer);
                reject(err);
            });
    });
}

function fmtMoney(amount, currency = 'USD') {
    const n = Number(amount);
    if (!Number.isFinite(n)) return '';
    if (n >= 1e7) return '无限额';
    const cur = String(currency || 'USD').toUpperCase();
    const sym = cur === 'CNY' || cur === 'RMB' ? '¥' : cur === 'EUR' ? '€' : '$';
    const fixed = Math.abs(n) >= 100 ? n.toFixed(2) : Math.abs(n) >= 1 ? n.toFixed(2) : n.toFixed(4).replace(/0+$/, '').replace(/\.$/, '');
    return `${sym}${fixed}`;
}

function originOf(url) {
    try {
        const u = new URL(normalizeUrl(url));
        return u.origin;
    } catch {
        return '';
    }
}

function baseWithoutV1(url) {
    const clean = normalizeUrl(url).replace(/\/+$/, '');
    return clean.replace(/\/v1$/i, '');
}

async function queryDeepSeek(key) {
    const data = await fetchJson('https://api.deepseek.com/user/balance', {
        Authorization: `Bearer ${key}`,
        Accept: 'application/json',
    });
    const infos = Array.isArray(data?.balance_infos) ? data.balance_infos : [];
    if (!infos.length) throw new Error('未返回余额信息');
    const parts = infos.map(i => fmtMoney(i.total_balance, i.currency)).filter(Boolean);
    return {
        ok: true,
        supported: true,
        text: parts.join(' / ') || '0',
        detail: infos.map(i => `${i.currency}: 总额 ${i.total_balance} (赠送 ${i.granted_balance ?? 0}, 充值 ${i.topped_up_balance ?? 0})`).join('；'),
    };
}

async function queryOpenRouter(key) {
    const headers = { Authorization: `Bearer ${key}`, Accept: 'application/json' };
    try {
        const data = await fetchJson('https://openrouter.ai/api/v1/credits', headers);
        const d = data?.data || data;
        if (d && Number.isFinite(Number(d.total_credits))) {
            const rem = Number(d.total_credits) - Number(d.total_usage || 0);
            return {
                ok: true,
                supported: true,
                text: fmtMoney(rem, 'USD'),
                detail: `总额 ${fmtMoney(d.total_credits, 'USD')} · 已用 ${fmtMoney(d.total_usage || 0, 'USD')}`,
            };
        }
    } catch {}
    const auth = await fetchJson('https://openrouter.ai/api/v1/auth/key', headers);
    const d = auth?.data || auth;
    if (d && d.limit_remaining != null) {
        return {
            ok: true,
            supported: true,
            text: fmtMoney(d.limit_remaining, 'USD'),
            detail: `已用 ${fmtMoney(d.usage || 0, 'USD')}`,
        };
    }
    throw new Error('未返回余额');
}

async function querySiliconFlow(key, hostName) {
    const base = hostName.includes('.com') ? 'https://api.siliconflow.com' : 'https://api.siliconflow.cn';
    const data = await fetchJson(`${base}/v1/user/info`, {
        Authorization: `Bearer ${key}`,
        Accept: 'application/json',
    });
    const d = data?.data || data;
    if (d && d.totalBalance != null) {
        return {
            ok: true,
            supported: true,
            text: fmtMoney(d.totalBalance, 'CNY'),
            detail: `赠金 ${fmtMoney(d.balance ?? 0, 'CNY')} · 充值 ${fmtMoney(d.chargeBalance ?? 0, 'CNY')}`,
        };
    }
    throw new Error('未返回余额');
}

async function queryMoonshot(key, hostName) {
    const base = hostName.includes('.ai') ? 'https://api.moonshot.ai' : 'https://api.moonshot.cn';
    const data = await fetchJson(`${base}/v1/users/me/balance`, {
        Authorization: `Bearer ${key}`,
        Accept: 'application/json',
    });
    const d = data?.data || data;
    if (d && d.available_balance != null) {
        return {
            ok: true,
            supported: true,
            text: fmtMoney(d.available_balance, 'CNY'),
            detail: `现金 ${fmtMoney(d.cash_balance ?? 0, 'CNY')} · 代金券 ${fmtMoney(d.voucher_balance ?? 0, 'CNY')}`,
        };
    }
    throw new Error('未返回余额');
}

async function queryStepFun(key) {
    const data = await fetchJson('https://api.stepfun.com/v1/account/balance', {
        Authorization: `Bearer ${key}`,
        Accept: 'application/json',
    });
    const bal = data?.balance ?? data?.data?.balance ?? data?.available_balance;
    if (bal == null) throw new Error('未返回余额');
    return { ok: true, supported: true, text: fmtMoney(bal, 'CNY'), detail: `阶跃星辰余额 ${fmtMoney(bal, 'CNY')}` };
}

async function queryNovita(key) {
    const data = await fetchJson('https://api.novita.ai/v3/user', {
        Authorization: `Bearer ${key}`,
        Accept: 'application/json',
    });
    const bal = data?.credit_balance;
    if (bal == null) throw new Error('未返回余额');
    // Novita credit_balance is in 1/10000 USD units
    const usd = Number(bal) / 10000;
    return { ok: true, supported: true, text: fmtMoney(usd, 'USD'), detail: `Novita 余额 ${fmtMoney(usd, 'USD')}` };
}

async function queryRelay(url, key, newApiUser = '', systemToken = '') {
    const bases = [...new Set([baseWithoutV1(url), originOf(url)].filter(Boolean))];
    let lastErr = null;

    // 0. New-API / OneAPI account-level wallet (/api/user/self) when systemToken + New-Api-User are configured.
    // This reads the real account wallet balance even when an individual API token is set to "unlimited".
    if (systemToken && newApiUser) {
        const selfHeaders = {
            Authorization: `Bearer ${systemToken}`,
            'New-Api-User': newApiUser,
            Accept: 'application/json',
        };
        for (const base of bases) {
            try {
                const selfRes = await fetchJson(`${base}/api/user/self`, selfHeaders);
                const d = selfRes?.data || selfRes;
                if (d && Number.isFinite(Number(d.quota))) {
                    const usd = Number(d.quota) / 500000;
                    const usedUsd = Number.isFinite(Number(d.used_quota)) ? Number(d.used_quota) / 500000 : null;
                    return {
                        ok: true,
                        supported: true,
                        text: fmtMoney(usd, 'USD'),
                        detail: usedUsd != null ? `账号钱包余额 ${fmtMoney(usd, 'USD')} · 累计已用 ${fmtMoney(usedUsd, 'USD')}` : `账号钱包余额 ${fmtMoney(usd, 'USD')}`,
                    };
                }
            } catch (err) {
                lastErr = err;
            }
        }
    }

    const headers = { Authorization: `Bearer ${key}`, Accept: 'application/json' };
    if (newApiUser) headers['New-Api-User'] = newApiUser;

    // 1. OneAPI / NewAPI / OpenAI-compatible subscription + usage
    for (const base of bases) {
        try {
            const sub = await fetchJson(`${base}/v1/dashboard/billing/subscription`, headers);
            const limit = Number(sub?.hard_limit_usd ?? sub?.system_hard_limit_usd);
            if (Number.isFinite(limit)) {
                if (limit >= 1e7) {
                    return { ok: true, supported: true, unlimited: true, text: '令牌无限额', detail: '该令牌未设上限；如需查账号真实余额，可在钱包里填入系统访问令牌 + New-Api-User 或设置手工余额' };
                }
                const now = new Date();
                const start = new Date(now.getTime() - 99 * 86400000);
                const fmtDate = d => d.toISOString().slice(0, 10);
                let usedUsd = 0;
                try {
                    const usage = await fetchJson(
                        `${base}/v1/dashboard/billing/usage?start_date=${fmtDate(start)}&end_date=${fmtDate(now)}`,
                        headers,
                    );
                    if (Number.isFinite(Number(usage?.total_usage))) {
                        usedUsd = Number(usage.total_usage) / 100;
                    }
                } catch {}
                const rem = Math.max(0, limit - usedUsd);
                return {
                    ok: true,
                    supported: true,
                    text: fmtMoney(rem, 'USD'),
                    detail: `总额 ${fmtMoney(limit, 'USD')} · 已用 ${fmtMoney(usedUsd, 'USD')}`,
                };
            }
        } catch (err) {
            lastErr = err;
        }

        // 2. credit_grants fallback
        try {
            const grants = await fetchJson(`${base}/v1/dashboard/billing/credit_grants`, headers);
            const avail = Number(grants?.total_available);
            if (Number.isFinite(avail)) {
                return {
                    ok: true,
                    supported: true,
                    text: fmtMoney(avail, 'USD'),
                    detail: `总额 ${fmtMoney(grants?.total_granted ?? avail, 'USD')} · 已用 ${fmtMoney(grants?.total_used ?? 0, 'USD')}`,
                };
            }
        } catch (err) {
            lastErr = err;
        }
    }

    const msg = String(lastErr?.message || '');
    const isCorsOrNet = /failed to fetch|networkerror|load failed|cors/i.test(msg);
    return {
        ok: false,
        supported: false,
        reason: isCorsOrNet ? '跨域受限，无法从浏览器直接查额' : '该站点未开放令牌查额接口',
    };
}

/**
 * Checks remaining balance for a profile.
 * Returns { ok, supported, text, detail, reason, at }.
 */
export async function checkBalance(profile) {
    const key = await resolveKey(profile);
    if (!key) {
        return { ok: false, supported: false, reason: '缺少明文密钥，无法查询余额', at: Date.now() };
    }
    const url = profile.url || '';
    const h = hostOf(url).toLowerCase();
    const slot = profile.stRef?.key || profile.syncTarget || '';

    try {
        if (h === 'api.deepseek.com' || (!h && slot === 'api_key_deepseek')) {
            return { ...(await queryDeepSeek(key)), at: Date.now() };
        }
        if (h === 'openrouter.ai' || (!h && slot === 'api_key_openrouter')) {
            return { ...(await queryOpenRouter(key)), at: Date.now() };
        }
        if (h === 'api.siliconflow.cn' || h === 'api.siliconflow.com' || (!h && slot === 'api_key_siliconflow')) {
            return { ...(await querySiliconFlow(key, h)), at: Date.now() };
        }
        if (h === 'api.moonshot.cn' || h === 'api.moonshot.ai' || (!h && slot === 'api_key_moonshot')) {
            return { ...(await queryMoonshot(key, h)), at: Date.now() };
        }
        if (h === 'api.stepfun.com') {
            return { ...(await queryStepFun(key)), at: Date.now() };
        }
        if (h === 'api.novita.ai') {
            return { ...(await queryNovita(key)), at: Date.now() };
        }
        if (NO_API_BALANCE_HOSTS.has(h) || (!h && ['api_key_openai', 'api_key_claude', 'api_key_makersuite', 'api_key_xai', 'api_key_groq', 'api_key_mistralai'].includes(slot))) {
            return { ok: false, supported: false, reason: '官方 API 不支持通过 Key 查询余额，可点击余额胶囊设置手工余额自动扣减', at: Date.now() };
        }
        if (!url) {
            return { ok: false, supported: false, reason: '未填写 API 地址', at: Date.now() };
        }
        return { ...(await queryRelay(url, key, profile.manualBalance?.newApiUser || '', profile.manualBalance?.systemToken || '')), at: Date.now() };
    } catch (err) {
        const msg = err?.message || String(err);
        const isCors = /failed to fetch|networkerror|load failed|cors/i.test(msg);
        return {
            ok: false,
            supported: false,
            reason: isCors ? '跨域受限，无法从浏览器直接查额' : msg,
            at: Date.now(),
        };
    }
}
