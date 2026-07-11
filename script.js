const text = document.getElementById("text");
const amount = document.getElementById("amount");
const btn = document.getElementById("btn");
const list = document.getElementById("list");
const balance = document.getElementById("balance");

let expenses = JSON.parse(localStorage.getItem("expenses")) || [];

function updateUI() {

    list.innerHTML = "";

    let total = 0;

    expenses.forEach((expense, index) => {

        total += expense.amount;

        const li = document.createElement("li");

        li.innerHTML = `
            ${expense.name} - ₹${expense.amount}
            <button class="delete-btn" onclick="deleteExpense(${index})">Delete</button>
        `;

        list.appendChild(li);

    });

    balance.innerText = `₹${total}`;

    localStorage.setItem("expenses", JSON.stringify(expenses));

}

btn.addEventListener("click", () => {

    const name = text.value.trim();
    const value = Number(amount.value);

    if(name === "" || value <= 0){
        alert("Please enter valid details.");
        return;
    }

    expenses.push({
        name: name,
        amount: value
    });

    text.value = "";
    amount.value = "";

    updateUI();

});

function deleteExpense(index){

    expenses.splice(index,1);

    updateUI();

}

updateUI();