// Renders one deal card and the deal grid. A card shows everything a shopper
// needs at a glance: product, store, sale price, usual price, discount, saving,
// the honest verdict signal, the check time, and the link to the store.
import { CHECKED_LABEL, SOURCES } from "./deals.js";
import { SIGNAL_LABEL, discountOf, savingOf } from "./filters.js";

export function money(n) {
  return "$" + n.toLocaleString("en-US", { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 });
}

function escapeHtml(s) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

export function dealCard(deal) {
  const pct = discountOf(deal);
  const source = SOURCES[deal.source];
  return `
  <article class="card signal-${deal.signal}">
    <div class="card-top">
      <span class="badge">${SIGNAL_LABEL[deal.signal]}</span>
      <span class="pct">−${pct}%</span>
    </div>
    <h3><a class="deal-link" href="#/deal/${deal.id}">${escapeHtml(deal.name)}</a></h3>
    <p class="meta">${escapeHtml(deal.category)} · ${escapeHtml(deal.store)}</p>
    <p class="prices"><span class="sale">${money(deal.sale)}</span>
      <span class="usual"><s>${money(deal.usual)}</s></span>
      <span class="save">save ${money(savingOf(deal))}</span></p>
    <p class="why">${escapeHtml(deal.why)}</p>
    ${deal.note ? `<p class="note">${escapeHtml(deal.note)}</p>` : ""}
    <p class="checked">Checked ${CHECKED_LABEL} · via ${escapeHtml(source.name)}</p>
    <p class="actions">
      <a class="btn store-btn" href="${deal.url}" target="_blank" rel="noopener">See it at ${escapeHtml(deal.store)} ↗</a>
      <a class="btn ghost-btn" href="#/deal/${deal.id}">Details</a>
    </p>
  </article>`;
}

export function dealGrid(deals) {
  if (!deals.length) {
    return `<p class="empty">No deals match those filters. Clear the search or lower the minimum discount.</p>`;
  }
  return `<div class="grid">${deals.map(dealCard).join("")}</div>`;
}
