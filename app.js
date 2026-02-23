const form = document.getElementById("transactionForm");
const titleInput = document.getElementById("title");
const amountInput = document.getElementById("amount");
const typeInput = document.getElementById("type");

const balanceEl = document.getElementById("balance");
const incomeEl = document.getElementById("income");
const expensesEl = document.getElementById("expenses");
const historyEl = document.getElementById("history");

let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

function updateUI() {
    historyEl.innerHTML = "";

    let income = 0;
    let expenses = 0;

    transactions.forEach((t, index) => {
        const li = document.createElement("li");
        li.classList.add(t.type);

        li.innerHTML = `
            ${t.title} 
            <span>₹${t.amount}</span>
            <button onclick="deleteTransaction(${index})">❌</button>
        `;

        historyEl.appendChild(li);

        if (t.type === "income") {
            income += t.amount;
        } else {
            expenses += t.amount;
        }
    });

    const balance = income - expenses;

    balanceEl.innerText = `₹${balance}`;
    incomeEl.innerText = `₹${income}`;
    expensesEl.innerText = `₹${expenses}`;

    localStorage.setItem("transactions", JSON.stringify(transactions));
}

function deleteTransaction(index) {
    transactions.splice(index, 1);
    updateUI();
}

form.addEventListener("submit", (e) => {
    e.preventDefault();

    const transaction = {
        title: titleInput.value,
        amount: +amountInput.value,
        type: typeInput.value
    };

    transactions.push(transaction);

    titleInput.value = "";
    amountInput.value = "";

    updateUI();
});

updateUI();