let income = Number(localStorage.getItem("income")) || 0;
let expense = Number(localStorage.getItem("expense")) || 0;

const form = document.getElementById("transaction-form");
const incomeText = document.getElementById("total-income");
const expenseText = document.getElementById("total-expense");
const balanceText = document.getElementById("balance");

incomeText.innerText = "₹" + income;
expenseText.innerText = "₹" + expense;
balanceText.innerText = "₹" + (income - expense);

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const amount = Number(document.getElementById("amount").value);
  const type = document.getElementById("type").value;

  if (type === "income") {
    income += amount;
    localStorage.setItem("income", income);
    incomeText.innerText = "₹" + income;
  } else {
    expense += amount;
    localStorage.setItem("expense", expense);
    expenseText.innerText = "₹" + expense;
  }

  balanceText.innerText = "₹" + (income - expense);
  form.reset();
});
