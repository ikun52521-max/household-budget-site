// Hearth & Ledger — household data layer.
// One household, one month at a time. All figures are stored as cents so the
// totals never drift, and every view reads from this single store. The seed
// below is the Marlowe household's November 2026: two salaries in, the usual
// bills and shops out. Edits are kept in localStorage, so the site remembers
// what the household changes and still opens with real figures on a fresh
// browser.

export const HOUSEHOLD = {
  name: 'The Marlowe Household',
  members: ['Maya', 'Jordan', 'Noor', 'Theo'],
  currency: 'USD',
  month: '2026-11',
};

export const CATEGORIES = [
  { id: 'housing', label: 'Housing', color: '#1e4d3b' },
  { id: 'groceries', label: 'Groceries', color: '#4d8a5f' },
  { id: 'dining', label: 'Dining out', color: '#e8a13a' },
  { id: 'transport', label: 'Transport', color: '#5b7fa6' },
  { id: 'utilities', label: 'Utilities', color: '#7a6aa8' },
  { id: 'health', label: 'Health', color: '#c96f5a' },
  { id: 'kids', label: 'Kids', color: '#d97ba6' },
  { id: 'entertainment', label: 'Entertainment', color: '#3fa7a0' },
  { id: 'clothing', label: 'Clothing', color: '#8a6d4b' },
  { id: 'pets', label: 'Pets', color: '#a8a04d' },
  { id: 'subscriptions', label: 'Subscriptions', color: '#6b7c8d' },
  { id: 'other', label: 'Other', color: '#9b8f83' },
];

export const SEED_BUDGETS = {
  housing: 165000,
  groceries: 65000,
  dining: 30000,
  transport: 28000,
  utilities: 22000,
  health: 15000,
  kids: 25000,
  entertainment: 15000,
  clothing: 20000,
  pets: 12000,
  subscriptions: 9000,
  other: 15000,
};

// Amounts in cents. Positive = money in, negative = money out.
export const SEED_TRANSACTIONS = [
  { id: 't01', date: '2026-11-01', kind: 'income', category: 'other', note: 'Salary — Maya (Riverbank Studio)', amount: 390000 },
  { id: 't02', date: '2026-11-01', kind: 'expense', category: 'housing', note: 'Monthly rent', amount: -165000 },
  { id: 't03', date: '2026-11-02', kind: 'expense', category: 'groceries', note: 'Greenmart weekly shop', amount: -14280 },
  { id: 't04', date: '2026-11-03', kind: 'expense', category: 'transport', note: 'Metro card top-up — Jordan', amount: -6500 },
  { id: 't05', date: '2026-11-04', kind: 'expense', category: 'dining', note: 'Pizza night with the kids', amount: -4860 },
  { id: 't06', date: '2026-11-05', kind: 'expense', category: 'kids', note: 'Theo — school trip payment', amount: -7500 },
  { id: 't07', date: '2026-11-06', kind: 'expense', category: 'groceries', note: 'Bakery and farmers market', amount: -5840 },
  { id: 't08', date: '2026-11-07', kind: 'expense', category: 'entertainment', note: 'Cinema — family Saturday', amount: -6200 },
  { id: 't09', date: '2026-11-08', kind: 'expense', category: 'subscriptions', note: 'Streaming bundle', amount: -2499 },
  { id: 't10', date: '2026-11-09', kind: 'expense', category: 'groceries', note: 'Greenmart weekly shop', amount: -12840 },
  { id: 't11', date: '2026-11-10', kind: 'expense', category: 'health', note: 'Pharmacy — Noor prescription', amount: -3240 },
  { id: 't12', date: '2026-11-11', kind: 'expense', category: 'utilities', note: 'Electric bill — October usage', amount: -13210 },
  { id: 't13', date: '2026-11-12', kind: 'expense', category: 'dining', note: 'Lunch with Maya’s mum', amount: -4120 },
  { id: 't14', date: '2026-11-13', kind: 'expense', category: 'clothing', note: 'Winter coats — Noor and Theo', amount: -16400 },
  { id: 't15', date: '2026-11-14', kind: 'expense', category: 'transport', note: 'Fuel — family car', amount: -5800 },
  { id: 't16', date: '2026-11-15', kind: 'income', category: 'other', note: 'Salary — Jordan (Northside Clinic)', amount: 295000 },
  { id: 't17', date: '2026-11-15', kind: 'expense', category: 'utilities', note: 'Internet and phone', amount: -11200 },
  { id: 't18', date: '2026-11-16', kind: 'expense', category: 'groceries', note: 'Greenmart weekly shop', amount: -15120 },
  { id: 't19', date: '2026-11-17', kind: 'expense', category: 'pets', note: 'Vet check — Biscuit the dog', amount: -8900 },
  { id: 't20', date: '2026-11-18', kind: 'expense', category: 'dining', note: 'Takeaway — busy Wednesday', amount: -3850 },
  { id: 't21', date: '2026-11-19', kind: 'expense', category: 'kids', note: 'Noor — ballet term fees', amount: -12000 },
  { id: 't22', date: '2026-11-20', kind: 'expense', category: 'utilities', note: 'Water bill', amount: -6400 },
  { id: 't23', date: '2026-11-21', kind: 'expense', category: 'entertainment', note: 'Board games and books', amount: -4750 },
  { id: 't24', date: '2026-11-22', kind: 'expense', category: 'groceries', note: 'Greenmart weekly shop', amount: -11960 },
  { id: 't25', date: '2026-11-23', kind: 'expense', category: 'transport', note: 'Fuel — family car', amount: -5200 },
  { id: 't26', date: '2026-11-24', kind: 'expense', category: 'health', note: 'Dentist — Jordan check-up', amount: -9800 },
  { id: 't27', date: '2026-11-25', kind: 'expense', category: 'dining', note: 'Anniversary dinner', amount: -12400 },
  { id: 't28', date: '2026-11-25', kind: 'income', category: 'other', note: 'Sold the old bikes', amount: 18000 },
  { id: 't29', date: '2026-11-26', kind: 'expense', category: 'other', note: 'Gift for Gran’s birthday', amount: -4500 },
];

