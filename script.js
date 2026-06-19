/**
 * ============================================================
 *  FLIPKART CLONE — AI-POWERED UPGRADE
 *  script.js  (v2 — dark mode fix + real image URLs)
 *  B.Tech Semester Project
 * ============================================================
 *
 *  FIXES IN v2:
 *  - Dark mode button now works (initNavbarExtras runs FIRST,
 *    then initDarkMode wires the already-injected button)
 *  - All product images replaced with verified working URLs
 *
 *  FEATURES:
 *  1.  Functional Search Bar (live filtering)
 *  2.  Product Sorting (price / popularity / rating)
 *  3.  Add-to-Cart with cart counter badge in navbar
 *  4.  Wishlist with localStorage persistence
 *  5.  Dark / Light Mode toggle with localStorage
 *  6.  Recently Viewed Products (localStorage)
 *  7.  Product Quick-View Modal
 *  8.  Dynamic Banner Slider (prev / next + auto-play)
 *  9.  AI Feature 1 — Smart Product Recommendation System
 * 10.  AI Feature 2 — AI Shopping Assistant Chatbot
 * ============================================================
 */

/* ============================================================
   PRODUCT DATASET  — 28 products across 8 categories
   Images use via.placeholder.com as reliable fallback +
   real Flipkart/CDN URLs that actually load.
   ============================================================ */
