const balanceEl = document.getElementById("balance");
const incomeEl = document.getElementById("income");
const expenseEl = document.getElementById("expense");
const listEl = document.getElementById("list");
const addBtn = document.getElementById("addBtn");

let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

// Add transaction
addBtn.addEventListener("click", () => {
  const text = document.getElementById("text").value;
  const amount = +document.getElementById("amount").value;
  const type = document.getElementById("type").value;

  if (text === "" || amount === 0) {
    alert("Please enter valid details!");
    return;
  }

  const transaction = {
    id: Date.now(),
    text,
    amount,
    type
  };

  transactions.push(transaction);
  localStorage.setItem("transactions", JSON.stringify(transactions));

  document.getElementById("text").value = "";
  document.getElementById("amount").value = "";

  renderTransactions();
  updateSummary();
});

// Delete transaction
function deleteTransaction(id) {
  transactions = transactions.filter(tran => tran.id !== id);
  localStorage.setItem("transactions", JSON.stringify(transactions));
  renderTransactions();
  updateSummary();
}

// Render transactions
function renderTransactions() {
  listEl.innerHTML = "";
  transactions.forEach(tran => {
    const li = document.createElement("li");
    li.classList.add(tran.type);

    li.innerHTML = `
      ${tran.text} <span>₹${tran.amount}</span>
      <span class="delete-btn" onclick="deleteTransaction(${tran.id})">❌</span>
    `;
    listEl.appendChild(li);
  });
}

// Update balance, income, expense
function updateSummary() {
  let income = 0, expense = 0;

  transactions.forEach(tran => {
    if (tran.type === "income") {
      income += tran.amount;
    } else {
      expense += tran.amount;
    }
  });

  balanceEl.textContent = income - expense;
  incomeEl.textContent = income;
  expenseEl.textContent = expense;

  // Update chart
  renderChart(income, expense);
}


// Initialize
// Render transactions
function renderTransactions() {
  listEl.innerHTML = "";
  transactions.forEach(tran => {
    const li = document.createElement("li");
    li.classList.add(tran.type);

    li.innerHTML = `
      ${tran.text} 
      <span class="amount">₹${tran.amount}</span>
      <span class="delete-btn" onclick="deleteTransaction(${tran.id})">❌</span>
    `;
    listEl.appendChild(li);
  });
}
// Chart instance
let expenseChart = null;

function renderChart(income, expense) {
  const ctx = document.getElementById("expenseChart").getContext("2d");

  // If chart exists, destroy before creating new one
  if (expenseChart) {
    expenseChart.destroy();
  }

  expenseChart = new Chart(ctx, {
    type: "pie",
    data: {
      labels: ["Income", "Expense"],
      datasets: [{
        data: [income, expense],
        backgroundColor: ["#28a745", "#e63946"],
        borderWidth: 2
      }]
    },
    options: {
      responsive: true,
      plugins: {
        legend: {
          position: "bottom",
          labels: {
            font: { size: 14 }
          }
        }
      }
    }
  });
}
