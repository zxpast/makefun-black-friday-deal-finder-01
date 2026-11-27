// Boot and routing for the deal finder. Hash routes:
//   #/                  all deals, with the filter bar
//   #/cat/<category>    the same list, pre-filtered to one category
//   #/deal/<id>         one deal in full, with comparisons
// The filter bar (search, category, store, minimum discount, sort) re-renders
// the grid in place; the URL hash keeps the current view shareable.
import { CATEGORIES, CHECKED_LABEL, DEALS, STORES } from "./deals.js";
import { SORTS, dealStats, filterDeals, sortDeals } from "./filters.js";
import { dealGrid } from "./render.js";
import { dealDetail, findDeal } from "./detail.js";

const app = document.getElementById("app");
const state = { query: "", category: "All", store: "All", minDiscount: 0, signal: "All", sort: "discount" };

function option(value, label, selected) {
  return `<option value="${value}"${value === selected ? " selected" : ""}>${label}</option>`;
}

function filterBar() {
  const stats = dealStats(DEALS);
  return `
  <section class="hero">
    <p class="kicker">Black Friday · 27 Nov – Cyber Monday · 30 Nov 2026</p>
    <h1>Real deals, checked today.</h1>
    <p class="lede">${stats.count} Black Friday and Cyber Monday deals at ${STORES.length} stores,
      checked ${CHECKED_LABEL}. Every price was read at the store or in a deals
      roundup that names the store — each card says where, and whether it is
      really a deal. Total savings on this page: $${stats.totalSaving.toLocaleString("en-US")}.</p>
    <p class="legend"><span class="badge">New low</span> lowest price seen this year ·
      <span class="badge">Strong price</span> a genuinely good price ·
      <span class="badge">Routine sale</span> an ordinary small cut</p>
  </section>
  <section class="controls" aria-label="Search and filters">
    <input id="q" type="search" placeholder="Search deals, stores, categories…" value="${state.query}" aria-label="Search deals">
    <label>Category
      <select id="cat">${option("All", "All categories")}${CATEGORIES.map((c) => option(c, c, state.category)).join("")}</select>
    </label>
    <label>Store
      <select id="store">${option("All", "All stores")}${STORES.map((s) => option(s, s, state.store)).join("")}</select>
    </label>
    <label>Min. discount
      <select id="mind">
        ${[0, 20, 30, 40, 50].map((n) => option(String(n), n ? `−${n}% or more` : "Any discount", String(state.minDiscount))).join("")}
      </select>
    </label>
    <label>Verdict
      <select id="sig">
        ${option("All", "Any verdict")}${["new-low", "strong", "routine"].map((s) => option(s, { "new-low": "New low", strong: "Strong price", routine: "Routine sale" }[s], state.signal)).join("")}
      </select>
    </label>
    <label>Sort by
      <select id="sort">${Object.entries(SORTS).map(([k, s]) => option(k, s.label, state.sort)).join("")}</select>
    </label>
  </section>
  <p id="count" class="count" aria-live="polite"></p>
  <div id="results"></div>`;
}

function renderResults() {
  const filtered = sortDeals(filterDeals(state), state.sort);
  const stats = dealStats(filtered);
  document.getElementById("results").innerHTML = dealGrid(filtered);
  document.getElementById("count").textContent =
    `${filtered.length} deal${filtered.length === 1 ? "" : "s"} · average discount ${stats.avgDiscount}% · total saving $${stats.totalSaving.toLocaleString("en-US")}`;
}

function bindControls() {
  document.getElementById("q").addEventListener("input", (e) => { state.query = e.target.value; renderResults(); });
  document.getElementById("cat").addEventListener("change", (e) => { state.category = e.target.value; renderResults(); });
  document.getElementById("store").addEventListener("change", (e) => { state.store = e.target.value; renderResults(); });
  document.getElementById("mind").addEventListener("change", (e) => { state.minDiscount = Number(e.target.value); renderResults(); });
  document.getElementById("sig").addEventListener("change", (e) => { state.signal = e.target.value; renderResults(); });
  document.getElementById("sort").addEventListener("change", (e) => { state.sort = e.target.value; renderResults(); });
}

function route() {
  const hash = location.hash.replace(/^#\/?/, "");
  const [page, arg] = hash.split("/");
  if (page === "deal" && arg) {
    const deal = findDeal(decodeURIComponent(arg));
    app.innerHTML = deal ? dealDetail(deal) : `<p class="empty">That deal is not on this page. <a href="#/">Back to all deals</a>.</p>`;
    window.scrollTo(0, 0);
    return;
  }
  if (page === "cat" && arg) {
    const name = CATEGORIES.find((c) => c.toLowerCase().replace(/[^a-z0-9]+/g, "-") === arg);
    if (name) state.category = name;
  }
  app.innerHTML = filterBar();
  bindControls();
  renderResults();
}

window.addEventListener("hashchange", route);
route();
