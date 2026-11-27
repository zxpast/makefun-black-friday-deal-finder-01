// Filter and sort logic for the deal finder. Pure functions over the deal list:
// no DOM here, so the rules are easy to test and to read.
import { DEALS } from "./deals.js";

export function discountOf(deal) {
  return Math.round((1 - deal.sale / deal.usual) * 100);
}

export function savingOf(deal) {
  return Math.round((deal.usual - deal.sale) * 100) / 100;
}

export const SIGNAL_LABEL = {
  "new-low": "New low",
  strong: "Strong price",
  routine: "Routine sale",
};

export const SIGNAL_ORDER = { "new-low": 0, strong: 1, routine: 2 };

export function filterDeals({ query = "", category = "All", store = "All", minDiscount = 0, signal = "All" }) {
  const q = query.trim().toLowerCase();
  return DEALS.filter((deal) => {
    if (category !== "All" && deal.category !== category) return false;
    if (store !== "All" && deal.store !== store) return false;
    if (signal !== "All" && deal.signal !== signal) return false;
    if (discountOf(deal) < minDiscount) return false;
    if (q && !`${deal.name} ${deal.store} ${deal.category}`.toLowerCase().includes(q)) return false;
    return true;
  });
}

export const SORTS = {
  discount: { label: "Biggest % off", fn: (a, b) => discountOf(b) - discountOf(a) || savingOf(b) - savingOf(a) },
  saving: { label: "Biggest $ saving", fn: (a, b) => savingOf(b) - savingOf(a) || discountOf(b) - discountOf(a) },
  price: { label: "Lowest price", fn: (a, b) => a.sale - b.sale },
  verdict: { label: "Best verdict first", fn: (a, b) => SIGNAL_ORDER[a.signal] - SIGNAL_ORDER[b.signal] || discountOf(b) - discountOf(a) },
  name: { label: "Name A–Z", fn: (a, b) => a.name.localeCompare(b.name) },
};

export function sortDeals(deals, sortKey) {
  const sort = SORTS[sortKey] || SORTS.discount;
  return [...deals].sort(sort.fn);
}

export function dealStats(deals) {
  const totalSaving = deals.reduce((sum, d) => sum + savingOf(d), 0);
  const avgDiscount = deals.length
    ? Math.round(deals.reduce((sum, d) => sum + discountOf(d), 0) / deals.length)
    : 0;
  return { count: deals.length, totalSaving: Math.round(totalSaving), avgDiscount };
}
