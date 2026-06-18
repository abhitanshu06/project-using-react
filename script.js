/**
 * ============================================================
 *  FLIPKART CLONE — AI-POWERED UPGRADE
 *  script.js
 *  B.Tech Semester Project
 * ============================================================
 *
 *  FEATURES INCLUDED:
 *  1.  Functional Search Bar (live filtering)
 *  2.  Product Sorting (price / popularity)
 *  3.  Add-to-Cart with cart counter in navbar
 *  4.  Wishlist with localStorage
 *  5.  Dark / Light Mode with localStorage
 *  6.  Recently Viewed Products (localStorage)
 *  7.  Product Quick-View Modal
 *  8.  Dynamic Banner Slider (prev / next)
 *  9.  AI Feature 1 — Smart Product Recommendation System
 * 10.  AI Feature 2 — AI Shopping Assistant Chatbot
 * ============================================================
 */

/* ============================================================
   PRODUCT DATASET
   Central source of truth used by search, cart, wishlist,
   recommendations and the chatbot.
   ============================================================ */
const PRODUCTS = [
  /* ── MOBILES ── */
  { id: 1,  name: "Samsung Galaxy S24",          category: "mobiles",     price: 74999, rating: 4.5, popularity: 95, img: "https://rukminim2.flixcart.com/image/312/312/xif0q/mobile/c/t/n/-original-imah3gzggzafg8f7.jpeg?q=70", brand: "Samsung" },
  { id: 2,  name: "Redmi Note 13 Pro",           category: "mobiles",     price: 24999, rating: 4.3, popularity: 88, img: "https://rukminim2.flixcart.com/image/312/312/xif0q/mobile/q/r/j/-original-imahn4ghgfqhgnmm.jpeg?q=70", brand: "Xiaomi" },
  { id: 3,  name: "iPhone 15",                   category: "mobiles",     price: 79999, rating: 4.7, popularity: 97, img: "https://rukminim2.flixcart.com/image/312/312/xif0q/mobile/t/v/b/-original-imah7yvvnthhrzyp.jpeg?q=70", brand: "Apple" },
  { id: 4,  name: "OnePlus 12",                  category: "mobiles",     price: 64999, rating: 4.4, popularity: 82, img: "https://rukminim2.flixcart.com/image/312/312/xif0q/mobile/2/s/9/-original-imahxhyzxbfemyvj.jpeg?q=70", brand: "OnePlus" },
  { id: 5,  name: "Realme Narzo 70",             category: "mobiles",     price: 13999, rating: 4.1, popularity: 70, img: "https://rukminim2.flixcart.com/image/312/312/xif0q/mobile/r/f/r/-original-imagtdmyhpcjhghy.jpeg?q=70", brand: "Realme" },

  /* ── LAPTOPS ── */
  { id: 6,  name: "HP Pavilion 15",              category: "laptops",     price: 54999, rating: 4.2, popularity: 80, img: "https://rukminim2.flixcart.com/image/312/312/xif0q/computer/5/l/5/-original-imah3zzgmhhhzgdg.jpeg?q=70", brand: "HP" },
  { id: 7,  name: "Dell Inspiron 15",            category: "laptops",     price: 61999, rating: 4.3, popularity: 78, img: "https://rukminim2.flixcart.com/image/312/312/xif0q/computer/e/9/z/-original-imafngmv5dferuhy.jpeg?q=70", brand: "Dell" },
  { id: 8,  name: "MacBook Air M2",              category: "laptops",     price: 114900, rating: 4.8, popularity: 96, img: "https://rukminim2.flixcart.com/image/312/312/xif0q/computer/y/j/m/-original-imaghx4hyqhkjgjj.jpeg?q=70", brand: "Apple" },
  { id: 9,  name: "Lenovo IdeaPad 3",            category: "laptops",     price: 38999, rating: 4.0, popularity: 72, img: "https://rukminim2.flixcart.com/image/312/312/xif0q/computer/3/x/r/-original-imaguypfzhbjzgmz.jpeg?q=70", brand: "Lenovo" },
  { id: 10, name: "Asus VivoBook 16",            category: "laptops",     price: 49999, rating: 4.1, popularity: 75, img: "https://rukminim2.flixcart.com/image/312/312/xif0q/computer/s/d/f/-original-imahfygzshgn2gyz.jpeg?q=70", brand: "Asus" },

  /* ── ELECTRONICS ── */
  { id: 11, name: "boAt Rockerz 450",            category: "electronics", price: 1499,  rating: 4.2, popularity: 91, img: "https://rukminim2.flixcart.com/image/312/312/xif0q/headphone/b/o/p/-original-imah9yyzv93kghfr.jpeg?q=70", brand: "boAt" },
  { id: 12, name: "Sony WH-1000XM5",             category: "electronics", price: 24990, rating: 4.7, popularity: 85, img: "https://rukminim2.flixcart.com/image/312/312/xif0q/headphone/j/t/s/-original-imagx9fhgmavhhz3.jpeg?q=70", brand: "Sony" },
  { id: 13, name: "Zebronics BT Speaker",        category: "electronics", price: 899,   rating: 3.9, popularity: 65, img: "https://rukminim2.flixcart.com/image/312/312/xif0q/speaker/mobile-tablet-speaker/h/u/f/srs-xb23-sony-original-imahhsqubn4hj4jj.jpeg?q=90", brand: "Zebronics" },
  { id: 14, name: "Fastrack Smartwatch",         category: "electronics", price: 2499,  rating: 4.0, popularity: 78, img: "https://rukminim2.flixcart.com/image/312/312/xif0q/smartwatch/5/v/s/-original-imagxrhetgfuebnn.jpeg?q=90", brand: "Fastrack" },
  { id: 15, name: "Fire-Boltt Phoenix",          category: "electronics", price: 1299,  rating: 3.8, popularity: 67, img: "https://rukminim2.flixcart.com/image/312/312/xif0q/smartwatch/o/v/6/-original-imahgrfmhgzzgvjq.jpeg?q=70", brand: "Fire-Boltt" },

  /* ── TV ── */
  { id: 16, name: "Samsung 43\" 4K LED TV",     category: "tvs",         price: 36999, rating: 4.4, popularity: 84, img: "https://rukminim2.flixcart.com/image/312/312/xif0q/television/h/v/8/-original-imah7yfygygfhzev.jpeg?q=70", brand: "Samsung" },
  { id: 17, name: "Mi 32\" HD LED TV",          category: "tvs",         price: 13999, rating: 4.1, popularity: 75, img: "https://rukminim2.flixcart.com/image/312/312/xif0q/television/y/k/r/-original-imagm9bvhkmhhzmr.jpeg?q=70", brand: "Xiaomi" },
  { id: 18, name: "LG 55\" OLED C3",            category: "tvs",         price: 149999, rating: 4.8, popularity: 90, img: "https://rukminim2.flixcart.com/image/312/312/xif0q/television/l/j/c/-original-imah3ghkhrzzgyhh.jpeg?q=70", brand: "LG" },

  /* ── FASHION ── */
  { id: 19, name: "Roadster Men's T-Shirt",      category: "fashion",     price: 499,   rating: 4.0, popularity: 82, img: "https://rukminim2.flixcart.com/image/312/312/xif0q/t-shirt/j/b/6/-original-imah7gydz9cghfby.jpeg?q=70", brand: "Roadster" },
  { id: 20, name: "Nike Running Shoes",           category: "fashion",     price: 3499,  rating: 4.5, popularity: 89, img: "https://rukminim2.flixcart.com/image/312/312/xif0q/shoe/d/b/x/6-biss-2031-blu-wht-40-bruton-blue-original-imahczyufwkmpeyq.jpeg?q=90", brand: "Nike" },
  { id: 21, name: "Levi's Men's Jeans",          category: "fashion",     price: 1799,  rating: 4.3, popularity: 86, img: "https://rukminim2.flixcart.com/image/312/312/xif0q/jean/g/j/j/-original-imah37yzhtyghqfg.jpeg?q=70", brand: "Levi's" },

  /* ── HOME & KITCHEN ── */
  { id: 22, name: "Prestige Electric Kettle",    category: "home",        price: 799,   rating: 4.1, popularity: 73, img: "https://rukminim2.flixcart.com/image/312/312/xif0q/electric-kettle/p/e/j/-original-imaghz4fgkfzgzfy.jpeg?q=70", brand: "Prestige" },
  { id: 23, name: "Pigeon Mini Mixer Grinder",   category: "home",        price: 1299,  rating: 4.0, popularity: 70, img: "https://rukminim2.flixcart.com/image/312/312/xif0q/mixer-grinder/m/k/g/-original-imah4gxhzghfzhcq.jpeg?q=70", brand: "Pigeon" },
  { id: 24, name: "Solimo Wall Clock",            category: "home",        price: 449,   rating: 3.9, popularity: 61, img: "https://rukminim2.flixcart.com/image/210/210/xif0q/wall-clock/m/9/r/-original-imahgvbz9nnce35e.jpeg?q=90", brand: "Solimo" },

  /* ── BEAUTY ── */
  { id: 25, name: "Lakme Face Wash",              category: "beauty",      price: 149,   rating: 4.2, popularity: 79, img: "https://rukminim2.flixcart.com/image/210/210/xif0q/face-wash/c/a/n/-original-imah9m9tywyuqhgy.jpeg?q=90", brand: "Lakme" },
  { id: 26, name: "Maybelline Lipstick",          category: "beauty",      price: 399,   rating: 4.4, popularity: 83, img: "https://rukminim2.flixcart.com/image/210/210/xif0q/lipstick/r/k/s/10-lipstick-set-6-piece-shade-a-miss-rose-original-imahfpu9jfcfqvy8.jpeg?q=90", brand: "Maybelline" },

  /* ── FURNITURE ── */
  { id: 27, name: "Wakefit Memory Foam Mattress", category: "furniture",   price: 8999,  rating: 4.5, popularity: 80, img: "https://rukminim2.flixcart.com/image/120/120/j5ihlzk0/bed-mattress/2/y/c/6-48-75-skbnnldb75x48x06-bonnell-spring-peps-original-imaevnpjqz2mwyrz.jpeg?q=90", brand: "Wakefit" },
  { id: 28, name: "FabHomeDecor Sofa 3-Seater",  category: "furniture",   price: 14999, rating: 4.2, popularity: 68, img: "https://rukminim2.flixcart.com/image/120/120/l4d2ljk0/sofa-sectional/x/j/l/left-facing-180-34-aqua-blue-241-3-polyester-80-steffan-l-sheped-original-imagf9zer8ptqhrh.jpeg?q=90", brand: "FabHomeDecor" },
];

