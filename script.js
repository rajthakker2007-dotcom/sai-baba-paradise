// Basic demo data for perfumes
const products = [
    {
        id: 1,
        name: "Dior Sauvage",
        brand: "Dior",
        price: 9500,
        type: "male"
    },
    {
        id: 2,
        name: "Chanel No. 5",
        brand: "Chanel",
        price: 11000,
        type: "female"
    },
    {
        id: 3,
        name: "Gucci Bloom",
        brand: "Gucci",
        price: 8800,
        type: "female"
    },
    {
        id: 4,
        name: "Versace Eros",
        brand: "Versace",
        price: 7900,
        type: "male"
    },
    {
        id: 5,
        name: "Tom Ford Black Orchid",
        brand: "Tom Ford",
        price: 12500,
        type: "unisex"
    },
    {
        id: 6,
        name: "Burberry Her",
        brand: "Burberry",
        price: 8200,
        type: "female"
    }
];

// Local storage helpers
function getCart() {
    const cartJson = localStorage.getItem("cart");
    if (!cartJson) return [];
    try {
        return JSON.parse(cartJson);
    } catch (e) {
        return [];
    }
}

function saveCart(cart) {
    localStorage.setItem("cart", JSON.stringify(cart));
}

// Update cart count in navbar
function updateCartCount() {
    const cart = getCart();
    const countSpan = document.getElementById("cart-count");
    if (!countSpan) return;
    let totalQty = 0;
    cart.forEach(item => {
        totalQty += item.qty;
    });
    countSpan.textContent = totalQty;
}

// Add product to cart
function addToCart(productId) {
    const cart = getCart();
    const existing = cart.find(item => item.id === productId);
    if (existing) {
        existing.qty += 1;
    } else {
        cart.push({ id: productId, qty: 1 });
    }
    saveCart(cart);
    updateCartCount();
    alert("Perfume added to cart!");
}

// Find product by ID
function findProductById(id) {
    return products.find(p => p.id === id);
}

// Render featured products on home page
function renderFeaturedProducts() {
    const container = document.getElementById("featured-products");
    if (!container) return;

    const featured = products.slice(0, 3);
    container.innerHTML = "";
    featured.forEach(prod => {
        const card = document.createElement("div");
        card.className = "product-card";
        card.innerHTML = `
            <div>
                <h3>${prod.name}</h3>
                <p class="product-brand">${prod.brand}</p>
                <p class="product-price">₹${prod.price}</p>
                <p class="product-type">Type: ${prod.type}</p>
            </div>
            <div class="product-actions">
                <button class="btn secondary-btn" onclick="addToCart(${prod.id})">
                    Add to Cart
                </button>
            </div>
        `;
        container.appendChild(card);
    });
}

// Render all products on shop page
function renderShopProducts(filterType = "all", filterBrand = "all") {
    const container = document.getElementById("shop-products");
    if (!container) return;

    container.innerHTML = "";
    let filtered = products.slice();

    if (filterType !== "all") {
        filtered = filtered.filter(p => p.type === filterType);
    }
    if (filterBrand !== "all") {
        filtered = filtered.filter(p => p.brand === filterBrand);
    }

    if (filtered.length === 0) {
        container.textContent = "No perfumes match selected filters.";
        return;
    }

    filtered.forEach(prod => {
        const card = document.createElement("div");
        card.className = "product-card";
        card.innerHTML = `
            <div>
                <h3>${prod.name}</h3>
                <p class="product-brand">${prod.brand}</p>
                <p class="product-price">₹${prod.price}</p>
                <p class="product-type">Type: ${prod.type}</p>
            </div>
            <div class="product-actions">
                <button class="btn secondary-btn" onclick="addToCart(${prod.id})">
                    Add to Cart
                </button>
            </div>
        `;
        container.appendChild(card);
    });
}

// Render cart table
function renderCartPage() {
    const tbody = document.getElementById("cart-items");
    if (!tbody) return;

    const cart = getCart();
    tbody.innerHTML = "";

    if (cart.length === 0) {
        const row = document.createElement("tr");
        row.innerHTML = `<td colspan="5">Your cart is empty.</td>`;
        tbody.appendChild(row);
        updateCartTotals(0);
        return;
    }

    let subtotal = 0;

    cart.forEach(item => {
        const product = findProductById(item.id);
        if (!product) return;
        const lineTotal = product.price * item.qty;
        subtotal += lineTotal;

        const row = document.createElement("tr");
        row.innerHTML = `
            <td>${product.name}</td>
            <td>${product.price}</td>
            <td>${item.qty}</td>
            <td>${lineTotal}</td>
            <td>
                <button class="btn secondary-btn" onclick="removeFromCart(${item.id})">
                    Remove
                </button>
            </td>
        `;
        tbody.appendChild(row);
    });

    updateCartTotals(subtotal);
}

