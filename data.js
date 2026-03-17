// Default product catalog (used if localStorage is empty)
const defaultProducts = [
  {
    id: 1,
    name: "Midnight Oud",
    price: 89,
    category: "men",
    description: "A deep, mysterious blend of oud, amber, and leather. Perfect for evening wear.",
    notes: { top: "Saffron, Bergamot", middle: "Rose, Oud", base: "Amber, Leather, Musk" },
    image: "assets/perfume1.jpg",
    featured: true,
    bestseller: true,
    new: false
  },
  {
    id: 2,
    name: "Velvet Rose",
    price: 79,
    category: "women",
    description: "A romantic bouquet of damask rose, vanilla, and patchouli.",
    notes: { top: "Bergamot, Pear", middle: "Damask Rose, Jasmine", base: "Vanilla, Patchouli" },
    image: "assets/perfume2.jpg",
    featured: true,
    bestseller: false,
    new: true
  },
  {
    id: 3,
    name: "Amber Noir",
    price: 99,
    category: "unisex",
    description: "Warm amber with hints of tobacco and tonka bean.",
    notes: { top: "Cardamom, Pink Pepper", middle: "Tobacco, Labdanum", base: "Amber, Tonka, Vanilla" },
    image: "assets/perfume3.jpg",
    featured: false,
    bestseller: true,
    new: false
  },
  {
    id: 4,
    name: "Santal Smoke",
    price: 95,
    category: "men",
    description: "Creamy sandalwood with smoky birch and vetiver.",
    notes: { top: "Cypress, Violet Leaf", middle: "Sandalwood, Birch", base: "Vetiver, Musk" },
    image: "assets/perfume4.jpg",
    featured: true,
    bestseller: false,
    new: true
  }
];

// Initialize products in localStorage if not present
function initProducts() {
  if (!localStorage.getItem('products')) {
    localStorage.setItem('products', JSON.stringify(defaultProducts));
  }
}

// Get all products
function getProducts() {
  return JSON.parse(localStorage.getItem('products')) || [];
}

// Save products
function saveProducts(products) {
  localStorage.setItem('products', JSON.stringify(products));
}

// Get product by ID
function getProductById(id) {
  const products = getProducts();
  return products.find(p => p.id == id);
}

// Cart functions
function getCart() {
  return JSON.parse(localStorage.getItem('cart')) || [];
}

function saveCart(cart) {
  localStorage.setItem('cart', JSON.stringify(cart));
}

function addToCart(productId, qty = 1) {
  const cart = getCart();
  const existing = cart.find(item => item.id == productId);
  if (existing) {
    existing.qty += qty;
  } else {
    cart.push({ id: productId, qty });
  }
  saveCart(cart);
  alert('Added to cart');
}

function removeFromCart(productId) {
  let cart = getCart();
  cart = cart.filter(item => item.id != productId);
  saveCart(cart);
}

function updateCartItem(productId, qty) {
  const cart = getCart();
  const item = cart.find(i => i.id == productId);
  if (item) {
    item.qty = qty;
    saveCart(cart);
  }
}

// Wishlist functions
function getWishlist() {
  return JSON.parse(localStorage.getItem('wishlist')) || [];
}

function saveWishlist(wishlist) {
  localStorage.setItem('wishlist', JSON.stringify(wishlist));
}

function toggleWishlist(productId) {
  let wishlist = getWishlist();
  if (wishlist.includes(productId)) {
    wishlist = wishlist.filter(id => id != productId);
    alert('Removed from wishlist');
  } else {
    wishlist.push(productId);
    alert('Added to wishlist');
  }
  saveWishlist(wishlist);
}

// Initialise on load
initProducts();