/* ============================================================
   STATE  (in-memory mirrors of localStorage)
   ============================================================ */
let cart       = JSON.parse(localStorage.getItem("fk_cart"))      || [];
let wishlist   = JSON.parse(localStorage.getItem("fk_wishlist"))  || [];
let recentView = JSON.parse(localStorage.getItem("fk_recent"))    || [];
let darkMode   = JSON.parse(localStorage.getItem("fk_darkmode"))  || false;

/* active banner slide index */
let currentSlide = 0;
const TOTAL_SLIDES = 3;

/* chatbot conversation history */
let chatHistory = [];

/* ============================================================
   DOM READY
   ============================================================ */
document.addEventListener("DOMContentLoaded", () => {
  initDarkMode();
  initNavbarExtras();
  injectProductSection();
  injectRecommendedSection();
  injectRecentlyViewedSection();
  initBannerSlider();
  initSearch();
  initSortControls();
  initChatbot();
  updateCartCounter();
  renderRecentlyViewed();

  /* Delegation for product cards (add-to-cart, wishlist, quick view) */
  document.addEventListener("click", handleGlobalClick);
});

/* ============================================================
   1. DARK / LIGHT MODE
   ============================================================ */
function initDarkMode() {
  if (darkMode) document.body.classList.add("dark-mode");

  const btn = document.getElementById("darkModeToggle");
  if (!btn) return;

  btn.textContent = darkMode ? "☀️ Light" : "🌙 Dark";
  btn.addEventListener("click", () => {
    darkMode = !darkMode;
    document.body.classList.toggle("dark-mode", darkMode);
    btn.textContent = darkMode ? "☀️ Light" : "🌙 Dark";
    localStorage.setItem("fk_darkmode", JSON.stringify(darkMode));
  });
}

