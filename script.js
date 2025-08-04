let expenses = [];
let budgets = {
  Spending: 0,
  Saving: 0,
  Giving: 0
};

function showTab(tabId) {
  document.querySelectorAll('.tab-content').forEach(tab => tab.classList.add('hidden'));
  document.getElementById(tabId).classList.remove('hidden');
}

document.getElementById('expense-form').addEventListener('submit', function(e) {
  e.preventDefault();
  const desc = document.getElementById('desc').value;
  const amount = parseFloat(document.getElementById('amount').value);
  const category = document.getElementById('category').value;

  if (!desc || !amount || !category) return;

  expenses.push({ desc, amount, category });
  renderExpenses();
  this.reset();
  showTab('summary');
});

function calculateBudgets() {
  const income = parseFloat(document.getElementById('income-amount').value || 0);
  const savePercent = parseFloat(document.getElementById('percent-save').value || 0);
  const spendPercent = parseFloat(document.getElementById('percent-spend').value || 0);
  const givePercent = parseFloat(document.getElementById('percent-give').value || 0);

  budgets.Saving = (income * savePercent) / 100;
  budgets.Spending = (income * spendPercent) / 100;
  budgets.Giving = (income * givePercent) / 100;

  const out = document.getElementById('calculated-budgets');
  out.innerHTML = `
    <p>Saving Budget: $${budgets.Saving.toFixed(2)}</p>
    <p>Spending Budget: $${budgets.Spending.toFixed(2)}</p>
    <p>Giving Budget: $${budgets.Giving.toFixed(2)}</p>
  `;
  renderExpenses();
}

function renderExpenses() {
  const list = document.getElementById('expense-list');
  const totalsDiv = document.getElementById('totals');
  list.innerHTML = '';
  let totals = { Spending: 0, Saving: 0, Giving: 0 };

  expenses.forEach(exp => {
    totals[exp.category] += exp.amount;
    const li = document.createElement('li');
    li.textContent = `${exp.category}: $${exp.amount.toFixed(2)} - ${exp.desc}`;
    list.appendChild(li);
  });

  totalsDiv.innerHTML = `
    <p>Spending: $${totals.Spending.toFixed(2)} / $${budgets.Spending}</p>
    <p>Saving: $${totals.Saving.toFixed(2)} / $${budgets.Saving}</p>
    <p>Giving: $${totals.Giving.toFixed(2)} / $${budgets.Giving}</p>
  `;
}
