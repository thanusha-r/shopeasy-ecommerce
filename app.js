// =============================================
//  APP  (ES6 — destructuring, template literals, arrow functions)
// =============================================

let activeCategory = "all";
let maxPrice = 50000;

// On page load — use both DOMContentLoaded and window.onload as fallback
const initApp = () => {
  renderProducts(products);
  renderCart();
  updateCartCount();
};

document.addEventListener("DOMContentLoaded", initApp);
// Fallback in case DOMContentLoaded already fired
if (document.readyState === "complete" || document.readyState === "interactive") {
  setTimeout(initApp, 0);
}

// Set category filter
const setCategory = (category, btn) => {
  activeCategory = category;
  // Update active button style
  document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
  btn.classList.add("active");
  applyFilters();
};

// Update price range
const updatePrice = (value) => {
  maxPrice = Number(value);
  document.getElementById("priceLabel").textContent = Number(value).toLocaleString("en-IN");
  applyFilters();
};

// Apply all filters — ES6 destructuring + chained array methods
const applyFilters = () => {
  const searchVal = document.getElementById("searchInput").value.toLowerCase().trim();

  const filtered = products
    .filter(({ category }) => activeCategory === "all" || category === activeCategory)
    .filter(({ price })    => price <= maxPrice)
    .filter(({ name })     => name.toLowerCase().includes(searchVal));

  renderProducts(filtered);
};

// Render product cards — ES6 template literals + map
const renderProducts = (list) => {
  const grid       = document.getElementById("productGrid");
  const noResults  = document.getElementById("noResults");
  const countEl    = document.getElementById("resultsCount");

  countEl.textContent = `Showing ${list.length} product${list.length !== 1 ? "s" : ""}`;

  if (list.length === 0) {
    grid.innerHTML = "";
    noResults.style.display = "block";
    noResults.classList.remove("hidden");
    return;
  }

  noResults.style.display = "none";
  noResults.classList.add("hidden");

  // ES6 destructuring in map + template literals
  grid.innerHTML = list.map(({ id, emoji, name, category, price, rating, reviews, badge }) => `
    <div class="product-card" data-id="${id}">
      ${badge ? `<span class="badge">${badge}</span>` : ""}
      <div class="product-emoji">${emoji}</div>
      <div class="product-info">
        <span class="product-category">${category}</span>
        <h3 class="product-name">${name}</h3>
        <div class="product-rating">
          <span class="stars">${renderStars(rating)}</span>
          <span class="rating-text">${rating} (${reviews})</span>
        </div>
        <div class="product-footer">
          <span class="product-price">₹${price.toLocaleString("en-IN")}</span>
          <button class="add-btn" onclick="addToCart(${id})">
            <i class="fas fa-plus"></i> Add
          </button>
        </div>
      </div>
    </div>
  `).join("");
};