// Update cart totals
function updateCartTotals(subtotal) {
    const shippingEl = document.getElementById("cart-shipping");
    const subtotalEl = document.getElementById("cart-subtotal");
    const totalEl = document.getElementById("cart-total");
    if (!shippingEl || !subtotalEl || !totalEl) return;

    const shipping = subtotal > 0 ? 150 : 0;
    const total = subtotal + shipping;

    subtotalEl.textContent = subtotal;
    shippingEl.textContent = shipping;
    totalEl.textContent = total;
}

// Remove item from cart
function removeFromCart(productId) {
    let cart = getCart();
    cart = cart.filter(item => item.id !== productId);
    saveCart(cart);
    updateCartCount();
    renderCartPage();
}

// Checkout form handler
function setupCheckoutForm() {
    const form = document.getElementById("checkout-form");
    if (!form) return;

    form.addEventListener("submit", function (event) {
        event.preventDefault();
        alert("Order placed successfully! (Demo)");
        localStorage.removeItem("cart");
        updateCartCount();
        window.location.href = "index.html";
    });
}

// Login form handler (demo)
function setupLoginForm() {
    const form = document.getElementById("login-form");
    if (!form) return;

    form.addEventListener("submit", function (event) {
        event.preventDefault();
        const emailInput = document.getElementById("login-email");
        const email = emailInput ? emailInput.value : "";
        alert("Logged in as: " + email + " (Demo only)");
        window.location.href = "index.html";
    });
}

// Review form handler
function setupReviewForm() {
    const form = document.getElementById("review-form");
    const reviewList = document.getElementById("review-list");
    if (!form || !reviewList) return;

    form.addEventListener("submit", function (event) {
        event.preventDefault();
        const name = document.getElementById("review-name").value;
        const text = document.getElementById("review-text").value;
        const ratingValue = document.getElementById("review-rating").value;

        const card = document.createElement("div");
        card.className = "review-card";
        card.innerHTML = `
            <h3>${name}</h3>
            <p>"${text}"</p>
            <p class="rating">Rating: ${"★".repeat(ratingValue)}</p>
        `;
        reviewList.appendChild(card);

        form.reset();
        alert("Thank you for your review! (Demo)");
    });
}

// Admin panel handler
function setupAdminForm() {
    const form = document.getElementById("admin-form");
    if (!form) return;

    form.addEventListener("submit", function (event) {
        event.preventDefault();
        const name = document.getElementById("admin-name").value;
        const brand = document.getElementById("admin-brand").value;
        const price = document.getElementById("admin-price").value;

        console.log("New perfume added (demo):", { name, brand, price });
        alert("New perfume added in console log (demo only).");
        form.reset();
    });
}

// Filter buttons on shop page
function setupFilterBar() {
    const btn = document.getElementById("filter-btn");
    if (!btn) return;

    btn.addEventListener("click", function () {
        const typeSelect = document.getElementById("filter-type");
        const brandSelect = document.getElementById("filter-brand");
        const typeValue = typeSelect ? typeSelect.value : "all";
        const brandValue = brandSelect ? brandSelect.value : "all";
        renderShopProducts(typeValue, brandValue);
    });
}

// Initialize correct page
function initPage() {
    updateCartCount();

    const body = document.body;
    const page = body.getAttribute("data-page") || "";

    if (page === "home") {
        renderFeaturedProducts();
    } else if (page === "shop") {
        renderShopProducts();
        setupFilterBar();
    } else if (page === "cart") {
        renderCartPage();
    } else if (page === "checkout") {
        setupCheckoutForm();
    } else if (page === "login") {
        setupLoginForm();
    } else if (page === "reviews") {
        setupReviewForm();
    } else if (page === "admin") {
        setupAdminForm();
    }
}

// Run when DOM is ready
document.addEventListener("DOMContentLoaded", initPage);
