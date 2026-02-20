<script>
// Cart Array
let cart = [];

// Select cart display elements
const cartCount = document.getElementById("cart-count");
const cartItems = document.getElementById("cart-items");
const cartTotal = document.getElementById("cart-total");

// Add to Cart Function
function addToCart(name, price) {
    cart.push({ name, price });
    updateCart();
}

// Remove Item
function removeItem(index) {
    cart.splice(index, 1);
    updateCart();
}

// Update Cart UI
function updateCart() {
    cartItems.innerHTML = "";
    let total = 0;

    cart.forEach((item, index) => {
        total += item.price;

        cartItems.innerHTML += `
            <li>
                ${item.name} - $${item.price.toFixed(2)}
                <button onclick="removeItem(${index})">X</button>
            </li>
        `;
    });

    cartCount.textContent = cart.length;
    cartTotal.textContent = total.toFixed(2);
}
</script>