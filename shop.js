const products = getProducts();
const grid = document.getElementById('shop-grid');
const searchInput = document.getElementById('search');
const categorySelect = document.getElementById('category');
const priceSelect = document.getElementById('price');

function filterProducts() {
  const searchTerm = searchInput.value.toLowerCase();
  const category = categorySelect.value;
  const priceRange = priceSelect.value;

  const filtered = products.filter(p => {
    // Search
    if (searchTerm && !p.name.toLowerCase().includes(searchTerm)) return false;
    // Category
    if (category !== 'all' && p.category !== category) return false;
    // Price range
    if (priceRange !== 'all') {
      const [min, max] = priceRange.split('-').map(Number);
      if (max) {
        if (p.price < min || p.price > max) return false;
      } else {
        // 100+
        if (p.price < 100) return false;
      }
    }
    return true;
  });

  renderProducts(filtered);
}

function renderProducts(productsArray) {
  grid.innerHTML = productsArray.map(renderProductCard).join('');
  attachAddToCartEvents();
}

// Event listeners
searchInput.addEventListener('input', filterProducts);
categorySelect.addEventListener('change', filterProducts);
priceSelect.addEventListener('change', filterProducts);

// Initial render
renderProducts(products);