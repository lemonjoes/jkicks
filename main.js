/* ========================================
   AJ KICKS - Shared Utilities & Main JS
   ======================================== */

// ========== CONSTANTS ==========
const SHIPPING_COST = 150;

// ========== NAVBAR COMPONENT ==========
function renderNavbar() {
  const loggedInUser = JSON.parse(localStorage.getItem('loggedInUser'));
  const cart = JSON.parse(localStorage.getItem('cart')) || [];
  const cartCount = cart.length;

  const navHTML = `
    <nav>
      <div class="nav-logo">
        <i class="fas fa-shoe-prints"></i> AJ Kicks
      </div>
      <ul class="nav-links">
        <li><a href="home.html">Home</a></li>
        <li><a href="products.html">Products</a></li>
        <li>
          <a href="cart.html">
            Cart
            ${cartCount > 0 ? `<span class="cart-badge">${cartCount}</span>` : ''}
          </a>
        </li>
        <li><a href="contact.html">Contact</a></li>
      </ul>
      <div class="nav-right">
        <span class="user-greeting">Hi, ${loggedInUser?.fullName || 'User'}!</span>
        <button class="logout-btn" onclick="logout()">Logout</button>
      </div>
    </nav>
  `;

  const existingNav = document.querySelector('nav');
  if (existingNav) {
    existingNav.outerHTML = navHTML;
  } else {
    document.body.insertAdjacentHTML('afterbegin', navHTML);
  }
}

// ========== FOOTER COMPONENT ==========
function renderFooter() {
  const footerHTML = `
    <footer>
      <p><strong>AJ Kicks</strong> - Premium Sneakers for Every Stride</p>
      <p>
        <a href="home.html">Home</a> | 
        <a href="products.html">Products</a> | 
        <a href="contact.html">Contact</a>
      </p>
      <div class="social-links">
        <a href="#" title="Facebook"><i class="fab fa-facebook"></i></a>
        <a href="#" title="Instagram"><i class="fab fa-instagram"></i></a>
        <a href="#" title="Email"><i class="fas fa-envelope"></i></a>
      </div>
      <p style="margin-top: 1rem; font-size: 0.9rem;">&copy; 2025 AJ Kicks. All rights reserved.</p>
    </footer>
  `;

  const existingFooter = document.querySelector('footer');
  if (existingFooter) {
    existingFooter.remove();
  }

  document.body.insertAdjacentHTML('beforeend', footerHTML);
}

// ========== AUTH GUARD ==========
function authGuard() {
  const loggedInUser = localStorage.getItem('loggedInUser');
  if (!loggedInUser) {
    window.location.href = 'index.html';
  }
}

// ========== LOGOUT ==========
function logout() {
  if (confirm('Are you sure you want to logout?')) {
    localStorage.removeItem('loggedInUser');
    window.location.href = 'index.html';
  }
}

// ========== CURRENCY FORMATTER ==========
function formatPrice(price) {
  return '₱' + price.toLocaleString('en-PH', { minimumFractionDigits: 0, maximumFractionDigits: 0 });
}

// ========== DOM HELPERS ==========
function $(selector) {
  return document.querySelector(selector);
}

function $$(selector) {
  return document.querySelectorAll(selector);
}

function createElement(tag, className = '', innerHTML = '') {
  const el = document.createElement(tag);
  if (className) el.className = className;
  if (innerHTML) el.innerHTML = innerHTML;
  return el;
}

// ========== CART OPERATIONS ==========
function addToCart(product, size, quantity) {
  const cart = JSON.parse(localStorage.getItem('cart')) || [];
  
  const existingItem = cart.find(item => item.id === product.id && item.size === size);
  
  if (existingItem) {
    existingItem.quantity += quantity;
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      size: size,
      quantity: quantity
    });
  }
  
  localStorage.setItem('cart', JSON.stringify(cart));
  updateCartBadge();
}

function removeFromCart(productId, size) {
  const cart = JSON.parse(localStorage.getItem('cart')) || [];
  const filteredCart = cart.filter(item => !(item.id === productId && item.size === size));
  localStorage.setItem('cart', JSON.stringify(filteredCart));
  updateCartBadge();
}

function updateCartItemQuantity(productId, size, newQuantity) {
  if (newQuantity < 1) return;
  
  const cart = JSON.parse(localStorage.getItem('cart')) || [];
  const item = cart.find(item => item.id === productId && item.size === size);
  
  if (item) {
    item.quantity = newQuantity;
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartBadge();
  }
}

function getCart() {
  return JSON.parse(localStorage.getItem('cart')) || [];
}

function clearCart() {
  localStorage.setItem('cart', JSON.stringify([]));
  updateCartBadge();
}

function updateCartBadge() {
  const cart = getCart();
  const badges = document.querySelectorAll('.cart-badge');
  badges.forEach(badge => {
    if (cart.length > 0) {
      badge.textContent = cart.length;
      badge.classList.remove('hidden');
    } else {
      badge.classList.add('hidden');
    }
  });
}

// ========== VALIDATION HELPERS ==========
function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function isValidPhone(phone) {
  return /^\d{11}$/.test(phone.toString());
}

function showError(inputElement, message) {
  const errorEl = inputElement.parentElement.querySelector('.error-message');
  if (errorEl) {
    errorEl.textContent = message;
    errorEl.style.display = 'block';
  }
  inputElement.style.borderColor = 'var(--error-red)';
}

function clearError(inputElement) {
  const errorEl = inputElement.parentElement.querySelector('.error-message');
  if (errorEl) {
    errorEl.style.display = 'none';
  }
  inputElement.style.borderColor = '';
}

// ========== INITIALIZATION ON PAGE LOAD ==========
document.addEventListener('DOMContentLoaded', () => {
  // Load Google Fonts
  const link = document.createElement('link');
  link.href = 'https://fonts.googleapis.com/css2?family=Poppins:wght@400;600;700&display=swap';
  link.rel = 'stylesheet';
  document.head.appendChild(link);

  // Load Font Awesome
  const fontAwesome = document.createElement('link');
  fontAwesome.href = 'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css';
  fontAwesome.rel = 'stylesheet';
  document.head.appendChild(fontAwesome);
});
