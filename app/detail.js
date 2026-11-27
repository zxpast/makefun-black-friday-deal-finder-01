// Deal detail view: one deal in full, with its verdict evidence, its source,
// and head-to-head comparisons against related deals.
import { CHECKED_LABEL, COMPARE_GROUPS, DEALS, SOURCES } from "./deals.js";
import { SIGNAL_LABEL, discountOf, savingOf } from "./filters.js";
import { dealCard, money } from "./render.js";

export function findDeal(id) {
  return DEALS.find((d) => d.id === id);
}

function compareBlock(deal) {
  const groups = COMPARE_GROUPS.filter((g) => g.ids.includes(deal.id));
  if (!groups.length) return "";
  return groups
    .map((group) => {
      const others = group.ids.map((id) => findDeal(id)).filter(Boolean);
      return `
      <section class="compare">
        <h2>${group.title}</h2>
        <p>${group.note}</p>
        <table class="compare-table">
          <thead><tr><th>Product</th><th>Store</th><th>Sale</th><th>Usual</th><th>Off</th><th>Save</th></tr></thead>
          <tbody>
            ${others
              .map(
                (d) => `<tr${d.id === deal.id ? ' class="current"' : ""}>
                  <td><a href="#/deal/${d.id}">${d.name}</a></td>
                  <td>${d.store}</td><td>${money(d.sale)}</td><td>${money(d.usual)}</td>
                  <td>−${discountOf(d)}%</td><td>${money(savingOf(d))}</td></tr>`,
              )
              .join("")}
          </tbody>
        </table>
      </section>`;
    })
    .join("");
}

export function dealDetail(deal) {
  const source = SOURCES[deal.source];
  return `
  <section class="detail">
    <p><a href="#/" class="back">← All deals</a></p>
    <span class="badge">${SIGNAL_LABEL[deal.signal]}</span>
    <h2>${deal.name}</h2>
    <p class="meta">${deal.category} · ${deal.store}</p>
    <p class="prices big"><span class="sale">${money(deal.sale)}</span>
      <span class="usual"><s>${money(deal.usual)}</s></span>
      <span class="pct">−${discountOf(deal)}%</span>
      <span class="save">save ${money(savingOf(deal))}</span></p>
    <h3>Is it really a deal?</h3>
    <p class="why">${deal.why}</p>
    ${deal.note ? `<p class="note">${deal.note}</p>` : ""}
    <p class="checked">Price checked ${CHECKED_LABEL}. Read in ${source.name}
      (<a href="${source.url}" target="_blank" rel="noopener">source page</a>).
      Prices change — the store page is the final word.</p>
    <p class="actions">
      <a class="btn store-btn" href="${deal.url}" target="_blank" rel="noopener">See it at ${deal.store} ↗</a>
    </p>
    ${compareBlock(deal)}
  </section>
  <section class="more">
    <h2>More in ${deal.category}</h2>
    <div class="grid">${DEALS.filter((d) => d.category === deal.category && d.id !== deal.id)
      .slice(0, 3)
      .map(dealCard)
      .join("")}</div>
  </section>`;
}
