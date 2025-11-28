// CART FUNCTIONS ------------------------------

function getCart() {
    return JSON.parse(localStorage.getItem("cart") || "[]");
}

function saveCart(cart) {
    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartCount();
}

function addToCart(name, price) {
    let cart = getCart();

    let item = cart.find(p => p.name === name);

    if (item) item.qty++;
    else cart.push({ name, price, qty: 1 });

    saveCart(cart);
    alert(name + " added to cart!");
}

function updateCartCount() {
    let cart = getCart();
    let total = cart.reduce((sum, item) => sum + item.qty, 0);
    document.getElementById("cart-count").innerText = total;
}

// CART PAGE -----------------------------------

function renderCartPage() {
    if (!document.getElementById("cart-table")) return;

    let cart = getCart();
    let table = document.getElementById("cart-table");
    let grandTotal = 0;

    cart.forEach((item, index) => {
        let row = document.createElement("tr");

        grandTotal += item.price * item.qty;

        row.innerHTML = `
            <td>${item.name}</td>
            <td>${item.price}</td>
            <td>
                <button onclick="changeQty(${index}, -1)">-</button>
                ${item.qty}
                <button onclick="changeQty(${index}, 1)">+</button>
            </td>
            <td>${item.price * item.qty}</td>
            <td><button onclick="removeItem(${index})">Remove</button></td>
        `;

        table.appendChild(row);
    });

    document.getElementById("grand-total").innerText = grandTotal;
}

function changeQty(index, amount) {
    let cart = getCart();

    cart[index].qty += amount;

    if (cart[index].qty <= 0) cart.splice(index, 1);

    saveCart(cart);
    location.reload();
}

function removeItem(index) {
    let cart = getCart();
    cart.splice(index, 1);
    saveCart(cart);
    location.reload();
}

// CHECKOUT -------------------------------------

function loadCheckoutTotal() {
    if (!document.getElementById("checkout-total")) return;

    let cart = getCart();
    let total = cart.reduce((sum, item) => sum + item.qty * item.price, 0);
    document.getElementById("checkout-total").innerText = total;
}

function placeOrder() {
    alert("Order placed successfully!");
    localStorage.removeItem("cart");
    window.location.href = "index.html";
}

// REVIEWS -------------------------------------

function addReview() {
    let name = document.getElementById("reviewer").value;
    let text = document.getElementById("review-text").value;

    if (name.trim() === "" || text.trim() === "") {
        alert("Fill both fields!");
        return;
    }

    let reviews = JSON.parse(localStorage.getItem("reviews") || "[]");

    reviews.push({ name, text });
    localStorage.setItem("reviews", JSON.stringify(reviews));

    loadReviews();
}

function loadReviews() {
    let container = document.getElementById("review-list");
    if (!container) return;

    container.innerHTML = "";

    let reviews = JSON.parse(localStorage.getItem("reviews") || "[]");

    reviews.forEach(r => {
        container.innerHTML += `<p><b>${r.name}:</b> ${r.text}</p>`;
    });
}

// ADMIN PANEL ---------------------------------

function loadAdmin() {
    let container = document.getElementById("order-list");
    let revContainer = document.getElementById("admin-reviews");

    if (!container && !revContainer) return;

    // Orders are fake for demo (can be added if needed)
    container.innerHTML = "<p>No backend — demo mode only.</p>";

    let reviews = JSON.parse(localStorage.getItem("reviews") || "[]");

    reviews.forEach(r => {
        revContainer.innerHTML += `<p><b>${r.name}:</b> ${r.text}</p>`;
    });
}

// ON PAGE LOAD ------------------------------

document.addEventListener("DOMContentLoaded", () => {
    updateCartCount();
    renderCartPage();
    loadCheckoutTotal();
    loadReviews();
    loadAdmin();
});
