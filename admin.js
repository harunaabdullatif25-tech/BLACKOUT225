// Check if admin is logged in (simple check)
if (!localStorage.getItem('adminLoggedIn')) {
  window.location.href = 'login.html';
}

// Navigation
document.getElementById('products-link').addEventListener('click', (e) => {
  e.preventDefault();
  showSection('products');
});
document.getElementById('orders-link').addEventListener('click', (e) => {
  e.preventDefault();
  showSection('orders');
});
document.getElementById('customers-link').addEventListener('click', (e) => {
  e.preventDefault();
  showSection('customers');
});

function showSection(section) {
  document.getElementById('product-management').style.display = section === 'products' ? 'block' : 'none';
  document.getElementById('orders-management').style.display = section === 'orders' ? 'block' : 'none';
  document.getElementById('customers-management').style.display = section === 'customers' ? 'block' : 'none';
}

// Load dashboard stats
function loadStats() {
  const products = getProducts();
  document.getElementById('total-products').textContent = products.length;
  // Orders and customers would come from a real backend
  document.getElementById('total-orders').textContent = '12'; // demo
  document.getElementById('total-customers').textContent = '34'; // demo
}

// Render product table
function renderProductTable() {
  const products = getProducts();
  const tbody = document.getElementById('product-table-body');
  tbody.innerHTML = products.map(p => `
    <tr>
      <td>${p.id}</td>
      <td>${p.name}</td>
      <td>$${p.price}</td>
      <td>${p.category}</td>
      <td>
        <button class="btn-gold" onclick="editProduct(${p.id})">Edit</button>
        <button class="btn-gold" onclick="deleteProduct(${p.id})">Delete</button>
      </td>
    </tr>
  `).join('');
}

// Show modal for add/edit
function showAddProductForm() {
  document.getElementById('modal-title').textContent = 'Add Product';
  document.getElementById('product-form').reset();
  document.getElementById('product-id').value = '';
  document.getElementById('product-modal').style.display = 'flex';
}

window.editProduct = function(id) {
  const product = getProductById(id);
  if (!product) return;
  document.getElementById('modal-title').textContent = 'Edit Product';
  document.getElementById('product-id').value = product.id;
  document.getElementById('product-name').value = product.name;
  document.getElementById('product-price').value = product.price;
  document.getElementById('product-category').value = product.category;
  document.getElementById('product-description').value = product.description;
  document.getElementById('product-image').value = product.image;
  document.getElementById('product-top').value = product.notes.top;
  document.getElementById('product-middle').value = product.notes.middle;
  document.getElementById('product-base').value = product.notes.base;
  document.getElementById('product-modal').style.display = 'flex';
};

window.deleteProduct = function(id) {
  if (!confirm('Delete this product?')) return;
  let products = getProducts();
  products = products.filter(p => p.id != id);
  saveProducts(products);
  renderProductTable();
  loadStats();
};

function hideModal() {
  document.getElementById('product-modal').style.display = 'none';
}

window.saveProduct = function() {
  const id = document.getElementById('product-id').value;
  const name = document.getElementById('product-name').value;
  const price = parseFloat(document.getElementById('product-price').value);
  const category = document.getElementById('product-category').value;
  const description = document.getElementById('product-description').value;
  const image = document.getElementById('product-image').value;
  const top = document.getElementById('product-top').value;
  const middle = document.getElementById('product-middle').value;
  const base = document.getElementById('product-base').value;

  const products = getProducts();
  if (id) {
    // Edit existing
    const index = products.findIndex(p => p.id == id);
    if (index !== -1) {
      products[index] = { 
        ...products[index], 
        name, price, category, description, image,
        notes: { top, middle, base }
      };
    }
  } else {
    // Add new
    const newId = products.length ? Math.max(...products.map(p => p.id)) + 1 : 1;
    products.push({
      id: newId,
      name, price, category, description, image,
      notes: { top, middle, base },
      featured: false,
      bestseller: false,
      new: true
    });
  }
  saveProducts(products);
  hideModal();
  renderProductTable();
  loadStats();
};

// Initialise
loadStats();
renderProductTable();