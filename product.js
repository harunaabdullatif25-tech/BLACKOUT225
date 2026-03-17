// Get product ID from URL
const urlParams = new URLSearchParams(window.location.search);
const productId = urlParams.get('id');
const product = getProductById(parseInt(productId));

if (!product) {
  window.location.href = 'shop.html';
} else {
  renderProductDetail(product);
  renderRelated(product);
}

function renderProductDetail(p) {
  const container = document.getElementById('product-detail');
  container.innerHTML = `
    <div class="flex">
      <div style="flex:1; min-width:300px;">
        <img src="${p.image}" alt="${p.name}" style="width:100%; border-radius:8px;">
      </div>
      <div style="flex:1;">
        <h1 class="gold">${p.name}</h1>
        <p class="price" style="font-size:1.5rem;">$${p.price}</p>
        <p style="margin:1rem 0;">${p.description}</p>
        
        <h3 class="gold">Fragrance Notes</h3>
        <ul style="margin:1rem 0;">
          <li><strong>Top:</strong> ${p.notes.top}</li>
          <li><strong>Middle:</strong> ${p.notes.middle}</li>
          <li><strong>Base:</strong> ${p.notes.base}</li>
        </ul>

        <label for="qty">Quantity:</label>
        <input type="number" id="qty" value="1" min="1" style="width:60px; margin-left:10px; padding:8px;">
        
        <div style="margin:2rem 0; display: flex; gap:1rem; align-items: center;">
          <button class="btn-gold" id="add-to-cart-detail">Add to Cart</button>
          <button class="btn-gold" id="buy-now">Buy Now</button>
          <i class="far fa-heart" style="font-size:1.5rem; color:#d4af37; cursor:pointer;" id="wishlist-icon"></i>
        </div>

        <!-- Reviews -->
        <h3>Customer Reviews</h3>
        <div style="background:#111; padding:1rem; border-radius:8px;">
          <p>"Incredible longevity. Smells like royalty." <span class="gold">★★★★★</span></p>
          <p style="margin-top:0.5rem;">"Unique and bold. Compliments every time." <span class="gold">★★★★☆</span></p>
        </div>
      </div>
    </div>
    <h2 class="gold" style="margin-top:3rem;">You May Also Like</h2>
    <div class="product-grid" id="related-grid"></div>
  `;

  document.getElementById('add-to-cart-detail').addEventListener('click', () => {
    const qty = parseInt(document.getElementById('qty').value);
    addToCart(p.id, qty);
  });

  document.getElementById('buy-now').addEventListener('click', () => {
    const qty = parseInt(document.getElementById('qty').value);
    addToCart(p.id, qty);
    window.location.href = 'checkout.html';
  });

  const wishlist = getWishlist();
  const icon = document.getElementById('wishlist-icon');
  if (wishlist.includes(p.id)) {
    icon.classList.remove('far');
    icon.classList.add('fas');
  }
  icon.addEventListener('click', () => {
    toggleWishlist(p.id);
    if (getWishlist().includes(p.id)) {
      icon.classList.remove('far');
      icon.classList.add('fas');
    } else {
      icon.classList.remove('fas');
      icon.classList.add('far');
    }
  });
}

function renderRelated(p) {
  const products = getProducts();
  const related = products.filter(prod => prod.category === p.category && prod.id !== p.id).slice(0, 4);
  const grid = document.getElementById('related-grid');
  grid.innerHTML = related.map(renderProductCard).join('');
  attachAddToCartEvents();
}