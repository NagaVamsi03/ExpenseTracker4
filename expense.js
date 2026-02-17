const form = document.getElementById("expense-form");
const descriptionInput = document.getElementById("description");
const amountInput = document.getElementById("amount");
const expenseList = document.getElementById("expense-list");
const totalSpan = document.getElementById("total");

let total = 0;

form.addEventListener("submit", function(e) {
    e.preventDefault();

    const desc = descriptionInput.value;
    const amt = Number(amountInput.value);

    if (desc === "" || amt <= 0) return;

    addExpense(desc, amt);

    descriptionInput.value = "";
    amountInput.value = "";
});

function addExpense(desc, amt) {
    const li = document.createElement("li");
    li.innerHTML = `
        ${desc} - ₹${amt}
        <button class="delete-btn">X</button>
    `;

    expenseList.appendChild(li);

    total += amt;
    updateTotal();

    li.querySelector(".delete-btn").addEventListener("click", function() {
        expenseList.removeChild(li);
        total -= amt;
        updateTotal();
    });
}

function updateTotal() {
    totalSpan.textContent = total;
}