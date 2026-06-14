// =============================================
//  CART  (ES6 — localStorage, spread, find, filter, reduce)
// =============================================

// Load cart from localStorage or start empty
let cart = JSON.parse(localStorage.getItem("shopeasy_cart")) || [];

// Save cart to localStorage
const saveCart = () => localStorage.setItem("shopeasy_cart", JSON.stringify(cart));

// Add item to cart
const addToCart = (productId) => {
  const product = products.find(p => p.id === productId);          // ES6 find
  const existing = cart.find(item => item.id === productId);

  if (existing) {
    cart = cart.map(item =>                                         // ES6 map
      item.id === productId
        ? { ...item, qty: item.qty + 1 }                           // ES6 spread
        : item
    );
  } else {
    cart = [...cart, { ...product, qty: 1 }];                      // ES6 spread
  }

  saveCart();
  renderCart();
  updateCartCount();
  showToast(`✅ ${product.name} added to cart!`);
};

// Remove item from cart
const removeFromCart = (productId) => {
  cart = cart.filter(item => item.id !== productId);               // ES6 filter
  saveCart();
  renderCart();
  updateCartCount();
  showToast("🗑️ Item removed from cart.");
};

// Change quantity
const changeQty = (productId, delta) => {
  cart = cart.map(item => {
    if (item.id === productId) {
      const newQty = item.qty + delta;
      return newQty < 1 ? null : { ...item, qty: newQty };        // ES6 spread
    }
    return item;
  }).filter(Boolean);                                               // remove nulls

  saveCart();
  renderCart();
  updateCartCount();
};

// Calculate total using ES6 reduce
const getCartTotal = () =>
  cart.reduce((total, item) => total + item.price * item.qty, 0); // ES6 reduce

// Update cart count badge
const updateCartCount = () => {
  const count = cart.reduce((sum, item) => sum + item.qty, 0);    // ES6 reduce
  document.getElementById("cartCount").textContent = count;
};

// Render cart sidebar
const renderCart = () => {
  const cartItemsEl  = document.getElementById("cartItems");
  const cartFooterEl = document.getElementById("cartFooter");
  const cartTotalEl  = document.getElementById("cartTotal");

  if (cart.length === 0) {
    cartItemsEl.innerHTML  = `<p class="empty-cart">Your cart is empty! 🛒</p>`;
    cartFooterEl.style.display = "none";
    return;
  }

  // ES6 template literals + map
  cartItemsEl.innerHTML = cart.map(({ id, emoji, name, price, qty }) => `
    <div class="cart-item">
      <span class="cart-emoji">${emoji}</span>
      <div class="cart-item-info">
        <p class="cart-item-name">${name}</p>
        <p class="cart-item-price">₹${(price * qty).toLocaleString("en-IN")}</p>
      </div>
      <div class="qty-controls">
        <button onclick="changeQty(${id}, -1)">−</button>
        <span>${qty}</span>
        <button onclick="changeQty(${id}, +1)">+</button>
      </div>
      <button class="remove-btn" onclick="removeFromCart(${id})">
        <i class="fas fa-trash"></i>
      </button>
    </div>
  `).join("");

  cartTotalEl.textContent    = getCartTotal().toLocaleString("en-IN");
  cartFooterEl.style.display = "block";
};

// Toggle cart sidebar
const toggleCart = () => {
  document.getElementById("cartSidebar").classList.toggle("open");
  document.getElementById("cartOverlay").classList.toggle("active");
};

// Checkout
const checkout = () => {
  showToast("🎉 Order placed! Thank you for shopping at ShopEasy.");
  cart = [];
  saveCart();
  renderCart();
  updateCartCount();
  toggleCart();
};

// Clear cart
const clearCart = () => {
  cart = [];
  saveCart();
  renderCart();
  updateCartCount();
};

// Toast notification
const showToast = (message) => {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 2800);
};
