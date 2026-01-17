let cart = [];
let total = 0;

function addToCart(name, price) {
    let item = cart.find(i => i.name === name);
    if (item) item.qty++;
    else cart.push({ name, price, qty: 1 });
    updateCart();
}

function updateCart() {
    let list = document.getElementById("cartItems");
    list.innerHTML = "";
    total = 0;

    cart.forEach((i, index) => {
        total += i.price * i.qty;
        list.innerHTML += `
            <li class="list-group-item d-flex justify-content-between align-items-center">
                ${i.name} × ${i.qty}
                <div>
                    <button class="btn btn-sm btn-outline-secondary" onclick="changeQty(${index},-1)">−</button>
                    <button class="btn btn-sm btn-outline-secondary" onclick="changeQty(${index},1)">+</button>
                    <button class="btn btn-sm btn-danger" onclick="removeItem(${index})">✖</button>
                </div>
            </li>
        `;
    });

    document.getElementById("total").innerText = total;
    document.getElementById("cartCount").innerText = cart.length;
}

function changeQty(index, change) {
    cart[index].qty += change;
    if (cart[index].qty <= 0) cart.splice(index, 1);
    updateCart();
}

function removeItem(index) {
    cart.splice(index, 1);
    updateCart();
}

function checkout() {
    let orders = JSON.parse(localStorage.getItem("orders")) || [];
    orders.push({ items: cart, total, date: new Date().toLocaleString() });
    localStorage.setItem("orders", JSON.stringify(orders));
    alert("Order placed!");
    cart = [];
    updateCart();
}

function searchProducts() {
    let input = document.getElementById("searchInput").value.toLowerCase();
    document.querySelectorAll(".product-card").forEach(p => {
        p.style.display = p.dataset.name.includes(input) ? "block" : "none";
    });
}

function showDetails(title, desc, price) {
    document.getElementById("detailTitle").innerText = title;
    document.getElementById("detailDesc").innerText = desc;
    document.getElementById("detailPrice").innerText = price;
    new bootstrap.Modal(document.getElementById("detailsModal")).show();
}
