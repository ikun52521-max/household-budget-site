// Hearth & Ledger — the five views.
// Each view is a function of the state that returns HTML. Nothing here talks
// to the network; every figure comes from data.js, so the numbers on screen
// always add up. Forms post back through the handlers in main.js.

import { HOUSEHOLD, CATEGORIES, categoryOf, money, monthTotals, budgetProgress, historyWithCurrent } from './data.js';
import { donut, monthBars, shareBar } from './charts.js';

function esc(s) {
  return String(s).replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
}

function prettyDate(iso) {
  const [, m, d] = iso.split('-').map(Number);
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  return `${months[m - 1]} ${d}`;
}

function progressBar(pct, tone) {
  const clamped = Math.max(0, Math.min(100, pct * 100));
  return `<div class="bar"><span class="${tone}" style="width:${clamped.toFixed(1)}%"></span></div>`;
}

function txRow(t) {
  const c = categoryOf(t.category);
  const sign = t.kind === 'income' ? '+' : '−';
  return `<tr>
    <td>${prettyDate(t.date)}</td>
    <td><span class="dot" style="background:${c.color}"></span>${esc(t.note)}</td>
    <td>${t.kind === 'income' ? 'Income' : c.label}</td>
    <td class="num ${t.kind}">${sign}${money(Math.abs(t.amount)).slice(0)}</td>
    <td><button class="linkbtn" data-delete-tx="${t.id}" type="button">Remove</button></td>
  </tr>`;
}

