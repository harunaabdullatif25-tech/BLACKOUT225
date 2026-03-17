// Include this in every page to have consistent header/footer?
// But we'll handle each page separately. This file contains helpers used across pages.

// Render a product card HTML
function renderProductCard(product) {
  return `
    <div class="product-card">
      <a href="product.html?id=${product.id}">
        <img src="${product.image}" alt="${product.name}">
      </a>
      <div class="product-info">
        <h3><a href="product.html?id=${product.id}" style="color: #fff; text-decoration: none;">${product.name}</a></h3>
        <p class="price">$${product.price}</p>
        <button class="add-to-cart" data-id="${product.id}">Add to Cart</button>
      </div>
    </div>
  `;
}

// Attach event listeners to "Add to Cart" buttons (call after rendering)
function attachAddToCartEvents() {
  document.querySelectorAll('.add-to-cart').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const id = btn.dataset.id;
      addToCart(parseInt(id));
    });
  });
}