/* ============================================================
   2. NAVBAR EXTRAS  (cart counter + dark-mode button injection)
   ============================================================ */
function initNavbarExtras() {
  /* Cart counter badge */
  const cartEl = document.querySelector(".cart a");
  if (cartEl) {
    const badge = document.createElement("span");
    badge.id = "cartCount";
    badge.className = "cart-badge";
    badge.textContent = cart.reduce((s, i) => s + i.qty, 0) || "0";
    cartEl.style.position = "relative";
    cartEl.appendChild(badge);
  }

  /* Dark-mode toggle button in navbar */
  const right = document.querySelector(".right");
  if (right) {
    const btn = document.createElement("button");
    btn.id = "darkModeToggle";
    btn.className = "dark-toggle-btn";
    btn.textContent = "🌙 Dark";
    right.insertBefore(btn, right.firstChild);
  }
}

function updateCartCounter() {
  const badge = document.getElementById("cartCount");
  if (badge) {
    const total = cart.reduce((s, i) => s + i.qty, 0);
    badge.textContent = total;
    badge.style.display = total > 0 ? "flex" : "none";
  }
}

/* ============================================================
   3. PRODUCT SECTION — "AI Powered E-Commerce Features"
   ============================================================ */
function injectProductSection() {
  const section = document.createElement("section");
  section.id = "ai-products";
  section.className = "ai-section";
  section.innerHTML = `
    <div class="ai-section-header">
      <h2>🤖 AI Powered E-Commerce Features</h2>
      <p class="ai-subtitle">Smart shopping powered by JavaScript AI algorithms</p>
    </div>

    <!-- Sort & Search controls -->
    <div class="product-controls">
      <div class="sort-group">
        <label for="sortSelect">Sort by:</label>
        <select id="sortSelect">
          <option value="default">Default</option>
          <option value="priceLow">Price: Low to High</option>
          <option value="priceHigh">Price: High to Low</option>
          <option value="popularity">Popularity</option>
          <option value="rating">Rating</option>
        </select>
      </div>
      <div class="filter-group">
        <label for="categoryFilter">Category:</label>
        <select id="categoryFilter">
          <option value="all">All Categories</option>
          <option value="mobiles">Mobiles</option>
          <option value="laptops">Laptops</option>
          <option value="electronics">Electronics</option>
          <option value="tvs">TVs</option>
          <option value="fashion">Fashion</option>
          <option value="home">Home & Kitchen</option>
          <option value="beauty">Beauty</option>
          <option value="furniture">Furniture</option>
        </select>
      </div>
    </div>

    <!-- Product Grid -->
    <div id="productGrid" class="product-grid"></div>
  `;

  /* Insert before footer */
  const footer = document.querySelector("footer");
  if (footer) footer.parentNode.insertBefore(section, footer);

  renderProducts(PRODUCTS);
}

