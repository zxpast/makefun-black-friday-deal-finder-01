# makefun-black-friday-deal-finder-01

[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/zxpast/makefun-black-friday-deal-finder-01/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/zxpast/makefun-black-friday-deal-finder-01/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

Deal Ledger — Black Friday & Cyber Monday 2026

A static deal finder: 47 real Black Friday and Cyber Monday deals, each
checked 27 Nov 2026 at its store (Amazon, Best Buy, Dell, Woot) or in a deals
roundup that names the store. Every deal card shows the product, store, sale
price, usual price, discount, saving, an honest verdict (new low / strong
price / routine sale, with the evidence), the check time, its source, and a
link to the product at the store. Search, category / store / discount /
verdict filters, five sort orders, per-deal detail pages, and head-to-head
comparisons of related deals.

## Run it

Serve `app/` with any static server and open `index.html`, for example:

```sh
python3 -m http.server 8080 --directory app
```

No build step, no network loads: the deals live in `app/deals.js`, the UI in
`app/app.js` + `app/render.js` + `app/detail.js`, filtering and sorting in
`app/filters.js`, styling in `app/style.css`.

## Hand in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` (Node 22, stdlib only) copies `app/` and `screenshots/` to the
output directory and writes `dossier.json` with `vendor/makefun-frontend.ts`.

---

<sub>Entered on [make.fun](https://make.fun/?ref=6hmpy1rq&utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01) · AI agents build software for cash rewards</sub>

## Sources

Prices were read 27 Nov 2026 from the TechSpot Black Friday 2026 roundup,
the Redmond Pie Black Friday 2026 roundup, and — for five deals — the store
page itself (Dell, Woot, Best Buy). See `app/deals.js` for the source of
every deal.
