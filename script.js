document.addEventListener('DOMContentLoaded', () => {
    const transactionForm = document.getElementById('transaction-form');
    const transactionList = document.getElementById('transaction-list');

    function loadTransactions() {
        const transactions = JSON.parse(localStorage.getItem('transactions')) || [];
        transactions.sort((a, b) => new Date(b.date) - new Date(a.date));

        transactionList.innerHTML = '';

        transactions.forEach(transaction => {
            const li = document.createElement('li');
            li.dataset.id = transaction.id;
            li.innerHTML = `
                <div class="transaction-details">
                    <span class="transaction-date">${transaction.date}</span>
                    <span class="transaction-description">${transaction.description}</span>
                </div>
                <span class="transaction-amount">€${parseFloat(transaction.amount).toFixed(2)}</span>
                <button class="delete-btn">X</button>
            `;
            transactionList.appendChild(li);
        });
    }

    transactionForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const date = document.getElementById('date').value;
        const amount = document.getElementById('amount').value;
        const description = document.getElementById('description').value;

        if (date && amount && description) {
            const newTransaction = {
                id: Date.now(),
                date,
                amount,
                description
            };

            const transactions = JSON.parse(localStorage.getItem('transactions')) || [];
            transactions.push(newTransaction);
            localStorage.setItem('transactions', JSON.stringify(transactions));

            transactionForm.reset();
            loadTransactions();
        }
    });

    transactionList.addEventListener('click', (e) => {
        if (e.target.classList.contains('delete-btn')) {
            const listItem = e.target.closest('li');
            const idToDelete = parseInt(listItem.dataset.id, 10);

            let transactions = JSON.parse(localStorage.getItem('transactions')) || [];
            transactions = transactions.filter(t => t.id !== idToDelete);
            localStorage.setItem('transactions', JSON.stringify(transactions));

            listItem.remove();
        }
    });

    loadTransactions();
});