/* ---- render helpers ---- */
function renderProducts(list) {
  const grid = document.getElementById("productGrid");
  if (!grid) return;
  if (list.length === 0) {
    grid.innerHTML = `<div class="no-results">😕 No products found. Try a different search!</div>`;
    return;
  }
  grid.innerHTML = list.map(p => productCard(p)).join("");
}

function productCard(p) {
  const inWish = wishlist.some(w => w.id === p.id);
  const stars  = "⭐".repeat(Math.round(p.rating));
  return `
  <div class="prod-card" data-id="${p.id}" data-cat="${p.category}">
    <div class="wish-btn ${inWish ? "wishlisted" : ""}" data-action="wishlist" data-id="${p.id}"
         title="${inWish ? "Remove from Wishlist" : "Add to Wishlist"}">
      ${inWish ? "❤️" : "🤍"}
    </div>
    <img src="${p.img}" alt="${p.name}" class="prod-img" data-action="quickview" data-id="${p.id}" loading="lazy">
    <div class="prod-info">
      <p class="prod-name">${p.name}</p>
      <p class="prod-brand">${p.brand}</p>
      <p class="prod-price">₹${p.price.toLocaleString("en-IN")}</p>
      <p class="prod-rating">${stars} (${p.rating})</p>
    </div>
    <div class="prod-actions">
      <button class="btn-cart"   data-action="addcart"   data-id="${p.id}">🛒 Add to Cart</button>
      <button class="btn-view"   data-action="quickview" data-id="${p.id}">👁 Quick View</button>
    </div>
  </div>`;
}

/* ============================================================
   4. SEARCH BAR  (live filter)
   ============================================================ */
function initSearch() {
  const input = document.querySelector(".search input");
  if (!input) return;

  let debounceTimer;
  input.addEventListener("input", () => {
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(() => {
      const q = input.value.trim().toLowerCase();
      filterAndRender(q, getCategoryFilter(), getSortValue());
    }, 250);
  });

  /* Search button click */
  const btn = document.querySelector(".search-button");
  if (btn) btn.addEventListener("click", () => {
    const q = input.value.trim().toLowerCase();
    filterAndRender(q, getCategoryFilter(), getSortValue());
    /* Scroll to product section */
    const sec = document.getElementById("ai-products");
    if (sec) sec.scrollIntoView({ behavior: "smooth" });
  });

  /* Enter key */
  input.addEventListener("keydown", e => {
    if (e.key === "Enter") {
      const q = input.value.trim().toLowerCase();
      filterAndRender(q, getCategoryFilter(), getSortValue());
      const sec = document.getElementById("ai-products");
      if (sec) sec.scrollIntoView({ behavior: "smooth" });
    }
  });
}

function filterAndRender(query = "", category = "all", sort = "default") {
  let list = [...PRODUCTS];
  if (query)           list = list.filter(p => p.name.toLowerCase().includes(query) || p.brand.toLowerCase().includes(query) || p.category.includes(query));
  if (category !== "all") list = list.filter(p => p.category === category);
  list = sortList(list, sort);
  renderProducts(list);
}

/* ============================================================
   5. SORT
   ============================================================ */
function initSortControls() {
  const sortSel = document.getElementById("sortSelect");
  const catSel  = document.getElementById("categoryFilter");
  if (!sortSel || !catSel) return;

  const onChange = () => {
    const q = (document.querySelector(".search input")?.value || "").trim().toLowerCase();
    filterAndRender(q, catSel.value, sortSel.value);
  };
  sortSel.addEventListener("change", onChange);
  catSel.addEventListener("change",  onChange);
}

function getSortValue()     { return document.getElementById("sortSelect")?.value    || "default"; }
function getCategoryFilter(){ return document.getElementById("categoryFilter")?.value || "all"; }

function sortList(list, sort) {
  switch (sort) {
    case "priceLow":   return [...list].sort((a, b) => a.price - b.price);
    case "priceHigh":  return [...list].sort((a, b) => b.price - a.price);
    case "popularity": return [...list].sort((a, b) => b.popularity - a.popularity);
    case "rating":     return [...list].sort((a, b) => b.rating - a.rating);
    default:           return list;
  }
}

/* ============================================================
   6. GLOBAL CLICK HANDLER  (cart, wishlist, quickview)
   ============================================================ */
function handleGlobalClick(e) {
  const el = e.target.closest("[data-action]");
  if (!el) return;

  const action = el.dataset.action;
  const id     = parseInt(el.dataset.id, 10);
  const product = PRODUCTS.find(p => p.id === id);
  if (!product) return;

  if (action === "addcart")   addToCart(product);
  if (action === "wishlist")  toggleWishlist(product, el);
  if (action === "quickview") openQuickView(product);
}

