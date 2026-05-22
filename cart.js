/* ========================================
   AJ KICKS - Cart Management Module
   ======================================== */

// ========== CART STATE MANAGEMENT ==========
function getCartItems() {
  return JSON.parse(localStorage.getItem('cart')) || [];
}

function saveCartItems(items) {
  localStorage.setItem('cart', JSON.stringify(items));
  updateCartBadge();
}

// ========== CALCULATE CART TOTALS ==========
function calculateSubtotal(items = null) {
  items = items || getCartItems();
  return items.reduce((total, item) => total + (item.price * item.quantity), 0);
}

function calculateShipping(items = null) {
  items = items || getCartItems();
  return items.length > 0 ? SHIPPING_COST : 0;
}

function calculateTotal(items = null) {
  items = items || getCartItems();
  return calculateSubtotal(items) + calculateShipping(items);
}

// ========== CART ITEM OPERATIONS ==========
function addItemToCart(product, size, quantity) {
  if (!size) {
    return { success: false, error: 'Please select a size' };
  }

  if (quantity < 1) {
    return { success: false, error: 'Quantity must be at least 1' };
  }

  const items = getCartItems();
  const existingItem = items.find(item => item.id === product.id && item.size === size);

  if (existingItem) {
    existingItem.quantity += quantity;
  } else {
    items.push({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      size: size,
      quantity: quantity
    });
  }

  saveCartItems(items);
  return { success: true, message: 'Item added to cart!' };
}

function removeItemFromCart(productId, size) {
  const items = getCartItems();
  const filteredItems = items.filter(item => !(item.id === productId && item.size === size));
  saveCartItems(filteredItems);
  return true;
}

function updateItemQuantity(productId, size, newQuantity) {
  if (newQuantity < 1) {
    return removeItemFromCart(productId, size);
  }

  const items = getCartItems();
  const item = items.find(item => item.id === productId && item.size === size);

  if (item) {
    item.quantity = newQuantity;
    saveCartItems(items);
    return true;
  }

  return false;
}

function clearAllCartItems() {
  localStorage.setItem('cart', JSON.stringify([]));
  updateCartBadge();
}

// ========== CHECKOUT ==========
function placeOrder(customerDetails) {
  const items = getCartItems();

  if (items.length === 0) {
    return { success: false, error: 'Cart is empty' };
  }

  const errors = {};

  // Validate customer details
  if (!customerDetails.fullName || customerDetails.fullName.trim() === '') {
    errors.fullName = 'Full name is required';
  }

  if (!customerDetails.address || customerDetails.address.trim() === '') {
    errors.address = 'Address is required';
  }

  if (!customerDetails.phone || customerDetails.phone.trim() === '') {
    errors.phone = 'Phone number is required';
  } else if (!isValidPhone(customerDetails.phone)) {
    errors.phone = 'Phone number must be exactly 11 digits';
  }

  if (!customerDetails.paymentMethod) {
    errors.paymentMethod = 'Please select a payment method';
  }

  if (Object.keys(errors).length > 0) {
    return { success: false, errors };
  }

  // Generate order ID
  const orderId = 'AJK-' + Math.floor(Math.random() * 900000 + 100000);

  // Create order object
  const order = {
    orderId,
    customerName: customerDetails.fullName,
    address: customerDetails.address,
    phone: customerDetails.phone,
    paymentMethod: customerDetails.paymentMethod,
    items: items,
    subtotal: calculateSubtotal(items),
    shipping: SHIPPING_COST,
    total: calculateTotal(items),
    date: new Date().toLocaleString('en-PH'),
    status: 'Pending'
  };

  // Save order to localStorage
  localStorage.setItem('lastOrder', JSON.stringify(order));

  // Clear cart
  clearAllCartItems();

  return { success: true, order };
}

// ========== RENDER CART SUMMARY ==========
function renderCartSummary(containerId = 'cart-summary') {
  const items = getCartItems();
  const subtotal = calculateSubtotal(items);
  const shipping = calculateShipping(items);
  const total = calculateTotal(items);

  const summaryHTML = `
    <div class="order-summary">
      <h3>Order Summary</h3>
      ${items.map(item => `
        <div class="summary-item">
          <div>
            <div>${item.name}</div>
            <div style="color: var(--muted-text); font-size: 0.9rem;">Size ${item.size} × ${item.quantity}</div>
          </div>
          <div>${formatPrice(item.price * item.quantity)}</div>
        </div>
      `).join('')}
      <div class="summary-item">
        <span>Subtotal</span>
        <span>${formatPrice(subtotal)}</span>
      </div>
      <div class="summary-item">
        <span>Shipping</span>
        <span>${formatPrice(shipping)}</span>
      </div>
      <div class="summary-total">
        <span>Total</span>
        <span>${formatPrice(total)}</span>
      </div>
    </div>
  `;

  const container = document.getElementById(containerId);
  if (container) {
    container.innerHTML = summaryHTML;
  }
}

// ========== RENDER CART ITEMS ==========
function renderCartItems(containerId = 'cart-items') {
  const items = getCartItems();

  if (items.length === 0) {
    const container = document.getElementById(containerId);
    if (container) {
      container.innerHTML = `
        <div style="text-align: center; padding: 3rem;">
          <i class="fas fa-shopping-cart" style="font-size: 3rem; color: var(--muted-text); margin-bottom: 1rem;"></i>
          <h3>Your cart is empty</h3>
          <p>Start shopping to add items to your cart!</p>
          <a href="products.html" class="btn" style="margin-top: 1rem; display: inline-block;">Continue Shopping</a>
        </div>
      `;
    }
    return;
  }

  const itemsHTML = items.map(item => `
    <div class="cart-item">
      <img src="${item.image}" alt="${item.name}" class="cart-item-image">
      <div class="cart-item-details">
        <div class="cart-item-name">${item.name}</div>
        <div class="cart-item-size">Size ${item.size}</div>
        <div class="cart-item-price">${formatPrice(item.price)}</div>
      </div>
      <div style="text-align: right;">
        <div style="margin-bottom: 1rem;">
          <button onclick="updateCartItemQuantity(${item.id}, ${item.size}, ${item.quantity - 1}); location.reload();" style="width: 30px; height: 30px; padding: 0;">−</button>
          <span style="margin: 0 0.5rem; font-weight: 600;">${item.quantity}</span>
          <button onclick="updateCartItemQuantity(${item.id}, ${item.size}, ${item.quantity + 1}); location.reload();" style="width: 30px; height: 30px; padding: 0;">+</button>
        </div>
        <button onclick="removeItemFromCart(${item.id}, ${item.size}); location.reload();" class="remove-btn" title="Remove">
          <i class="fas fa-trash"></i>
        </button>
      </div>
    </div>
  `).join('');

  const container = document.getElementById(containerId);
  if (container) {
    container.innerHTML = itemsHTML;
  }
}
