let cart = JSON.parse(localStorage.getItem('cart')) || [];
updateCartCount();

function addToCart(name, price) {
    cart.push({ name, price });
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    alert(`${name} added to cart!`);
}

function updateCartCount() {
    document.getElementById('cart-count').textContent = cart.length;
}

function showCart() {
    const modal = document.getElementById('cart-modal');
    const itemsList = document.getElementById('cart-items');
    const totalEl = document.getElementById('cart-total');
    
    itemsList.innerHTML = '';
    let total = 0;
    
    cart.forEach(item => {
        const li = document.createElement('li');
        li.textContent = `${item.name} - $${item.price.toFixed(2)}`;
        itemsList.appendChild(li);
        total += item.price;
    });
    
    totalEl.textContent = total.toFixed(2);
    modal.style.display = 'block';
}

function closeCart() {
    document.getElementById('cart-modal').style.display = 'none';
}

window.onclick = function(event) {
    const modal = document.getElementById('cart-modal');
    if (event.target == modal) {
        modal.style.display = 'none';
    }
}

// New: Fake Checkout function
function fakeCheckout() {
    if (cart.length === 0) {
        alert('Your cart is empty!');
        return;
    }

    // Generate order summary
    let message = 'Hello! I want to order:%0A%0A'; // %0A = line break
    let total = 0;
    let quantities = {}; // To count duplicates

    cart.forEach(item => {
        if (quantities[item.name]) {
            quantities[item.name].count++;
            quantities[item.name].totalPrice += item.price;
        } else {
            quantities[item.name] = { count: 1, totalPrice: item.price };
        }
        total += item.price;
    });

    for (let name in quantities) {
        const qty = quantities[name].count;
        const price = quantities[name].totalPrice;
        message += `${qty > 1 ? qty + 'x ' : ''}${name} - $${price.toFixed(2)}%0A`;
    }

    message += `%0A%0ATotal: $${total.toFixed(2)}%0A%0AThank you!`;

    // Replace with your Instagram username!
    const instagramUsername = 'orison_tworks'; // <-- CHANGE THIS

    const dmLink = `https://ig.me/m/${instagramUsername}?text=${message}`;

    // Open the DM link
    window.open(dmLink, '_blank');

    // Optional: Clear cart after "checkout"
    // cart = [];
    // localStorage.setItem('cart', JSON.stringify(cart));
    // updateCartCount();
    // closeCart();
    // alert('Order details sent to Instagram DM!');
}