/* ============================================================
   7. ADD TO CART
   ============================================================ */
function addToCart(product) {
  const existing = cart.find(c => c.id === product.id);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ ...product, qty: 1 });
  }
  localStorage.setItem("fk_cart", JSON.stringify(cart));
  updateCartCounter();
  showToast(`✅ "${product.name}" added to cart!`);

  /* Track view for recommendations */
  trackView(product);
}

/* ============================================================
   8. WISHLIST
   ============================================================ */
function toggleWishlist(product, btn) {
  const idx = wishlist.findIndex(w => w.id === product.id);
  if (idx === -1) {
    wishlist.push(product);
    if (btn) { btn.textContent = "❤️"; btn.classList.add("wishlisted"); btn.title = "Remove from Wishlist"; }
    showToast(`❤️ "${product.name}" added to Wishlist!`);
  } else {
    wishlist.splice(idx, 1);
    if (btn) { btn.textContent = "🤍"; btn.classList.remove("wishlisted"); btn.title = "Add to Wishlist"; }
    showToast(`💔 "${product.name}" removed from Wishlist.`);
  }
  localStorage.setItem("fk_wishlist", JSON.stringify(wishlist));
}

/* ============================================================
   9. RECENTLY VIEWED
   ============================================================ */
function trackView(product) {
  recentView = recentView.filter(r => r.id !== product.id);
  recentView.unshift(product);
  if (recentView.length > 8) recentView.pop();
  localStorage.setItem("fk_recent", JSON.stringify(recentView));
  renderRecentlyViewed();
  /* Update AI recommendations whenever user views a product */
  renderRecommendations();
}

function injectRecentlyViewedSection() {
  const section = document.createElement("section");
  section.id = "recently-viewed";
  section.className = "ai-section recently-section";
  section.style.display = "none";
  section.innerHTML = `
    <div class="ai-section-header">
      <h2>🕐 Recently Viewed</h2>
    </div>
    <div id="recentGrid" class="product-grid"></div>
  `;
  const aiSec = document.getElementById("ai-products");
  if (aiSec) aiSec.parentNode.insertBefore(section, aiSec);
}

function renderRecentlyViewed() {
  const sec  = document.getElementById("recently-viewed");
  const grid = document.getElementById("recentGrid");
  if (!sec || !grid) return;

  if (recentView.length === 0) { sec.style.display = "none"; return; }

  sec.style.display = "block";
  grid.innerHTML = recentView.map(p => productCard(p)).join("");
}

/* ============================================================
   10. QUICK VIEW MODAL
   ============================================================ */
function openQuickView(product) {
  trackView(product);

  let modal = document.getElementById("quickViewModal");
  if (!modal) {
    modal = document.createElement("div");
    modal.id = "quickViewModal";
    modal.className = "qv-overlay";
    modal.innerHTML = `
      <div class="qv-box">
        <button class="qv-close" id="qvClose">✕</button>
        <div class="qv-content">
          <div class="qv-img-wrap">
            <img id="qvImg" src="" alt="">
          </div>
          <div class="qv-details">
            <h3 id="qvName"></h3>
            <p  id="qvBrand" class="qv-brand"></p>
            <p  id="qvPrice" class="qv-price"></p>
            <p  id="qvRating" class="qv-rating"></p>
            <div class="qv-actions">
              <button id="qvCart"   class="btn-cart">🛒 Add to Cart</button>
              <button id="qvWish"   class="btn-view">❤️ Wishlist</button>
            </div>
          </div>
        </div>
      </div>`;
    document.body.appendChild(modal);
    document.getElementById("qvClose").addEventListener("click", closeQuickView);
    modal.addEventListener("click", e => { if (e.target === modal) closeQuickView(); });
    document.getElementById("qvCart").addEventListener("click", () => addToCart(product));
    document.getElementById("qvWish").addEventListener("click", () => toggleWishlist(product, null));
  }

  document.getElementById("qvImg").src          = product.img;
  document.getElementById("qvImg").alt          = product.name;
  document.getElementById("qvName").textContent  = product.name;
  document.getElementById("qvBrand").textContent = "Brand: " + product.brand;
  document.getElementById("qvPrice").textContent = "₹" + product.price.toLocaleString("en-IN");
  document.getElementById("qvRating").textContent= "⭐ ".repeat(Math.round(product.rating)) + `(${product.rating}/5)`;

  /* Update cart/wish buttons for current product */
  const qvCart = document.getElementById("qvCart");
  const qvWish = document.getElementById("qvWish");
  qvCart.onclick = () => addToCart(product);
  qvWish.onclick = () => toggleWishlist(product, null);

  modal.classList.add("open");
  document.body.style.overflow = "hidden";
}

function closeQuickView() {
  const modal = document.getElementById("quickViewModal");
  if (modal) { modal.classList.remove("open"); document.body.style.overflow = ""; }
}

/* Keyboard escape to close modal */
document.addEventListener("keydown", e => { if (e.key === "Escape") closeQuickView(); });

