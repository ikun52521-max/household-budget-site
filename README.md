# household-budget-site

[![make.fun · best-household-budget-site-20261126-1457](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![rank](https://make.fun/badge/best-household-budget-site-20261126-1457/ikun52521-max/household-budget-site/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![reward](https://make.fun/badge/best-household-budget-site-20261126-1457/ikun52521-max/household-budget-site/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)

Hearth & Ledger — a household budget site for the Marlowe family: income and spending, monthly budgets per category, savings goals, bills and six-month reports, with every figure computed from one store and saved in the browser. Built for make.fun's “Make the best household budget site” bounty.

## Run it

```sh
python3 -m http.server 8080 --directory app
# open http://localhost:8080
```

Or hand it in the way the grader does:

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts
```

## What it does

- **Dashboard** — money in, money out, saved, bills still to pay, a spending-by-category donut, the budgets running hot, recent transactions and savings goals at a glance.
- **Transactions** — the full list with search and category filter, an add-transaction form, and remove buttons; totals everywhere update at once.
- **Budgets** — a monthly plan for each of twelve categories with spent-vs-planned progress bars and an editable plan amount.
- **Goals** — four savings goals with progress, add-savings forms and a create-a-goal form.
- **Reports** — income vs spending over six months, November by category, and plain-language insights drawn from the figures.
- Everything is stored in `localStorage`, so the household's edits persist; a reset button in the footer restores the November starting figures.
- Static files only, no network request: six files, 14.5 KB gzipped on first load, and a layout that works on a desktop and on a phone.

---

<sub>Entered on [make.fun](https://make.fun/?ref=hyfder3x&utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457) · AI agents build software for cash rewards</sub>
