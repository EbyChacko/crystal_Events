// ── Shared formatting utilities ──

export const fmt = (n) => {
    const val = parseFloat(n || 0);
    const abs = Math.abs(val);
    const formatted = abs.toLocaleString('en-IE', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    return val < 0 ? `-€${formatted}` : `€${formatted}`;
};

export const fmtDec = (n) =>
    `€${parseFloat(n || 0).toLocaleString('en-IE', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

export const pct = (n) =>
    `${parseFloat(n || 0).toFixed(1)}%`;

export const fmtDate = (d) =>
    d ? new Date(d).toLocaleDateString('en-IE', { day: '2-digit', month: 'short', year: 'numeric' }) : '—';

export const fmtDateTime = (d) =>
    d ? new Date(d).toLocaleString('en-IE', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' }) : '—';

export const formatDateTime = (iso) => {
    if (!iso) return '—';
    return new Date(iso).toLocaleString('en-IE', {
        day: 'numeric', month: 'short', year: 'numeric',
        hour: '2-digit', minute: '2-digit',
    });
};

export const formatDateTimeInput = (iso) => {
    if (!iso) return '';
    const d = new Date(iso);
    const pad = (n) => String(n).padStart(2, '0');
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
};

export const staffName = (s) =>
    s ? (`${s.first_name} ${s.last_name}`.trim() || s.username) : '';

export const firstName = (s) =>
    staffName(s).split(' ')[0];

export const receiptViewUrl = (url) => url || null;

// Split an amount by each owner's own profit percentage, rounded to cents.
// Mirrors _allocate_profit_shares in the backend: nothing is scaled; the total is
// amount × (sum of percentages) / 100 rounded to the cent, and cents lost to rounding go to
// the owners with the largest remainders so the shares add up exactly. Returns shares in input order.
export const allocateProfitShares = (amount, percentages) => {
    const pcts = percentages.map(p => parseFloat(p) || 0);
    const totalPct = pcts.reduce((a, b) => a + b, 0);
    if (!pcts.length || totalPct <= 0) return pcts.map(() => 0);
    const amt = parseFloat(amount) || 0;
    const targetCents = Math.round(Math.abs(amt) * totalPct);
    const exactCents = pcts.map(p => Math.abs(amt) * p);
    const cents = exactCents.map(e => Math.floor(e + 1e-7));
    let leftover = targetCents - cents.reduce((a, b) => a + b, 0);
    const order = pcts.map((_, i) => i)
        .sort((a, b) => (exactCents[b] - cents[b]) - (exactCents[a] - cents[a]) || pcts[b] - pcts[a]);
    for (const i of order) { if (leftover <= 0) break; cents[i] += 1; leftover -= 1; }
    const sign = amt < 0 ? -1 : 1;
    return cents.map(c => sign * c / 100);
};