/* ============================================================
   11. BANNER SLIDER
   ============================================================ */
function initBannerSlider() {
  const banner   = document.querySelector(".banner");
  const photo    = document.querySelector(".photobanner");
  if (!banner || !photo) return;

  /* Pause CSS animation; we drive it manually */
  photo.style.animation = "none";
  photo.style.transition = "transform 0.5s ease";

  /* Inject prev / next buttons */
  const prevBtn = document.createElement("button");
  prevBtn.className = "slider-btn slider-prev";
  prevBtn.innerHTML = "&#8249;";
  prevBtn.setAttribute("aria-label", "Previous slide");

  const nextBtn = document.createElement("button");
  nextBtn.className = "slider-btn slider-next";
  nextBtn.innerHTML = "&#8250;";
  nextBtn.setAttribute("aria-label", "Next slide");

  banner.appendChild(prevBtn);
  banner.appendChild(nextBtn);

  goToSlide(0);

  prevBtn.addEventListener("click", () => {
    currentSlide = (currentSlide - 1 + TOTAL_SLIDES) % TOTAL_SLIDES;
    goToSlide(currentSlide);
  });
  nextBtn.addEventListener("click", () => {
    currentSlide = (currentSlide + 1) % TOTAL_SLIDES;
    goToSlide(currentSlide);
  });

  /* Auto-play every 4 s */
  let autoPlay = setInterval(() => {
    currentSlide = (currentSlide + 1) % TOTAL_SLIDES;
    goToSlide(currentSlide);
  }, 4000);

  /* Pause on hover */
  banner.addEventListener("mouseenter", () => clearInterval(autoPlay));
  banner.addEventListener("mouseleave", () => {
    autoPlay = setInterval(() => {
      currentSlide = (currentSlide + 1) % TOTAL_SLIDES;
      goToSlide(currentSlide);
    }, 4000);
  });

  /* Update dot indicators too */
  updateDots(0);
}

function goToSlide(index) {
  const photo = document.querySelector(".photobanner");
  if (!photo) return;
  photo.style.transform = `translateX(-${(index / TOTAL_SLIDES) * 100}%)`;
  updateDots(index);
}

function updateDots(index) {
  const dots = document.querySelectorAll(".dot");
  dots.forEach((d, i) => {
    d.style.animation = "none";
    d.style.background = i === index ? "#2874F0" : "lightgray";
    d.style.width = i === index ? "30px" : "10px";
  });
}

/* ============================================================
   AI FEATURE 1 — SMART PRODUCT RECOMMENDATION SYSTEM
   Algorithm:
     • Build a preference vector from the user's viewed products
       (category counts + brand affinity).
     • Score every product by weighted category match, brand
       bonus, and penalise already-viewed items.
     • Return top-N distinct recommendations.
   ============================================================ */

function getRecommendations(limit = 6) {
  if (recentView.length === 0) {
    /* Cold start — return top products by popularity */
    return [...PRODUCTS].sort((a, b) => b.popularity - a.popularity).slice(0, limit);
  }

  /* Step 1 — build preference vectors */
  const catWeight  = {};
  const brandWeight = {};

  recentView.forEach((p, i) => {
    const recency = 1 / (i + 1);             // more recent = higher weight
    catWeight[p.category]  = (catWeight[p.category]  || 0) + recency;
    brandWeight[p.brand]   = (brandWeight[p.brand]   || 0) + recency;
  });

  /* Step 2 — score every product */
  const viewedIds = new Set(recentView.map(p => p.id));

  const scored = PRODUCTS
    .filter(p => !viewedIds.has(p.id))   // exclude already viewed
    .map(p => {
      const catScore   = (catWeight[p.category]  || 0) * 3;   // category is most important
      const brandScore = (brandWeight[p.brand]   || 0) * 1.5;
      const popScore   = p.popularity / 100;
      const ratingScore= p.rating / 5;
      return { ...p, score: catScore + brandScore + popScore + ratingScore };
    })
    .sort((a, b) => b.score - a.score);

  return scored.slice(0, limit);
}

function injectRecommendedSection() {
  const section = document.createElement("section");
  section.id = "recommendations";
  section.className = "ai-section rec-section";
  section.innerHTML = `
    <div class="ai-section-header">
      <h2>🧠 Recommended For You <span class="ai-badge">AI Powered</span></h2>
      <p class="ai-subtitle">Based on your browsing history & preferences</p>
    </div>
    <div id="recGrid" class="product-grid"></div>
  `;
  const aiSec = document.getElementById("ai-products");
  if (aiSec) aiSec.parentNode.insertBefore(section, aiSec);
}

function renderRecommendations() {
  const grid = document.getElementById("recGrid");
  if (!grid) return;
  const recs = getRecommendations(6);
  grid.innerHTML = recs.map(p => productCard(p)).join("");
}

/* ============================================================
   AI FEATURE 2 — AI SHOPPING ASSISTANT CHATBOT
   Uses a rule-based NLP approach:
     • Tokenise the query.
     • Match intent keywords.
     • Query the product dataset.
     • Return formatted responses.
   ============================================================ */

