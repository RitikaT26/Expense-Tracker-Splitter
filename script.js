let transactions= JSON.parse(localStorage.getItem("transactions")) || [];
const list = document.getElementById("list");
const filterMonth = document.getElementById("filterMonth");

document.getElementById("expenseForm").addEventListener("submit", e=> {
    e.preventDefault();

    const transaction = {
        desc: desc.value,
        amount: parseFloat(amount.value),
        type: type.value,
        month: month.value,
    };

    transactions.push(transaction);
    localStorage.setItem("transactions", JSON.stringify(transactions));
    display();
});

function display() 
{
    list.innerHTML = "";
    const sm = filterMonth.value;

    const fd= sm ? transactions.filter(t => t.month === sm) : transactions;
    
    fd.forEach(t => {
        const li = document.createElement("li");
        li.textContent = `${t.desc} - ₹${t.amount} (${t.type})`;
        list.appendChild(li);
    });

    updateChart(fd);
    updateMonths();
}

function updateChart(data)
{
    const income = data.filter(t => t.type === "income").reduce((a,b) => a+b.amount, 0);
    const expense = data.filter(t => t.type === "expense").reduce((a,b) => a+b.amount, 0);

    new CharacterData(document.getElementById("chart"), {
        type: "pie",
        data: {
            labels: ["Income","Expense"],
            datasets: [{
                data: [income,expense],
                backgroundColor: ["green", "red"]
            }]
        }
    });
}

function updateMonths()
{
    const months= [...new Set(transactions.map(t => t.month))];
    filterMonth.innerHTML = `<option value="">All Months</option>`;
    months.forEach(m => {
        filterMonth.innerHTML += `<option value="${m}">${m}</option>`;
    });
}

function exportCSV() 
{
    let csv = "Description,Amount,Type,Month\n";
    transactions.forEach(t => {
        csv += `${t.desc},${t.amount},${t.type},${t.month}\n`;
    });

    const bl= new Blob([csv], {type: "text/csv"});
    const a = document.createElement("a");
    a.href= URL.createObjectURL(bl);
    a.download= "expenses.csv";
    a.click();
}

display();