export function dashboard(state) {
  const { income, spent, saved, byCategory } = monthTotals(state, HOUSEHOLD.month);
  const planned = Object.values(state.budgets).reduce((a, b) => a + b, 0);
  const slices = CATEGORIES.map((c) => ({ label: c.label, color: c.color, value: byCategory[c.id] || 0 }))
    .filter((s) => s.value > 0)
    .sort((a, b) => b.value - a.value);
  const budgets = budgetProgress(state, HOUSEHOLD.month);
  const topBudgets = [...budgets].sort((a, b) => b.pct - a.pct).slice(0, 4);
  const recent = [...state.transactions]
    .filter((t) => t.date.startsWith(HOUSEHOLD.month))
    .sort((a, b) => b.date.localeCompare(a.date) || b.id.localeCompare(a.id))
    .slice(0, 8);
  const unpaid = state.bills.filter((b) => !b.paid);
  const unpaidTotal = unpaid.reduce((a, b) => a + b.amount, 0);
  const goals = [...state.goals].sort((a, b) => b.saved / b.target - a.saved / a.target).slice(0, 3);
  const safe = planned - spent;

  return `
  <section class="hero">
    <div>
      <p class="eyebrow">November 2026 · ${esc(HOUSEHOLD.name)}</p>
      <h1>Your money, in one calm place.</h1>
      <p class="lede">Income, spending, budgets and savings for the whole household — kept up to date as you spend, with nothing left to guess at.</p>
    </div>
    <div class="hero-card">
      <p class="card-label">Safe to spend this month</p>
      <p class="hero-big ${safe < 0 ? 'over' : ''}">${money(Math.max(0, safe))}</p>
      <p class="card-note">${safe < 0 ? `You are ${money(-safe)} over the month's plan.` : `of the ${money(planned)} monthly plan — the rest is already spent.`}</p>
    </div>
  </section>

  <section class="stat-grid" aria-label="This month at a glance">
    <article class="stat"><p class="card-label">Money in</p><p class="stat-value">${money(income)}</p><p class="card-note">Two salaries and one sale</p></article>
    <article class="stat"><p class="card-label">Money out</p><p class="stat-value">${money(spent)}</p><p class="card-note">${state.transactions.filter((t) => t.kind === 'expense' && t.date.startsWith(HOUSEHOLD.month)).length} purchases and bills</p></article>
    <article class="stat"><p class="card-label">Saved</p><p class="stat-value good">${money(saved)}</p><p class="card-note">${income ? Math.round((saved / income) * 100) : 0}% of what came in</p></article>
    <article class="stat"><p class="card-label">Bills still to pay</p><p class="stat-value">${money(unpaidTotal)}</p><p class="card-note">${unpaid.length} bill${unpaid.length === 1 ? '' : 's'} before the month ends</p></article>
  </section>

  <div class="two-col">
    <section class="card">
      <h2>Where the money went</h2>
      ${donut(slices, spent)}
    </section>
    <section class="card">
      <h2>Budgets running hot</h2>
      <p class="card-note">The categories closest to — or over — their monthly plan.</p>
      ${topBudgets.map((b) => `
        <div class="budget-row">
          <div class="budget-head"><span><span class="dot" style="background:${b.color}"></span>${b.label}</span><span><strong>${money(b.spent)}</strong> of ${money(b.planned)}</span></div>
          ${progressBar(b.pct, b.pct > 1 ? 'over' : b.pct > 0.85 ? 'warm' : 'ok')}
          <p class="budget-note">${b.pct > 1 ? `${money(b.spent - b.planned)} over plan` : `${money(b.left)} left · ${Math.round(b.pct * 100)}% used`}</p>
        </div>`).join('')}
      <p><a class="btn" href="#/budgets">See all budgets</a></p>
    </section>
  </div>

  <div class="two-col">
    <section class="card">
      <h2>Recent spending</h2>
      <table class="tx">
        <thead><tr><th>Date</th><th>What</th><th>Category</th><th class="num">Amount</th><th></th></tr></thead>
        <tbody>${recent.map(txRow).join('')}</tbody>
      </table>
      <p><a class="btn" href="#/transactions">All transactions</a></p>
    </section>
    <section class="card">
      <h2>Coming up</h2>
      ${unpaid.length ? `<ul class="bills">${unpaid.map((b) => `
        <li><span>${esc(b.name)}<small>due ${prettyDate(b.due)}</small></span><strong>${money(b.amount)}</strong><button class="btn small" data-pay-bill="${b.id}" type="button">Mark paid</button></li>`).join('')}</ul>`
        : '<p class="card-note">Every bill this month is paid. Nice work.</p>'}
      <h2 class="subhead">Savings goals</h2>
      ${goals.map((g) => `
        <div class="goal-mini">
          <div class="budget-head"><span>${esc(g.name)}</span><span><strong>${money(g.saved)}</strong> of ${money(g.target)}</span></div>
          ${progressBar(g.saved / g.target, 'ok')}
        </div>`).join('')}
      <p><a class="btn" href="#/goals">All savings goals</a></p>
    </section>
  </div>`;
}

export function transactionsView(state, filter) {
  const q = (filter.q || '').toLowerCase();
  const cat = filter.category || 'all';
  let list = [...state.transactions].sort((a, b) => b.date.localeCompare(a.date) || b.id.localeCompare(a.id));
  if (cat !== 'all') list = list.filter((t) => t.category === cat || (cat === 'income' && t.kind === 'income'));
  if (q) list = list.filter((t) => t.note.toLowerCase().includes(q) || categoryOf(t.category).label.toLowerCase().includes(q));
  const shownSpent = list.filter((t) => t.kind === 'expense').reduce((a, t) => a + -t.amount, 0);
  const shownIncome = list.filter((t) => t.kind === 'income').reduce((a, t) => a + t.amount, 0);

  return `
  <section class="page-head">
    <div><p class="eyebrow">Money in and out</p><h1>Transactions</h1>
    <p class="lede">Every dollar the household spends or earns, with the story attached. Add a purchase as it happens and the totals everywhere update at once.</p></div>
  </section>

  <section class="card">
    <h2>Add a transaction</h2>
    <form id="add-tx" class="form-grid">
      <label>Date<input type="date" name="date" value="2026-11-26" required></label>
      <label>What was it?<input type="text" name="note" placeholder="e.g. Greenmart weekly shop" maxlength="80" required></label>
      <label>Category<select name="category">${CATEGORIES.map((c) => `<option value="${c.id}">${c.label}</option>`).join('')}</select></label>
      <label>Amount ($)<input type="number" name="amount" min="0.01" step="0.01" placeholder="0.00" required></label>
      <label>Type<select name="kind"><option value="expense">Spending</option><option value="income">Income</option></select></label>
      <button class="btn primary" type="submit">Add transaction</button>
    </form>
  </section>

  <section class="card">
    <h2>All transactions <span class="count">${list.length} shown</span></h2>
    <form id="tx-filter" class="filter-row">
      <input type="search" name="q" placeholder="Search notes or categories…" value="${esc(filter.q || '')}" aria-label="Search transactions">
      <select name="category" aria-label="Filter by category">
        <option value="all">All categories</option>
        <option value="income" ${cat === 'income' ? 'selected' : ''}>Income only</option>
        ${CATEGORIES.map((c) => `<option value="${c.id}" ${cat === c.id ? 'selected' : ''}>${c.label}</option>`).join('')}
      </select>
      <button class="btn" type="submit">Filter</button>
    </form>
    <p class="card-note">Showing ${money(shownIncome)} in and ${money(shownSpent)} out.</p>
    <table class="tx">
      <thead><tr><th>Date</th><th>What</th><th>Category</th><th class="num">Amount</th><th></th></tr></thead>
      <tbody>${list.map(txRow).join('') || '<tr><td colspan="5">Nothing matches that search yet.</td></tr>'}</tbody>
    </table>
  </section>`;
}

export function budgetsView(state) {
  const rows = budgetProgress(state, HOUSEHOLD.month);
  const planned = rows.reduce((a, r) => a + r.planned, 0);
  const spent = rows.reduce((a, r) => a + r.spent, 0);
  const over = rows.filter((r) => r.pct > 1);
  return `
  <section class="page-head">
    <div><p class="eyebrow">The month's plan</p><h1>Budgets</h1>
    <p class="lede">A plan for every category, set once and watched all month. Change a number below and the dashboard's “safe to spend” updates with it.</p></div>
    <div class="hero-card"><p class="card-label">Planned vs spent</p><p class="hero-big">${money(spent)} <span class="muted">of ${money(planned)}</span></p>
    <p class="card-note">${over.length ? `${over.length} categor${over.length === 1 ? 'y is' : 'ies are'} over plan: ${over.map((r) => r.label).join(', ')}.` : 'Every category is inside its plan so far.'}</p></div>
  </section>

  <section class="budget-grid">
    ${rows.map((r) => `
    <article class="card budget-card">
      <div class="budget-head"><span><span class="dot" style="background:${r.color}"></span>${r.label}</span><span class="pct ${r.pct > 1 ? 'over' : ''}">${Math.round(r.pct * 100)}%</span></div>
      ${progressBar(r.pct, r.pct > 1 ? 'over' : r.pct > 0.85 ? 'warm' : 'ok')}
      <p class="budget-figures"><strong>${money(r.spent)}</strong> spent of ${money(r.planned)} planned</p>
      <p class="budget-note">${r.pct > 1 ? `${money(r.spent - r.planned)} over — worth a look before the month ends.` : `${money(r.left)} left for the rest of November.`}</p>
      <form class="budget-edit" data-budget="${r.id}">
        <label>Monthly plan $<input type="number" name="amount" min="0" step="1" value="${(r.planned / 100).toFixed(0)}" required></label>
        <button class="btn small" type="submit">Update</button>
      </form>
    </article>`).join('')}
  </section>`;
}

export function goalsView(state) {
  const totalSaved = state.goals.reduce((a, g) => a + g.saved, 0);
  const totalTarget = state.goals.reduce((a, g) => a + g.target, 0);
  return `
  <section class="page-head">
    <div><p class="eyebrow">Saving for what matters</p><h1>Savings goals</h1>
    <p class="lede">Each goal is a jar with a name on it. Add money when you can, watch the jar fill, and celebrate when it is full.</p></div>
    <div class="hero-card"><p class="card-label">Saved across all goals</p><p class="hero-big">${money(totalSaved)}</p><p class="card-note">${Math.round((totalSaved / totalTarget) * 100)}% of the ${money(totalTarget)} the household is aiming for.</p></div>
  </section>

  <section class="goal-grid">
    ${state.goals.map((g) => `
    <article class="card goal-card">
      <h2>${esc(g.name)}</h2>
      <p class="goal-figures"><strong>${money(g.saved)}</strong> of ${money(g.target)}</p>
      ${progressBar(g.saved / g.target, 'ok')}
      <p class="card-note">${esc(g.note)}</p>
      <p class="goal-pct">${Math.round((g.saved / g.target) * 100)}% there · ${money(g.target - g.saved)} to go</p>
      <form class="goal-add" data-goal="${g.id}">
        <label>Add to this goal $<input type="number" name="amount" min="1" step="1" placeholder="50" required></label>
        <button class="btn small" type="submit">Add savings</button>
      </form>
    </article>`).join('')}
  </section>

  <section class="card">
    <h2>Start a new goal</h2>
    <form id="add-goal" class="form-grid">
      <label>Goal name<input type="text" name="name" placeholder="e.g. A new washing machine" maxlength="60" required></label>
      <label>Target amount ($)<input type="number" name="target" min="1" step="1" placeholder="500" required></label>
      <label>Already saved ($)<input type="number" name="saved" min="0" step="1" value="0"></label>
      <label>Why this goal?<input type="text" name="note" placeholder="One line about what it is for" maxlength="120"></label>
      <button class="btn primary" type="submit">Create goal</button>
    </form>
  </section>`;
}

export function reportsView(state) {
  const history = historyWithCurrent(state);
  const { byCategory, spent } = monthTotals(state, HOUSEHOLD.month);
  const top = [...CATEGORIES]
    .map((c) => ({ ...c, value: byCategory[c.id] || 0 }))
    .filter((c) => c.value > 0)
    .sort((a, b) => b.value - a.value);
  const biggest = [...state.transactions]
    .filter((t) => t.kind === 'expense' && t.date.startsWith(HOUSEHOLD.month))
    .sort((a, b) => a.amount - b.amount)[0];
  const daily = spent / 26;
  const months = history.map((h) => h);
  const bestMonth = [...months].sort((a, b) => (b.income - b.spent) - (a.income - a.spent))[0];
  const avgSaved = Math.round(months.reduce((a, h) => a + (h.income - h.spent), 0) / months.length);

  return `
  <section class="page-head">
    <div><p class="eyebrow">Six months in view</p><h1>Reports</h1>
    <p class="lede">The patterns behind the spending: which months were kind, where the money really goes, and what to do about it next month.</p></div>
  </section>

  <section class="card">
    <h2>Income vs spending — last six months</h2>
    ${monthBars(history)}
    <p class="card-note">Best month for saving: <strong>${bestMonth.month}</strong> (${money(bestMonth.income - bestMonth.spent)} kept). Average saved across the six months: <strong>${money(avgSaved)}</strong> a month.</p>
  </section>

  <div class="two-col">
    <section class="card">
      <h2>November by category</h2>
      ${top.map((c) => `
        <div class="share-row">
          <div class="budget-head"><span><span class="dot" style="background:${c.color}"></span>${c.label}</span><span><strong>${money(c.value)}</strong> · ${Math.round((c.value / spent) * 100)}%</span></div>
          ${shareBar(c.value / spent, c.color)}
        </div>`).join('')}
    </section>
    <section class="card">
      <h2>What the numbers say</h2>
      <ul class="insights">
        <li><strong>Biggest single cost:</strong> ${esc(biggest.note)} at ${money(-biggest.amount)} on ${prettyDate(biggest.date)} — ${categoryOf(biggest.category).label} is the category to watch.</li>
        <li><strong>Daily pace:</strong> about ${money(Math.round(daily))} a day so far in November. Keeping that pace leaves the month inside its plan.</li>
        <li><strong>Housing is the anchor:</strong> rent is ${Math.round(((byCategory.housing || 0) / spent) * 100)}% of November spending — the rest is where small changes add up.</li>
        <li><strong>Groceries, four shops in:</strong> ${money(byCategory.groceries || 0)} across four weekly shops, averaging ${money(Math.round((byCategory.groceries || 0) / 4))} a shop.</li>
        <li><strong>Next month's idea:</strong> dining out is at ${money(byCategory.dining || 0)}. One home-cooked Friday a week would save roughly ${money(12000)} a month.</li>
      </ul>
      <p><a class="btn" href="#/budgets">Adjust next month's budgets</a></p>
    </section>
  </div>`;
}