function initChatbot() {
  /* Inject chatbot HTML */
  const chatHTML = `
  <div id="chatbot" class="chatbot-wrapper">
    <div class="chatbot-bubble" id="chatBubble" title="AI Shopping Assistant">
      🤖
      <span class="chatbot-notify" id="chatNotify">1</span>
    </div>

    <div class="chatbot-panel" id="chatPanel">
      <div class="chat-header">
        <span>🤖 AI Shopping Assistant</span>
        <button id="chatClose" class="chat-close-btn">✕</button>
      </div>
      <div class="chat-messages" id="chatMessages">
        <div class="chat-msg bot">
          Hi! 👋 I'm your AI Shopping Assistant. Ask me anything! Try:<br>
          • "Show me laptops"<br>
          • "Best phone under ₹15000"<br>
          • "Recommend a budget smartphone"<br>
          • "Show electronics deals"
        </div>
      </div>
      <div class="chat-input-row">
        <input type="text" id="chatInput" placeholder="Ask me anything..." autocomplete="off">
        <button id="chatSend">➤</button>
      </div>
      <div class="chat-quick-btns">
        <button class="quick-q" data-q="Show me laptops">💻 Laptops</button>
        <button class="quick-q" data-q="Budget smartphones under 15000">📱 Budget Phone</button>
        <button class="quick-q" data-q="Show electronics deals">🎧 Electronics</button>
        <button class="quick-q" data-q="Top rated products">⭐ Top Rated</button>
        <button class="quick-q" data-q="Best product under 1000">💰 Under ₹1000</button>
      </div>
    </div>
  </div>`;

  document.body.insertAdjacentHTML("beforeend", chatHTML);

  /* Event listeners */
  document.getElementById("chatBubble").addEventListener("click", toggleChat);
  document.getElementById("chatClose").addEventListener("click", toggleChat);

  const sendBtn  = document.getElementById("chatSend");
  const inputEl  = document.getElementById("chatInput");
  sendBtn.addEventListener("click",  () => handleChatInput());
  inputEl.addEventListener("keydown", e => { if (e.key === "Enter") handleChatInput(); });

  document.querySelectorAll(".quick-q").forEach(btn => {
    btn.addEventListener("click", () => {
      inputEl.value = btn.dataset.q;
      handleChatInput();
    });
  });

  /* Hide notify badge after first open */
  const notify = document.getElementById("chatNotify");
  if (notify) setTimeout(() => notify.style.display = "none", 6000);
}

function toggleChat() {
  const panel  = document.getElementById("chatPanel");
  const notify = document.getElementById("chatNotify");
  panel.classList.toggle("open");
  if (notify) notify.style.display = "none";
}

function handleChatInput() {
  const input = document.getElementById("chatInput");
  const query = input.value.trim();
  if (!query) return;

  addChatMsg(query, "user");
  input.value = "";

  /* Simulate "typing" delay */
  const typingEl = addChatMsg("⏳ Thinking...", "bot typing");
  setTimeout(() => {
    typingEl.remove();
    const reply = getChatbotReply(query);
    addChatMsg(reply.text, "bot", reply.products || []);
    scrollChatToBottom();
  }, 600);
}

function addChatMsg(text, role, products = []) {
  const messages = document.getElementById("chatMessages");
  const div      = document.createElement("div");
  div.className  = `chat-msg ${role}`;
  div.innerHTML  = text;

  if (products.length > 0) {
    const cards = document.createElement("div");
    cards.className = "chat-prod-list";
    products.slice(0, 3).forEach(p => {
      const card = document.createElement("div");
      card.className = "chat-prod-card";
      card.innerHTML = `
        <img src="${p.img}" alt="${p.name}">
        <div>
          <p class="cp-name">${p.name}</p>
          <p class="cp-price">₹${p.price.toLocaleString("en-IN")}</p>
          <button class="btn-cart btn-sm" data-action="addcart" data-id="${p.id}">Add to Cart</button>
        </div>`;
      cards.appendChild(card);
    });
    div.appendChild(cards);
  }

  messages.appendChild(div);
  scrollChatToBottom();
  return div;
}

function scrollChatToBottom() {
  const messages = document.getElementById("chatMessages");
  if (messages) messages.scrollTop = messages.scrollHeight;
}