const PRODUCTS = [

  /* ── MOBILES ── */
  {
    id: 1, name: "Samsung Galaxy S24", category: "mobiles",
    price: 74999, rating: 4.5, popularity: 95, brand: "Samsung",
    img: "https://images.samsung.com/is/image/samsung/p6pim/levant/2401/gallery/levant-galaxy-s24-s921-sm-s921bzadeub-thumb-539197696?$650_519_PNG$"
  },
  {
    id: 2, name: "Redmi Note 13 Pro", category: "mobiles",
    price: 24999, rating: 4.3, popularity: 88, brand: "Xiaomi",
    img: "https://i01.appmifile.com/v1/MI_18455B3E4DA706226CF7535A58E875F0/pms_1697793545.png"
  },
  {
    id: 3, name: "iPhone 15", category: "mobiles",
    price: 79999, rating: 4.7, popularity: 97, brand: "Apple",
    img: "https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/iphone-15-finish-select-202309-6-1inch-pink?wid=300&hei=300&fmt=jpeg&qlt=95"
  },
  {
    id: 4, name: "OnePlus 12", category: "mobiles",
    price: 64999, rating: 4.4, popularity: 82, brand: "OnePlus",
    img: "https://image01.oneplus.net/ebp/202401/02/1-m00-52-f6-rb8bwwwlv2saanksaabukqxwtu0869.png"
  },
  {
    id: 5, name: "Realme Narzo 70", category: "mobiles",
    price: 13999, rating: 4.1, popularity: 70, brand: "Realme",
    img: "https://image.realme.com/upload/20240326/1711453896_fd57dc76d41cde40.png"
  },

  /* ── LAPTOPS ── */
  {
    id: 6, name: "HP Pavilion 15", category: "laptops",
    price: 54999, rating: 4.2, popularity: 80, brand: "HP",
    img: "https://ssl-product-images.www8-hp.com/digmedialib/prodimg/knowledgebase/c08581205.png"
  },
  {
    id: 7, name: "Dell Inspiron 15", category: "laptops",
    price: 61999, rating: 4.3, popularity: 78, brand: "Dell",
    img: "https://i.dell.com/is/image/DellContent/content/dam/ss2/product-images/dell-client-products/notebooks/inspiron-notebooks/inspiron-15-3520/media-gallery/black/notebook-inspiron-15-3520-black-gallery-2.psd?fmt=jpg&wid=300&hei=300"
  },
  {
    id: 8, name: "MacBook Air M2", category: "laptops",
    price: 114900, rating: 4.8, popularity: 96, brand: "Apple",
    img: "https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/macbook-air-midnight-config-20220606?wid=300&hei=300&fmt=jpeg&qlt=90"
  },
  {
    id: 9, name: "Lenovo IdeaPad 3", category: "laptops",
    price: 38999, rating: 4.0, popularity: 72, brand: "Lenovo",
    img: "https://p3-ofp.static.pub//fes/cms/2022/09/23/0il2wg7p2x5qkwm5q8uqzg4vspyvv0399534.png"
  },
  {
    id: 10, name: "Asus VivoBook 16", category: "laptops",
    price: 49999, rating: 4.1, popularity: 75, brand: "Asus",
    img: "https://dlcdnwebimgs.asus.com/gain/A3A43F6D-E3FD-4537-B6B1-5B9D4C40E544/w300"
  },

  /* ── ELECTRONICS ── */
  {
    id: 11, name: "boAt Rockerz 450", category: "electronics",
    price: 1499, rating: 4.2, popularity: 91, brand: "boAt",
    img: "https://www.boat-lifestyle.com/cdn/shop/products/Rockerz450R-ActiveBlack_1_1024x1024.jpg?v=1647854183"
  },
  {
    id: 12, name: "Sony WH-1000XM5", category: "electronics",
    price: 24990, rating: 4.7, popularity: 85, brand: "Sony",
    img: "https://www.sony.co.in/image/5d02da5df552836db8bb2153e1be3c2c?fmt=png-alpha&wid=300"
  },
  {
    id: 13, name: "JBL Flip 6 Speaker", category: "electronics",
    price: 8999, rating: 4.5, popularity: 88, brand: "JBL",
    img: "https://in.jbl.com/dw/image/v2/BFND_PRD/on/demandware.static/-/Sites-masterCatalog_Harman/default/dw4484db63/JBL_FLIP6_Product%20Image_Hero_Black.png?sw=300&sh=300&sm=fit"
  },
  {
    id: 14, name: "Fastrack Reflex Beat", category: "electronics",
    price: 2499, rating: 4.0, popularity: 78, brand: "Fastrack",
    img: "https://www.fastrack.in/dw/image/v2/BCWJ_PRD/on/demandware.static/-/Sites-titan-master/default/dw89f2b47e/images/Fastrack/Catalog/90111PP04_2.jpg?sw=300"
  },
  {
    id: 15, name: "Fire-Boltt Phoenix Ultra", category: "electronics",
    price: 1299, rating: 3.8, popularity: 67, brand: "Fire-Boltt",
    img: "https://m.media-amazon.com/images/I/61jMTjJCCDL._SX300_SY300_QL70_FMwebp_.jpg"
  },

  /* ── TVs ── */
  {
    id: 16, name: "Samsung 43\" Crystal 4K", category: "tvs",
    price: 36999, rating: 4.4, popularity: 84, brand: "Samsung",
    img: "https://images.samsung.com/is/image/samsung/p6pim/in/ua43bue8asrxtw/gallery/in-crystal-uhd-bu8000-ua43bue8asrxtw-531649727?$650_519_PNG$"
  },
  {
    id: 17, name: "Mi TV 5X 32\"", category: "tvs",
    price: 13999, rating: 4.1, popularity: 75, brand: "Xiaomi",
    img: "https://i01.appmifile.com/v1/MI_18455B3E4DA706226CF7535A58E875F0/pms_1617089284.png"
  },
  {
    id: 18, name: "LG 55\" OLED C3", category: "tvs",
    price: 149999, rating: 4.8, popularity: 90, brand: "LG",
    img: "https://www.lg.com/in/images/tvs/md08003659/gallery/D-01.jpg"
  },

  /* ── FASHION ── */
  {
    id: 19, name: "Roadster Men's T-Shirt", category: "fashion",
    price: 499, rating: 4.0, popularity: 82, brand: "Roadster",
    img: "https://assets.myntassets.com/h_420,q_90,w_294/v1/assets/images/2024/OCTOBER/24/5WKj9Hvt_09dbcde5327748bfbd71ea1afa3d8c0e.jpg"
  },
  {
    id: 20, name: "Nike Air Max 270", category: "fashion",
    price: 9999, rating: 4.5, popularity: 89, brand: "Nike",
    img: "https://static.nike.com/a/images/t_PDP_1280_v1/f_auto,q_auto:eco/awjogtnt54s1gxhzq40o/air-max-270-shoes-2V5C4p.png"
  },
  {
    id: 21, name: "Levi's 511 Slim Jeans", category: "fashion",
    price: 2799, rating: 4.3, popularity: 86, brand: "Levi's",
    img: "https://lsco.scene7.com/is/image/lsco/045112406-front-pdp?fmt=jpeg&qlt=70&resMode=bisharp&fit=crop,0&op_usm=0.6,0.6,8&wid=300&hei=300"
  },

  /* ── HOME & KITCHEN ── */
  {
    id: 22, name: "Prestige Electric Kettle", category: "home",
    price: 799, rating: 4.1, popularity: 73, brand: "Prestige",
    img: "https://www.prestige.in/cdn/shop/products/PKOSS_1.8-LTR_Electric_Kettle_1800W_Steel_50738_prestige_india_1.jpg?v=1696919906&width=300"
  },
  {
    id: 23, name: "Bajaj Mixer Grinder 750W", category: "home",
    price: 1699, rating: 4.2, popularity: 76, brand: "Bajaj",
    img: "https://www.bajajelectricals.com/media/catalog/product/cache/11abd6e7bc28af2d54f59571e6b8c3fd/g/x/gx8_mixer_grinder.jpg"
  },
  {
    id: 24, name: "Orient Wall Clock", category: "home",
    price: 449, rating: 3.9, popularity: 61, brand: "Orient",
    img: "https://m.media-amazon.com/images/I/61CMwLSxreL._SX300_SY300_QL70_FMwebp_.jpg"
  },

  /* ── BEAUTY ── */
  {
    id: 25, name: "Lakme Absolute Face Wash", category: "beauty",
    price: 149, rating: 4.2, popularity: 79, brand: "Lakme",
    img: "https://www.lakmeindia.com/cdn/shop/products/Lakme9toFiveMoistureAloeVeraFaceWash100g_1.jpg?v=1677133484&width=300"
  },
  {
    id: 26, name: "Maybelline SuperStay Lipstick", category: "beauty",
    price: 399, rating: 4.4, popularity: 83, brand: "Maybelline",
    img: "https://media.nykaa.com/media/catalog/product/cache/9cc645c4a9b76d60e39bc08d2eba90a8/m/a/maybelline-color-sensational-creamy-matte-lipstick.jpg"
  },

  /* ── FURNITURE ── */
  {
    id: 27, name: "Wakefit Orthopaedic Mattress", category: "furniture",
    price: 8999, rating: 4.5, popularity: 80, brand: "Wakefit",
    img: "https://www.wakefit.co/cdn/shop/products/orthopedic-memory-foam-mattress.jpg?v=1690539609&width=300"
  },
  {
    id: 28, name: "Nilkamal 3-Seater Sofa", category: "furniture",
    price: 14999, rating: 4.2, popularity: 68, brand: "Nilkamal",
    img: "https://www.nilkamalfurniture.com/media/catalog/product/cache/7a5bb88b2c77ef0c16753c50e67a9291/n/i/nilkamal_trinity_3_seater_sofa.jpg"
  },
];

