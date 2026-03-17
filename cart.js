const cart = getCart();
const products = getProducts();
const cartContainer = document.getElementById('cart-items');
const subtotalSpan = document.getElementById('subtotal');

function renderCart() {
  if (cart.length === 0) {
    cartContainer.innerHTML = '<p>Your cart is empty.</p>';
    subtotalSpan.textContent = '0';
    return;
  }

  let html = '';
  let subtotal = 0;

  cart.forEach(item => {
    const product = products.find(p => p.id == item.id);
    if (!product) return;
    const itemTotal = product.price * item.qty;
    subtotal += itemTotal;
    html += `
      <div class="flex" style="background:#111; padding:1rem; margin-bottom:1rem; align-items:center;">
        <img src="${product.image}" alt="${product.name}" style="width:80px; height:80px; object-fit:cover; border-radius:4px;">
        <div style="flex:1; margin-left:1rem;">
          <h3>${product.name}</h3>
          <p class="price">$${product.price} each</p>
        </div>
        <div>
          <label>Qty:</label>
          <input type="number" min="1" value="${item.qty}" style="width:60px; margin:0 1rem;" data-id="${item.id}" class="cart-qty">
        </div>
        <div>
          <p>$${itemTotal}</p>
        </div>
        <div>
          <button class="btn-gold" style="padding:5px 10px;" onclick="removeCartItem(${item.id})">Remove</button>
        </div>
      </div>
    `;
  });

  cartContainer.innerHTML = html;
  subtotalSpan.textContent = subtotal.toFixed(2);

  // Attach quantity change events
  document.querySelectorAll('.cart-qty').forEach(input => {
    input.addEventListener('change', function() {
      const id = this.dataset.id;
      const newQty = parseInt(this.value);
      updateCartItem(parseInt(id), newQty);
      renderCart(); // re-render
    });
  });
}

window.removeCartItem = function(id) {
  removeFromCart(id);
  renderCart();
};

renderCart();