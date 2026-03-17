const cart = getCart();
const products = getProducts();

function renderOrderSummary() {
  const summary = document.getElementById('order-summary');
  if (cart.length === 0) {
    summary.innerHTML = '<p>Your cart is empty. <a href="shop.html">Shop now</a>.</p>';
    return;
  }

  let itemsHtml = '';
  let total = 0;
  cart.forEach(item => {
    const product = products.find(p => p.id == item.id);
    if (!product) return;
    const itemTotal = product.price * item.qty;
    total += itemTotal;
    itemsHtml += `<p>${product.name} x ${item.qty} = $${itemTotal}</p>`;
  });

  summary.innerHTML = `
    <h3 class="gold">Order Summary</h3>
    ${itemsHtml}
    <hr style="border-color:#333; margin:1rem 0;">
    <p><strong>Total: $${total.toFixed(2)}</strong></p>
  `;
}

function placeOrder() {
  const name = document.getElementById('name').value.trim();
  const phone = document.getElementById('phone').value.trim();
  const address = document.getElementById('address').value.trim();
  const payment = document.getElementById('payment').value;

  if (!name || !phone || !address) {
    alert('Please fill all fields');
    return;
  }

  // In a real app, you'd send this to a server.
  // For demo, just clear cart and show success.
  localStorage.removeItem('cart');
  alert(`Order placed successfully!\n\nName: ${name}\nPhone: ${phone}\nAddress: ${address}\nPayment: ${payment}\nTotal: $${calculateTotal()}`);
  window.location.href = 'shop.html';
}

function calculateTotal() {
  let total = 0;
  cart.forEach(item => {
    const product = products.find(p => p.id == item.id);
    if (product) total += product.price * item.qty;
  });
  return total.toFixed(2);
}

renderOrderSummary();