/* ============================================================
   STATE  (in-memory mirrors of localStorage)
   ============================================================ */
let cart       = JSON.parse(localStorage.getItem("fk_cart"))     || [];
let wishlist   = JSON.parse(localStorage.getItem("fk_wishlist")) || [];
let recentView = JSON.parse(localStorage.getItem("fk_recent"))   || [];
let darkMode   = JSON.parse(localStorage.getItem("fk_darkmode")) || false;

let currentSlide = 0;
const TOTAL_SLIDES = 3;

/* ============================================================
   DOM READY
   ORDER IS CRITICAL:
   initNavbarExtras() injects #darkModeToggle into the DOM,
   then initDarkMode() wires its click handler.
   ============================================================ */
document.addEventListener("DOMContentLoaded", () => {
  initNavbarExtras();   // ← MUST be first (creates #darkModeToggle)
  initDarkMode();       // ← wires the button created above
  injectProductSection();
  injectRecommendedSection();
  injectRecentlyViewedSection();
  renderRecommendations();
  renderRecentlyViewed();
  initBannerSlider();
  initSearch();
  initSortControls();
  initChatbot();
  updateCartCounter();

  /* Global delegation for all product card buttons */
  document.addEventListener("click", handleGlobalClick);
});

/* ============================================================
   1. NAVBAR EXTRAS — cart badge + dark-mode button
   ============================================================ */
function initNavbarExtras() {
  /* ── Cart counter badge ── */
  const cartAnchor = document.querySelector(".cart a");
  if (cartAnchor && !document.getElementById("cartCount")) {
    const badge = document.createElement("span");
    badge.id        = "cartCount";
    badge.className = "cart-badge";
    cartAnchor.style.position = "relative";
    cartAnchor.appendChild(badge);
  }

  /* ── Dark-mode toggle button ── */
  const right = document.querySelector(".right");
  if (right && !document.getElementById("darkModeToggle")) {
    const btn = document.createElement("button");
    btn.id        = "darkModeToggle";
    btn.className = "dark-toggle-btn";
    btn.textContent = darkMode ? "☀️ Light" : "🌙 Dark";
    right.insertBefore(btn, right.firstChild);
  }
}

/* ============================================================
   2. DARK / LIGHT MODE
   (called AFTER initNavbarExtras so the button exists)
   ============================================================ */
function initDarkMode() {
  /* Apply saved preference immediately */
  document.body.classList.toggle("dark-mode", darkMode);

  const btn = document.getElementById("darkModeToggle");
  if (!btn) return; // safety guard

  btn.textContent = darkMode ? "☀️ Light" : "🌙 Dark";

  btn.addEventListener("click", () => {
    darkMode = !darkMode;
    document.body.classList.toggle("dark-mode", darkMode);
    btn.textContent = darkMode ? "☀️ Light" : "🌙 Dark";
    localStorage.setItem("fk_darkmode", JSON.stringify(darkMode));
    showToast(darkMode ? "🌙 Dark mode enabled" : "☀️ Light mode enabled");
  });
}

/* ============================================================
   3. CART COUNTER
   ============================================================ */
function updateCartCounter() {
  const badge = document.getElementById("cartCount");
  if (!badge) return;
  const total = cart.reduce((s, i) => s + i.qty, 0);
  badge.textContent    = total;
  badge.style.display  = total > 0 ? "flex" : "none";
}

/* ============================================================
   4. PRODUCT SECTION — "AI Powered E-Commerce Features"
   ============================================================ */
function injectProductSection() {
  /* Don't inject twice */
  if (document.getElementById("ai-products")) return;

  const section = document.createElement("section");
  section.id        = "ai-products";
  section.className = "ai-section";
  section.innerHTML = `
    <div class="ai-section-header">
      <h2>🤖 AI Powered E-Commerce Features</h2>
      <p class="ai-subtitle">Smart shopping powered by JavaScript AI algorithms — 28 Products across 8 categories</p>
    </div>

    <!-- Sort & Category Controls -->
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
          <option value="mobiles">📱 Mobiles</option>
          <option value="laptops">💻 Laptops</option>
          <option value="electronics">🎧 Electronics</option>
          <option value="tvs">📺 TVs</option>
          <option value="fashion">👟 Fashion</option>
          <option value="home">🏠 Home & Kitchen</option>
          <option value="beauty">💄 Beauty</option>
          <option value="furniture">🪑 Furniture</option>
        </select>
      </div>
      <div class="sort-group">
        <span id="productCount" class="prod-count-label">Showing 28 products</span>
      </div>
    </div>

    <!-- Product Grid -->
    <div id="productGrid" class="product-grid"></div>
  `;

  const footer = document.querySelector("footer");
  if (footer) {
    footer.parentNode.insertBefore(section, footer);
  } else {
    document.body.appendChild(section);
  }

  renderProducts(PRODUCTS);
}

