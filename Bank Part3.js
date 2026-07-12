// State Management
let transactions = [];

// DOM Elements
const form = document.getElementById('transaction-form');
const descriptionInput = document.getElementById('description');
const amountInput = document.getElementById('amount');
const typeInput = document.getElementById('type');
const transactionList = document.getElementById('transaction-list');

const totalBalanceEl = document.getElementById('total-balance');
const totalIncomeEl = document.getElementById('total-income');
const totalExpenseEl = document.getElementById('total-expense');

// Update UI Values (Totals and Ledger)
function updateSummary() {
    let balance = 0;
    let income = 0;
    let expense = 0;

    transactions.forEach(t => {
        if (t.type === 'income') {
            income += t.amount;
            balance += t.amount;
        } else if (t.type === 'expense') {
            expense += t.amount;
            balance -= t.amount;
        }
    });

    // Formatting values safely as currency
    totalBalanceEl.innerText = `${balance < 0 ? '-' : ''}$${Math.abs(balance).toFixed(2)}`;
    totalIncomeEl.innerText = `+$${income.toFixed(2)}`;
    totalExpenseEl.innerText = `-$${expense.toFixed(2)}`;
}

// Render dynamic ledger elements
function renderHistory() {
    // Clear list container
    transactionList.innerHTML = '';

    if (transactions.length === 0) {
        transactionList.innerHTML = '<li class="empty-state">No transactions recorded yet.</li>';
        return;
    }

    // Populate tracking history array backward to show freshest on top
    [...transactions].reverse().forEach(t => {
        const li = document.createElement('li');
        li.classList.add(t.type === 'income' ? 'income-item' : 'expense-item');

        const displayAmount = t.type === 'income' ? `+$${t.amount.toFixed(2)}` : `-$${t.amount.toFixed(2)}`;
        const amountClass = t.type === 'income' ? 'plus' : 'minus';

        li.innerHTML = `
            <span class="item-desc">${t.description}</span>
            <span class="money ${amountClass}">${displayAmount}</span>
        `;

        transactionList.appendChild(li);
    });
}

// Handle Form Submission Events
form.addEventListener('submit', function (e) {
    e.preventDefault();

    const descValue = descriptionInput.value.trim();
    const amountValue = parseFloat(amountInput.value);
    const typeValue = typeInput.value;

    // Validate inputs explicitly
    if (!descValue || isNaN(amountValue) || amountValue <= 0) {
        alert('Please enter a valid description and positive amount value.');
        return;
    }

    // Instantiating a new data record
    const newTransaction = {
        id: Date.now(),
        description: descValue,
        amount: amountValue,
        type: typeValue
    };

    // Update global app state arrays
    transactions.push(newTransaction);

    // Refresh display
    updateSummary();
    renderHistory();

    // Reset entry inputs
    form.reset();
});