export const SEED_GOALS = [
  { id: 'g1', name: 'Emergency fund', target: 600000, saved: 425000, note: 'Three months of essentials, kept in a separate account.' },
  { id: 'g2', name: 'Summer holiday by the sea', target: 240000, saved: 115000, note: 'A week at the coast in July — cottage booked, train fares to go.' },
  { id: 'g3', name: 'New bikes for Noor and Theo', target: 90000, saved: 32000, note: 'They have outgrown the old ones; helmets included.' },
  { id: 'g4', name: 'Kitchen refresh', target: 350000, saved: 80000, note: 'New worktops and a proper pantry, planned for spring.' },
];

export const SEED_BILLS = [
  { id: 'b1', name: 'Rent', amount: 165000, due: '2026-11-01', paid: true },
  { id: 'b2', name: 'Electric', amount: 13210, due: '2026-11-12', paid: true },
  { id: 'b3', name: 'Internet & phone', amount: 11200, due: '2026-11-15', paid: true },
  { id: 'b4', name: 'Water', amount: 6400, due: '2026-11-20', paid: true },
  { id: 'b5', name: 'Gym — family membership', amount: 4500, due: '2026-11-28', paid: false },
  { id: 'b6', name: 'Home insurance', amount: 9800, due: '2026-11-30', paid: false },
];

// Six months of history for the reports view (income and spending in cents).
export const SEED_HISTORY = [
  { month: 'Jun 2026', income: 685000, spent: 418000 },
  { month: 'Jul 2026', income: 685000, spent: 472000 },
  { month: 'Aug 2026', income: 703000, spent: 531000 },
  { month: 'Sep 2026', income: 685000, spent: 396000 },
  { month: 'Oct 2026', income: 685000, spent: 442000 },
  { month: 'Nov 2026', income: 703000, spent: 0 }, // November fills itself in from the transactions
];

const STORAGE_KEY = 'hearth-ledger-v1';

function freshState() {
  return {
    budgets: { ...SEED_BUDGETS },
    transactions: SEED_TRANSACTIONS.map((t) => ({ ...t })),
    goals: SEED_GOALS.map((g) => ({ ...g })),
    bills: SEED_BILLS.map((b) => ({ ...b })),
  };
}

export function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return freshState();
    const parsed = JSON.parse(raw);
    if (!parsed || !Array.isArray(parsed.transactions)) return freshState();
    return parsed;
  } catch {
    return freshState();
  }
}

export function saveState(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Private mode or a full store: the site still works for the session.
  }
}

export function resetState() {
  localStorage.removeItem(STORAGE_KEY);
  return freshState();
}

export function categoryOf(id) {
  return CATEGORIES.find((c) => c.id === id) || CATEGORIES[CATEGORIES.length - 1];
}

export function money(cents) {
  const sign = cents < 0 ? '−' : '';
  const abs = Math.abs(cents);
  return `${sign}$${(abs / 100).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

export function monthTotals(state, month) {
  let income = 0;
  let spent = 0;
  const byCategory = {};
  for (const t of state.transactions) {
    if (!t.date.startsWith(month)) continue;
    if (t.kind === 'income') income += t.amount;
    else {
      spent += -t.amount;
      byCategory[t.category] = (byCategory[t.category] || 0) + -t.amount;
    }
  }
  return { income, spent, saved: income - spent, byCategory };
}

export function budgetProgress(state, month) {
  const { byCategory } = monthTotals(state, month);
  return CATEGORIES.map((c) => {
    const planned = state.budgets[c.id] || 0;
    const spent = byCategory[c.id] || 0;
    return { ...c, planned, spent, left: planned - spent, pct: planned ? spent / planned : 0 };
  });
}

export function historyWithCurrent(state) {
  const { income, spent } = monthTotals(state, HOUSEHOLD.month);
  return SEED_HISTORY.map((h) =>
    h.month === 'Nov 2026' ? { ...h, income, spent } : h,
  );
}