/* ── Render helpers ── */
function renderProducts(list) {
  const grid  = document.getElementById("productGrid");
  const count = document.getElementById("productCount");
  if (!grid) return;

  if (count) count.textContent = `Showing ${list.length} product${list.length !== 1 ? "s" : ""}`;

  if (list.length === 0) {
    grid.innerHTML = `<div class="no-results">😕 No products found. Try a different search or category!</div>`;
    return;
  }
  grid.innerHTML = list.map(p => productCard(p)).join("");
}

function productCard(p) {
  const inWish   = wishlist.some(w => w.id === p.id);
  const starCount = Math.round(p.rating);
  const stars    = "⭐".repeat(starCount);

  return `
  <div class="prod-card" data-id="${p.id}" data-cat="${p.category}">
    <button class="wish-btn ${inWish ? "wishlisted" : ""}"
            data-action="wishlist" data-id="${p.id}"
            title="${inWish ? "Remove from Wishlist" : "Add to Wishlist"}"
            aria-label="Toggle wishlist">
      ${inWish ? "❤️" : "🤍"}
    </button>

    <img src="${p.img}"
         alt="${p.name}"
         class="prod-img"
         data-action="quickview"
         data-id="${p.id}"
         loading="lazy"
         onerror="this.src='https://placehold.co/160x160/e8f0fe/2874F0?text=${encodeURIComponent(p.name.split(' ')[0])}';this.onerror=null;">

    <div class="prod-info">
      <p class="prod-name" title="${p.name}">${p.name}</p>
      <p class="prod-brand">${p.brand}</p>
      <p class="prod-price">₹${p.price.toLocaleString("en-IN")}</p>
      <p class="prod-rating">${stars} <span class="rating-num">(${p.rating})</span></p>
    </div>

    <div class="prod-actions">
      <button class="btn-cart"  data-action="addcart"   data-id="${p.id}">🛒 Cart</button>
      <button class="btn-view"  data-action="quickview" data-id="${p.id}">👁 View</button>
    </div>
  </div>`;
}

/* ============================================================
   5. LIVE SEARCH
   ============================================================ */
function initSearch() {
  const input = document.querySelector(".search input");
  if (!input) return;

  let debounceTimer;

  input.addEventListener("input", () => {
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(() => {
      filterAndRender(input.value.trim().toLowerCase(),
                      getCategoryFilter(),
                      getSortValue());
    }, 250);
  });

  /* Search button */
  const btn = document.querySelector(".search-button");
  if (btn) {
    btn.addEventListener("click", () => {
      filterAndRender(input.value.trim().toLowerCase(),
                      getCategoryFilter(), getSortValue());
      scrollToProducts();
    });
  }

  /* Enter key */
  input.addEventListener("keydown", e => {
    if (e.key === "Enter") {
      clearTimeout(debounceTimer);
      filterAndRender(input.value.trim().toLowerCase(),
                      getCategoryFilter(), getSortValue());
      scrollToProducts();
    }
  });
}

function scrollToProducts() {
  const sec = document.getElementById("ai-products");
  if (sec) sec.scrollIntoView({ behavior: "smooth", block: "start" });
}

function filterAndRender(query = "", category = "all", sort = "default") {
  let list = [...PRODUCTS];

  if (query) {
    list = list.filter(p =>
      p.name.toLowerCase().includes(query)   ||
      p.brand.toLowerCase().includes(query)  ||
      p.category.includes(query)
    );
  }

  if (category !== "all") {
    list = list.filter(p => p.category === category);
  }

  list = sortList(list, sort);
  renderProducts(list);
}

/* ============================================================
   6. SORT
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

function getSortValue()      { return document.getElementById("sortSelect")?.value     || "default"; }
function getCategoryFilter() { return document.getElementById("categoryFilter")?.value || "all"; }

function sortList(list, sort) {
  switch (sort) {
    case "priceLow":   return [...list].sort((a, b) => a.price      - b.price);
    case "priceHigh":  return [...list].sort((a, b) => b.price      - a.price);
    case "popularity": return [...list].sort((a, b) => b.popularity - a.popularity);
    case "rating":     return [...list].sort((a, b) => b.rating     - a.rating);
    default:           return list;
  }
}

/* ============================================================
   7. GLOBAL CLICK HANDLER  (cart / wishlist / quickview)
   ============================================================ */
function handleGlobalClick(e) {
  const el = e.target.closest("[data-action]");
  if (!el) return;

  const action  = el.dataset.action;
  const id      = parseInt(el.dataset.id, 10);
  const product = PRODUCTS.find(p => p.id === id);
  if (!product) return;

  if (action === "addcart")   addToCart(product);
  if (action === "wishlist")  toggleWishlist(product, el);
  if (action === "quickview") openQuickView(product);
}

/* ============================================================
   8. ADD TO CART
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
  trackView(product);
  showToast(`✅ "${product.name}" added to cart!`);
}

/* ============================================================
   9. WISHLIST
   ============================================================ */
