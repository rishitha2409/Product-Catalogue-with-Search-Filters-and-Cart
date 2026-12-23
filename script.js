
let allProducts = [];
let cart = [];

// LOAD PRODUCTS FROM JSON

fetch("products.json")
.then(response => {
    if (!response.ok) {
        throw new Error("Products file not found");
    }

    return response.json();
})
.then(data => {
    allProducts = data;
    displayProducts(allProducts);
})
.catch(error => {
    document.getElementById("productList").innerHTML =
        "<p>Unable to load products. Check products.json.</p>";

    console.error(error);
});

// DISPLAY PRODUCTS

function displayProducts(products) {

    const productList = document.getElementById("productList");

    productList.innerHTML = "";

    if (products.length === 0) {
        productList.innerHTML = "<p>No products found!</p>";
        return;
    }

    products.forEach(product => {

        productList.innerHTML += `
            <div class="product">

                <img
                    src="${product.image}"
                    alt="${product.name}"
                >

                <h3>${product.name}</h3>

                <p>${product.category}</p>

                <p class="price">₹${product.price}</p>

                <p class="rating">
                    ⭐ ${product.rating}
                </p>

                <button onclick="addToCart(${product.id})">
                    Add to Cart
                </button>

            </div>
        `;
    });
}

// ADD PRODUCT TO CART

function addToCart(productId) {

    const product = allProducts.find(
        item => item.id === productId
    );

    if (product) {
        cart.push(product);
        updateCart();

        alert(product.name + " added to cart!");
    }
}

// UPDATE CART

function updateCart() {

    document.getElementById("cartCount").textContent =
        cart.length;

    const cartItems = document.getElementById("cartItems");

    cartItems.innerHTML = "";

    let total = 0;

    if (cart.length === 0) {
        cartItems.innerHTML = "<p>Your cart is empty!</p>";
    }

    cart.forEach((item, index) => {

        total += item.price;

        cartItems.innerHTML += `
            <div class="cart-item">

                <h3>${item.name}</h3>

                <p>Category: ${item.category}</p>

                <p>Price: ₹${item.price}</p>

                <button onclick="removeItem(${index})">
                    Remove
                </button>

            </div>
        `;
    });

    document.getElementById("cartTotal").textContent =
        "Total: ₹" + total;
}

// OPEN CART

function openCart() {

    document.getElementById("cartPanel").style.display =
        "block";

    updateCart();
}

// CLOSE CART

function closeCart() {

    document.getElementById("cartPanel").style.display =
        "none";
}

// REMOVE PRODUCT

function removeItem(index) {

    cart.splice(index, 1);

    updateCart();
}

// SEARCH AND CATEGORY FILTER

function filterProducts() {

    const search = document.getElementById("searchInput")
        .value.toLowerCase();

    const category = document.getElementById("categoryFilter")
        .value;

    const filteredProducts = allProducts.filter(product => {

        const matchesSearch =
            product.name.toLowerCase().includes(search);

        const matchesCategory =
            category === "All" || product.category === category;

        return matchesSearch && matchesCategory;
    });

    displayProducts(filteredProducts);
}

document.getElementById("searchInput")
    .addEventListener("input", filterProducts);

document.getElementById("categoryFilter")
    .addEventListener("change", filterProducts);