/* ---------- CHATBOT AI ENGINE ---------- */
function getChatbotReply(query) {
  const q = query.toLowerCase();

  /* --- Intent: Greeting --- */
  if (/^(hi|hello|hey|namaste|yo)\b/.test(q)) {
    return { text: "Hello! 👋 How can I help you shop today? Ask me about products, deals, or budgets!" };
  }

  /* --- Intent: Gratitude --- */
  if (/thank|thanks|dhanyawad/.test(q)) {
    return { text: "You're welcome! 😊 Happy Shopping!" };
  }

  /* --- Intent: Best under price --- */
  const priceMatch = q.match(/under\s*₹?\s*(\d[\d,]*)/);
  if (priceMatch) {
    const limit = parseInt(priceMatch[1].replace(/,/g, ""), 10);
    const found = PRODUCTS
      .filter(p => p.price <= limit)
      .sort((a, b) => b.rating - a.rating)
      .slice(0, 5);
    if (found.length === 0) return { text: `😔 Sorry, I couldn't find products under ₹${limit.toLocaleString("en-IN")}. Try a higher budget!` };
    return {
      text: `✅ Here are top-rated products under ₹${limit.toLocaleString("en-IN")}:`,
      products: found,
    };
  }

  /* --- Intent: Category queries --- */
  const categoryMap = {
    laptop:      "laptops",
    computer:    "laptops",
    macbook:     "laptops",
    phone:       "mobiles",
    mobile:      "mobiles",
    smartphone:  "mobiles",
    iphone:      "mobiles",
    redmi:       "mobiles",
    samsung:     "mobiles",
    headphone:   "electronics",
    earphone:    "electronics",
    speaker:     "electronics",
    smartwatch:  "electronics",
    watch:       "electronics",
    earbuds:     "electronics",
    tv:          "tvs",
    television:  "tvs",
    shirt:       "fashion",
    shoes:       "fashion",
    jeans:       "fashion",
    clothing:    "fashion",
    fashion:     "fashion",
    kettle:      "home",
    kitchen:     "home",
    home:        "home",
    mattress:    "furniture",
    sofa:        "furniture",
    furniture:   "furniture",
    face:        "beauty",
    lipstick:    "beauty",
    beauty:      "beauty",
    skincare:    "beauty",
  };

  for (const [keyword, cat] of Object.entries(categoryMap)) {
    if (q.includes(keyword)) {
      const found = PRODUCTS
        .filter(p => p.category === cat)
        .sort((a, b) => b.popularity - a.popularity);
      return {
        text: `🛍 Here are the best ${cat} I found:`,
        products: found,
      };
    }
  }

  /* --- Intent: Budget / cheap --- */
  if (/budget|cheap|affordable|low price|lowest/.test(q)) {
    const found = [...PRODUCTS].sort((a, b) => a.price - b.price).slice(0, 5);
    return { text: "💰 Here are our most affordable products:", products: found };
  }

  /* --- Intent: Top rated / best --- */
  if (/top|best|recommend|popular|trending/.test(q)) {
    const found = [...PRODUCTS].sort((a, b) => b.popularity - a.popularity).slice(0, 5);
    return { text: "⭐ Here are our top-rated & most popular products:", products: found };
  }

  /* --- Intent: Deals / sale / offer --- */
  if (/deal|sale|offer|discount|off/.test(q)) {
    const found = [...PRODUCTS].sort((a, b) => b.popularity - a.popularity).slice(0, 5);
    return { text: "🔥 Hot deals right now:", products: found };
  }

  /* --- Intent: Cart / wishlist status --- */
  if (/cart|my cart|basket/.test(q)) {
    const count = cart.reduce((s, i) => s + i.qty, 0);
    const total = cart.reduce((s, i) => s + i.price * i.qty, 0);
    return count === 0
      ? { text: "🛒 Your cart is empty. Start adding products!" }
      : { text: `🛒 You have <b>${count}</b> item(s) in your cart. Total: <b>₹${total.toLocaleString("en-IN")}</b>` };
  }

  if (/wishlist|saved|favourite|favorite/.test(q)) {
    return wishlist.length === 0
      ? { text: "💔 Your wishlist is empty. Click the ❤️ icon on any product!" }
      : { text: `❤️ You have <b>${wishlist.length}</b> item(s) in your wishlist.`, products: wishlist.slice(0, 3) };
  }

  /* --- AI Search fallback: find matching product by name --- */
  const words  = q.split(/\s+/).filter(w => w.length > 2);
  const scored = PRODUCTS.map(p => {
    const hay  = (p.name + " " + p.brand + " " + p.category).toLowerCase();
    const hits = words.filter(w => hay.includes(w)).length;
    return { ...p, hits };
  }).filter(p => p.hits > 0).sort((a, b) => b.hits - a.hits);

  if (scored.length > 0) {
    return { text: `🔍 Here's what I found for "<b>${query}</b>":`, products: scored.slice(0, 5) };
  }

  /* --- Fallback --- */
  return {
    text: `🤔 I couldn't find "<b>${query}</b>". Try:<br>
      • "Show me laptops"<br>
      • "Budget smartphone"<br>
      • "Best product under ₹1000"<br>
      • "Show electronics deals"`,
  };
}

/* ============================================================
   TOAST NOTIFICATION
   ============================================================ */
function showToast(msg) {
  let container = document.getElementById("toastContainer");
  if (!container) {
    container = document.createElement("div");
    container.id = "toastContainer";
    container.className = "toast-container";
    document.body.appendChild(container);
  }
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.textContent = msg;
  container.appendChild(toast);
  requestAnimationFrame(() => toast.classList.add("show"));
  setTimeout(() => {
    toast.classList.remove("show");
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}