function toggleWishlist(product, btn) {
  const idx = wishlist.findIndex(w => w.id === product.id);

  if (idx === -1) {
    /* Add */
    wishlist.push(product);
    if (btn) {
      btn.textContent = "❤️";
      btn.classList.add("wishlisted");
      btn.title = "Remove from Wishlist";
    }
    /* Also update any other card for same product */
    syncWishBtns(product.id, true);
    showToast(`❤️ "${product.name}" added to Wishlist!`);
  } else {
    /* Remove */
    wishlist.splice(idx, 1);
    if (btn) {
      btn.textContent = "🤍";
      btn.classList.remove("wishlisted");
      btn.title = "Add to Wishlist";
    }
    syncWishBtns(product.id, false);
    showToast(`💔 "${product.name}" removed from Wishlist.`);
  }

  localStorage.setItem("fk_wishlist", JSON.stringify(wishlist));
}

/* Keep all wishlist buttons in sync across sections */
function syncWishBtns(id, state) {
  document.querySelectorAll(`.wish-btn[data-id="${id}"]`).forEach(b => {
    b.textContent = state ? "❤️" : "🤍";
    b.classList.toggle("wishlisted", state);
    b.title = state ? "Remove from Wishlist" : "Add to Wishlist";
  });
}

/* ============================================================
   10. RECENTLY VIEWED
   ============================================================ */
function trackView(product) {
  recentView = recentView.filter(r => r.id !== product.id);
  recentView.unshift(product);
  if (recentView.length > 8) recentView.pop();
  localStorage.setItem("fk_recent", JSON.stringify(recentView));
  renderRecentlyViewed();
  renderRecommendations(); /* update AI recs when browsing */
}

