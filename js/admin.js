let orders = JSON.parse(localStorage.getItem("orders")) || [];
let table = document.getElementById("ordersTable");

orders.forEach((o, i) => {
    table.innerHTML += `
        <tr>
            <td>${i + 1}</td>
            <td>${o.date}</td>
            <td>${o.items.map(it => it.name).join(", ")}</td>
            <td>KSh ${o.total}</td>
        </tr>
    `;
});

function clearOrders() {
    if (confirm("Clear all orders?")) {
        localStorage.removeItem("orders");
        location.reload();
    }
}
