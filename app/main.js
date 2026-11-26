// Hearth & Ledger — boot and routing.
// Hash routing, so every view has a link and the back button works: #/dashboard,
// #/transactions, #/budgets, #/goals, #/reports. Forms and buttons below write
// through to the store in data.js and re-render the view in place.

import { HOUSEHOLD, loadState, saveState, resetState } from './data.js';
import { dashboard, transactionsView, budgetsView, goalsView, reportsView } from './views.js';

const app = document.getElementById('app');
const nav = document.getElementById('main-nav');
let state = loadState();
let txFilter = { q: '', category: 'all' };

const ROUTES = {
  '/dashboard': { title: 'Dashboard', render: () => dashboard(state) },
  '/transactions': { title: 'Transactions', render: () => transactionsView(state, txFilter) },
  '/budgets': { title: 'Budgets', render: () => budgetsView(state) },
  '/goals': { title: 'Goals', render: () => goalsView(state) },
  '/reports': { title: 'Reports', render: () => reportsView(state) },
};

function currentRoute() {
  const hash = location.hash.replace(/^#/, '') || '/dashboard';
  return ROUTES[hash] ? hash : '/dashboard';
}

function render() {
  const route = currentRoute();
  const view = ROUTES[route];
  app.innerHTML = view.render();
  document.title = `${view.title} — Hearth & Ledger`;
  for (const link of nav.querySelectorAll('a')) {
    link.classList.toggle('active', link.getAttribute('href') === `#${route}`);
    if (link.getAttribute('href') === `#${route}`) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  }
  window.scrollTo(0, 0);
}

function rerender() {
  saveState(state);
  render();
}

function dollarsToCents(value) {
  const n = Math.round(parseFloat(value) * 100);
  return Number.isFinite(n) ? n : null;
}

function uid(prefix) {
  return `${prefix}${Date.now().toString(36)}${Math.floor(Math.random() * 1e6).toString(36)}`;
}

app.addEventListener('submit', (event) => {
  const form = event.target;
  event.preventDefault();

  if (form.id === 'add-tx') {
    const data = new FormData(form);
    const amount = dollarsToCents(data.get('amount'));
    if (amount === null || amount <= 0) return;
    state.transactions.push({
      id: uid('t'),
      date: String(data.get('date') || '2026-11-26'),
      kind: String(data.get('kind')),
      category: String(data.get('category')),
      note: String(data.get('note')).trim(),
      amount: data.get('kind') === 'income' ? amount : -amount,
    });
    rerender();
    return;
  }

  if (form.id === 'tx-filter') {
    const data = new FormData(form);
    txFilter = { q: String(data.get('q') || ''), category: String(data.get('category') || 'all') };
    render();
    return;
  }

  if (form.id === 'add-goal') {
    const data = new FormData(form);
    const target = dollarsToCents(data.get('target'));
    const saved = dollarsToCents(data.get('saved') || '0') || 0;
    if (target === null || target <= 0) return;
    state.goals.push({
      id: uid('g'),
      name: String(data.get('name')).trim(),
      target,
      saved: Math.max(0, saved),
      note: String(data.get('note') || '').trim() || 'A new goal for the household.',
    });
    rerender();
    return;
  }

  if (form.dataset.budget) {
    const amount = dollarsToCents(new FormData(form).get('amount'));
    if (amount === null || amount < 0) return;
    state.budgets[form.dataset.budget] = amount;
    rerender();
    return;
  }

  if (form.dataset.goal) {
    const amount = dollarsToCents(new FormData(form).get('amount'));
    if (amount === null || amount <= 0) return;
    const goal = state.goals.find((g) => g.id === form.dataset.goal);
    if (goal) goal.saved = Math.min(goal.target, goal.saved + amount);
    rerender();
  }
});

app.addEventListener('click', (event) => {
  const del = event.target.closest('[data-delete-tx]');
  if (del) {
    state.transactions = state.transactions.filter((t) => t.id !== del.dataset.deleteTx);
    rerender();
    return;
  }
  const pay = event.target.closest('[data-pay-bill]');
  if (pay) {
    const bill = state.bills.find((b) => b.id === pay.dataset.payBill);
    if (bill) bill.paid = true;
    rerender();
  }
});

document.getElementById('reset-demo').addEventListener('click', () => {
  if (confirm('Reset the household to its November starting figures? Your changes will be cleared.')) {
    state = resetState();
    txFilter = { q: '', category: 'all' };
    rerender();
  }
});

document.getElementById('month-label').textContent = 'November 2026';

window.addEventListener('hashchange', render);
render();