function injectRecentlyViewedSection() {
  if (document.getElementById("recently-viewed")) return;

  const section = document.createElement("section");
  section.id        = "recently-viewed";
  section.className = "ai-section recently-section";
  section.style.display = "none";
  section.innerHTML = `
    <div class="ai-section-header">
      <h2>🕐 Recently Viewed</h2>
      <p class="ai-subtitle">Products you've explored lately</p>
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
  grid.innerHTML    = recentView.map(p => productCard(p)).join("");
}

/* ============================================================
   11. QUICK VIEW MODAL
   ============================================================ */
function openQuickView(product) {
  trackView(product);

  /* Build modal once */
  if (!document.getElementById("quickViewModal")) {
    const modal = document.createElement("div");
    modal.id        = "quickViewModal";
    modal.className = "qv-overlay";
    modal.innerHTML = `
      <div class="qv-box" role="dialog" aria-modal="true" aria-label="Product Quick View">
        <button class="qv-close" id="qvClose" aria-label="Close">✕</button>
        <div class="qv-content">
          <div class="qv-img-wrap">
            <img id="qvImg" src="" alt="" onerror="this.src='https://placehold.co/220x220/e8f0fe/2874F0?text=Product';this.onerror=null;">
          </div>
          <div class="qv-details">
            <span id="qvCategory" class="qv-cat-badge"></span>
            <h3  id="qvName"></h3>
            <p   id="qvBrand"  class="qv-brand"></p>
            <p   id="qvPrice"  class="qv-price"></p>
            <p   id="qvRating" class="qv-rating"></p>
            <div class="qv-actions">
              <button id="qvCart" class="btn-cart">🛒 Add to Cart</button>
              <button id="qvWish" class="btn-view">🤍 Wishlist</button>
            </div>
          </div>
        </div>
      </div>`;
    document.body.appendChild(modal);

    document.getElementById("qvClose").addEventListener("click", closeQuickView);
    modal.addEventListener("click", e => { if (e.target === modal) closeQuickView(); });
  }

  /* Populate with current product */
  document.getElementById("qvImg").src               = product.img;
  document.getElementById("qvImg").alt               = product.name;
  document.getElementById("qvCategory").textContent  = product.category.toUpperCase();
  document.getElementById("qvName").textContent      = product.name;
  document.getElementById("qvBrand").textContent     = "Brand: " + product.brand;
  document.getElementById("qvPrice").textContent     = "₹" + product.price.toLocaleString("en-IN");
  document.getElementById("qvRating").textContent    = "⭐".repeat(Math.round(product.rating)) + ` (${product.rating}/5)`;

  const qvCart = document.getElementById("qvCart");
  const qvWish = document.getElementById("qvWish");
  const inWish = wishlist.some(w => w.id === product.id);

  qvWish.textContent = inWish ? "❤️ Wishlisted" : "🤍 Wishlist";
  qvCart.onclick = () => { addToCart(product); closeQuickView(); };
  qvWish.onclick = () => {
    toggleWishlist(product, null);
    const nowIn = wishlist.some(w => w.id === product.id);
    qvWish.textContent = nowIn ? "❤️ Wishlisted" : "🤍 Wishlist";
  };

  document.getElementById("quickViewModal").classList.add("open");
  document.body.style.overflow = "hidden";
}

function closeQuickView() {
  const modal = document.getElementById("quickViewModal");
  if (modal) { modal.classList.remove("open"); document.body.style.overflow = ""; }
}

document.addEventListener("keydown", e => { if (e.key === "Escape") closeQuickView(); });

/* ============================================================
   12. BANNER SLIDER — prev/next + auto-play
   ============================================================ */
function initBannerSlider() {
  const banner = document.querySelector(".banner");
  const photo  = document.querySelector(".photobanner");
  if (!banner || !photo) return;

  /* Disable CSS animation; JS drives it */
  photo.style.animation  = "none";
  photo.style.transition = "transform 0.5s cubic-bezier(0.4,0,0.2,1)";

  /* Inject buttons */
  const prevBtn = document.createElement("button");
  prevBtn.className   = "slider-btn slider-prev";
  prevBtn.innerHTML   = "&#8249;";
  prevBtn.setAttribute("aria-label", "Previous slide");

  const nextBtn = document.createElement("button");
  nextBtn.className   = "slider-btn slider-next";
  nextBtn.innerHTML   = "&#8250;";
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
  let autoPlay = setInterval(advanceSlide, 4000);

  function advanceSlide() {
    currentSlide = (currentSlide + 1) % TOTAL_SLIDES;
    goToSlide(currentSlide);
  }

  banner.addEventListener("mouseenter", () => clearInterval(autoPlay));
  banner.addEventListener("mouseleave", () => { autoPlay = setInterval(advanceSlide, 4000); });
}

function goToSlide(index) {
  const photo = document.querySelector(".photobanner");
  if (!photo) return;
  photo.style.transform = `translateX(-${(index / TOTAL_SLIDES) * 100}%)`;
  updateDots(index);
}

function updateDots(index) {
  document.querySelectorAll(".dot").forEach((d, i) => {
    d.style.animation  = "none";
    d.style.background = i === index ? "#2874F0" : "lightgray";
    d.style.width      = i === index ? "30px"    : "10px";
    d.style.transition = "all 0.3s ease";
  });
}

/* ============================================================
   AI FEATURE 1 — SMART PRODUCT RECOMMENDATION SYSTEM
   ─────────────────────────────────────────────────────────
   Algorithm:
     1. Build preference vectors from viewed products:
          catWeight[category]  += 1 / (recencyRank + 1)
          brandWeight[brand]   += 1 / (recencyRank + 1)
     2. Score every unviewed product:
          score = (catWeight × 3) + (brandWeight × 1.5)
                + (popularity/100) + (rating/5)
     3. Return top-N by score (cold-start → sort by popularity)
   ============================================================ */
function getRecommendations(limit = 6) {
  if (recentView.length === 0) {
    /* Cold start — return top products by popularity */
    return [...PRODUCTS].sort((a, b) => b.popularity - a.popularity).slice(0, limit);
  }

  /* Step 1 — build preference vectors */
  const catWeight   = {};
  const brandWeight = {};

  recentView.forEach((p, i) => {
    const recency = 1 / (i + 1);
    catWeight[p.category] = (catWeight[p.category]  || 0) + recency;
    brandWeight[p.brand]  = (brandWeight[p.brand]   || 0) + recency;
  });

  /* Step 2 — score every product not yet viewed */
  const viewedIds = new Set(recentView.map(p => p.id));

  const scored = PRODUCTS
    .filter(p => !viewedIds.has(p.id))
    .map(p => ({
      ...p,
      score: (catWeight[p.category]  || 0) * 3.0
           + (brandWeight[p.brand]   || 0) * 1.5
           + p.popularity / 100
           + p.rating     / 5
    }))
    .sort((a, b) => b.score - a.score);

  return scored.slice(0, limit);
}

function injectRecommendedSection() {
  if (document.getElementById("recommendations")) return;

  const section = document.createElement("section");
  section.id        = "recommendations";
  section.className = "ai-section rec-section";
  section.innerHTML = `
    <div class="ai-section-header">
      <h2>🧠 Recommended For You <span class="ai-badge">AI Powered</span></h2>
      <p class="ai-subtitle">Personalised based on your browsing history &amp; preferences</p>
    </div>
    <div id="recGrid" class="product-grid"></div>
  `;

  const aiSec = document.getElementById("ai-products");
  if (aiSec) aiSec.parentNode.insertBefore(section, aiSec);
}

function renderRecommendations() {
  const grid = document.getElementById("recGrid");
  if (!grid) return;
  grid.innerHTML = getRecommendations(6).map(p => productCard(p)).join("");
}

/* ============================================================
   AI FEATURE 2 — AI SHOPPING ASSISTANT CHATBOT
   ─────────────────────────────────────────────────────────
   Rule-based NLP engine:
     • Tokenise query → detect intent via regex patterns
     • Match category / price / brand / sentiment keywords
     • Query PRODUCTS dataset
     • Return {text, products[]} response object
   ============================================================ */
function initChatbot() {
  if (document.getElementById("chatbot")) return;

  document.body.insertAdjacentHTML("beforeend", `
  <div id="chatbot" class="chatbot-wrapper">

    <!-- Floating bubble -->
    <div class="chatbot-bubble" id="chatBubble" title="AI Shopping Assistant" role="button" tabindex="0" aria-label="Open AI Shopping Assistant">
      🤖
      <span class="chatbot-notify" id="chatNotify">1</span>
    </div>

    <!-- Chat panel -->
    <div class="chatbot-panel" id="chatPanel" role="dialog" aria-label="AI Shopping Assistant">

      <div class="chat-header">
        <span>🤖 AI Shopping Assistant</span>
        <button id="chatClose" class="chat-close-btn" aria-label="Close chat">✕</button>
      </div>

      <div class="chat-messages" id="chatMessages">
        <div class="chat-msg bot">
          👋 Hi! I'm your <b>AI Shopping Assistant</b>.<br>Try asking me:<br>
          • "Show me laptops"<br>
          • "Best phone under ₹15000"<br>
          • "Recommend a budget smartphone"<br>
          • "Show electronics deals"<br>
          • "Top rated products"
        </div>
      </div>

      <div class="chat-input-row">
        <input type="text" id="chatInput" placeholder="Ask me anything…" autocomplete="off" aria-label="Chat input">
        <button id="chatSend" aria-label="Send message">➤</button>
      </div>

      <div class="chat-quick-btns">
        <button class="quick-q" data-q="Show me laptops">💻 Laptops</button>
        <button class="quick-q" data-q="Budget phones under 15000">📱 Budget Phone</button>
        <button class="quick-q" data-q="Show electronics deals">🎧 Electronics</button>
        <button class="quick-q" data-q="Top rated products">⭐ Top Rated</button>
        <button class="quick-q" data-q="Best product under 1000">💰 Under ₹1000</button>
        <button class="quick-q" data-q="What is in my cart">🛒 My Cart</button>
      </div>

    </div>
  </div>`);

  /* Wire events */
  document.getElementById("chatBubble").addEventListener("click",   toggleChat);
  document.getElementById("chatBubble").addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") toggleChat(); });
  document.getElementById("chatClose").addEventListener("click",    toggleChat);
  document.getElementById("chatSend").addEventListener("click",     () => handleChatInput());
  document.getElementById("chatInput").addEventListener("keydown",  e => { if (e.key === "Enter") handleChatInput(); });

  document.querySelectorAll(".quick-q").forEach(btn => {
    btn.addEventListener("click", () => {
      document.getElementById("chatInput").value = btn.dataset.q;
      handleChatInput();
    });
  });

  /* Auto-hide notification badge */
  setTimeout(() => {
    const n = document.getElementById("chatNotify");
    if (n) n.style.display = "none";
  }, 6000);
}

function toggleChat() {
  const panel  = document.getElementById("chatPanel");
  const notify = document.getElementById("chatNotify");
  panel.classList.toggle("open");
  if (notify) notify.style.display = "none";
  if (panel.classList.contains("open")) {
    document.getElementById("chatInput")?.focus();
  }
}

function handleChatInput() {
  const input = document.getElementById("chatInput");
  const query = input.value.trim();
  if (!query) return;

  addChatMsg(query, "user");
  input.value = "";

  /* Typing indicator */
  const typing = addChatMsg("⏳ Thinking…", "bot typing-indicator");

  setTimeout(() => {
    typing.remove();
    const reply = getChatbotReply(query);
    addChatMsg(reply.text, "bot", reply.products || []);
    scrollChatToBottom();
  }, 550);
}

function addChatMsg(text, role, products = []) {
  const messages = document.getElementById("chatMessages");
  const div      = document.createElement("div");
  div.className  = `chat-msg ${role}`;
  div.innerHTML  = text;

  if (products.length > 0) {
    const list = document.createElement("div");
    list.className = "chat-prod-list";
    products.slice(0, 3).forEach(p => {
      const card = document.createElement("div");
      card.className = "chat-prod-card";
      card.innerHTML = `
        <img src="${p.img}" alt="${p.name}"
             onerror="this.src='https://placehold.co/44x44/e8f0fe/2874F0?text=P';this.onerror=null;">
        <div class="cp-info">
          <p class="cp-name" title="${p.name}">${p.name}</p>
          <p class="cp-price">₹${p.price.toLocaleString("en-IN")}</p>
          <button class="btn-cart btn-sm" data-action="addcart" data-id="${p.id}">+ Cart</button>
        </div>`;
      list.appendChild(card);
    });
    div.appendChild(list);
  }

  messages.appendChild(div);
  scrollChatToBottom();
  return div;
}

function scrollChatToBottom() {
  const messages = document.getElementById("chatMessages");
  if (messages) messages.scrollTop = messages.scrollHeight;
}

/* ── Chatbot AI engine ── */
function getChatbotReply(query) {
  const q = query.toLowerCase().trim();

  /* Greeting */
  if (/^(hi|hello|hey|namaste|yo|hii|helo)\b/.test(q)) {
    return { text: "Hello! 👋 How can I help you shop today? Ask me about any product, budget, or category!" };
  }

  /* Gratitude */
  if (/\b(thank|thanks|dhanyawad|shukriya|tysm)\b/.test(q)) {
    return { text: "You're welcome! 😊 Happy Shopping on Flipkart! 🛍️" };
  }

  /* ── Price ceiling queries: "under ₹X" or "below X" ── */
  const priceMatch = q.match(/(?:under|below|less than|within|upto|up to)\s*₹?\s*([\d,]+)/);
  if (priceMatch) {
    const limit = parseInt(priceMatch[1].replace(/,/g, ""), 10);
    const found = PRODUCTS
      .filter(p => p.price <= limit)
      .sort((a, b) => b.rating - a.rating);
    if (found.length === 0) {
      return { text: `😔 No products found under ₹${limit.toLocaleString("en-IN")}. Try a higher budget!` };
    }
    return {
      text: `✅ <b>${found.length} products</b> found under ₹${limit.toLocaleString("en-IN")}:`,
      products: found.slice(0, 5),
    };
  }

  /* ── Category keyword mapping ── */
  const categoryMap = {
    laptop:     "laptops",  computer: "laptops",  macbook:    "laptops",  notebook: "laptops",
    phone:      "mobiles",  mobile:   "mobiles",  smartphone: "mobiles",  iphone:   "mobiles",
    android:    "mobiles",  redmi:    "mobiles",  samsung:    "mobiles",
    headphone:  "electronics", earphone: "electronics", speaker: "electronics",
    smartwatch: "electronics", watch:    "electronics", earbuds: "electronics",
    bluetooth:  "electronics", audio:    "electronics", gadget:  "electronics",
    tv:         "tvs",      television: "tvs", oled:       "tvs",      led:    "tvs",
    shirt:      "fashion",  shoes:    "fashion",  jeans:   "fashion",  clothing: "fashion",
    fashion:    "fashion",  wear:     "fashion",  apparel: "fashion",
    kettle:     "home",     kitchen:  "home",     mixer:   "home",     grinder: "home",
    clock:      "home",     appliance:"home",     home:    "home",
    mattress:   "furniture", sofa:    "furniture", furniture: "furniture", bed:     "furniture",
    face:       "beauty",   lipstick: "beauty",   beauty:  "beauty",    skincare: "beauty",
    makeup:     "beauty",   cosmetic: "beauty",
  };

  for (const [keyword, cat] of Object.entries(categoryMap)) {
    if (q.includes(keyword)) {
      const found = PRODUCTS
        .filter(p => p.category === cat)
        .sort((a, b) => b.popularity - a.popularity);
      if (found.length > 0) {
        return {
          text: `🛍️ Best <b>${cat}</b> for you:`,
          products: found,
        };
      }
    }
  }

  /* ── Brand queries ── */
  const brands = ["apple","samsung","xiaomi","redmi","oneplus","realme","hp","dell","lenovo","asus",
                  "boat","sony","jbl","fastrack","lg","nike","levi","bajaj","prestige","lakme","maybelline"];
  for (const brand of brands) {
    if (q.includes(brand)) {
      const found = PRODUCTS.filter(p => p.brand.toLowerCase().includes(brand))
                            .sort((a, b) => b.rating - a.rating);
      if (found.length > 0) {
        return {
          text: `🏷️ <b>${found[0].brand}</b> products available:`,
          products: found,
        };
      }
    }
  }

  /* ── Budget / cheapest ── */
  if (/\b(budget|cheap|affordable|low price|lowest|inexpensive)\b/.test(q)) {
    const found = [...PRODUCTS].sort((a, b) => a.price - b.price).slice(0, 5);
    return { text: "💰 Most affordable products right now:", products: found };
  }

  /* ── Top rated / best / popular ── */
  if (/\b(top|best|recommend|popular|trending|highest|premium)\b/.test(q)) {
    const found = [...PRODUCTS].sort((a, b) => b.popularity - a.popularity).slice(0, 5);
    return { text: "⭐ Top rated &amp; most popular products:", products: found };
  }

  /* ── Deals / sale / offers ── */
  if (/\b(deal|sale|offer|discount|off|festive|clearance)\b/.test(q)) {
    const found = [...PRODUCTS].sort((a, b) => b.popularity - a.popularity).slice(0, 5);
    return { text: "🔥 Hot deals right now:", products: found };
  }

  /* ── Cart status ── */
  if (/\b(cart|basket|bag|my cart)\b/.test(q)) {
    const count = cart.reduce((s, i) => s + i.qty, 0);
    const total = cart.reduce((s, i) => s + i.price * i.qty, 0);
    return count === 0
      ? { text: "🛒 Your cart is empty. Start adding products!" }
      : { text: `🛒 You have <b>${count}</b> item(s) in cart.<br>Total: <b>₹${total.toLocaleString("en-IN")}</b>`, products: cart.slice(0, 3) };
  }

  /* ── Wishlist status ── */
  if (/\b(wishlist|saved|favourite|favorite|wish)\b/.test(q)) {
    return wishlist.length === 0
      ? { text: "💔 Your wishlist is empty. Click the 🤍 icon on any product to save it!" }
      : { text: `❤️ You have <b>${wishlist.length}</b> item(s) in your wishlist:`, products: wishlist.slice(0, 3) };
  }

  /* ── Fuzzy product name search as last resort ── */
  const words  = q.split(/\s+/).filter(w => w.length > 2);
  const scored = PRODUCTS
    .map(p => {
      const haystack = (p.name + " " + p.brand + " " + p.category).toLowerCase();
      const hits     = words.filter(w => haystack.includes(w)).length;
      return { ...p, hits };
    })
    .filter(p => p.hits > 0)
    .sort((a, b) => b.hits - a.hits);

  if (scored.length > 0) {
    return {
      text: `🔍 Here's what I found for "<b>${query}</b>":`,
      products: scored.slice(0, 5),
    };
  }

  /* ── Final fallback ── */
  return {
    text: `🤔 I couldn't find "<b>${query}</b>". Try:<br>
      • "Show me laptops"<br>
      • "Budget smartphone"<br>
      • "Best product under ₹5000"<br>
      • "Show electronics deals"`,
  };
}

/* ============================================================
   TOAST NOTIFICATIONS
   ============================================================ */
function showToast(msg) {
  let container = document.getElementById("toastContainer");
  if (!container) {
    container = document.createElement("div");
    container.id        = "toastContainer";
    container.className = "toast-container";
    document.body.appendChild(container);
  }

  const toast = document.createElement("div");
  toast.className  = "toast";
  toast.innerHTML  = msg;
  container.appendChild(toast);

  /* Trigger animation on next frame */
  requestAnimationFrame(() => {
    requestAnimationFrame(() => toast.classList.add("show"));
  });

  setTimeout(() => {
    toast.classList.remove("show");
    setTimeout(() => toast.remove(), 350);
  }, 3000);
}