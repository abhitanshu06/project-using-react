# 🤖 Flipkart Clone — AI-Powered Upgrade
### B.Tech Semester Project — Full Integration Guide

---

## 📁 Project File Structure

```
flipkart-ai/
├── index.html          ← Modified HTML (use this instead of original)
├── flipkart.css        ← Original CSS (unchanged)
├── ai_features.css     ← NEW: All AI feature styles + dark mode
├── script.js           ← NEW: All JavaScript + AI features
├── logo.png            ← Copy from your original project
├── image.png           ← Copy from your original project
└── README.md           ← This file
```

---

## ⚡ Quick Start (3 Steps)

1. **Copy** `logo.png` and `image.png` from your original project folder into this folder.
2. **Open** `index.html` in any browser (Chrome recommended).
3. **Done!** All AI features are live immediately.

> No server, no Node.js, no build tools needed — pure HTML/CSS/JS.

---

## 🎯 Features Implemented

### ✅ JavaScript Features

| Feature | How to Use |
|---|---|
| **Live Search** | Type in the search bar — products filter in real time |
| **Product Sorting** | Use the "Sort by" dropdown in the AI Products section |
| **Category Filter** | Use the "Category" dropdown to filter by type |
| **Add to Cart** | Click "🛒 Add to Cart" on any product card |
| **Cart Counter** | Badge on the Cart icon in navbar updates automatically |
| **Wishlist** | Click the 🤍 heart icon on any product card |
| **Dark Mode** | Click the "🌙 Dark" button in the top navbar |
| **Recently Viewed** | Appears automatically after you view/add products |
| **Quick View Modal** | Click "👁 Quick View" or the product image |
| **Banner Slider** | Use ‹ › arrows on the banner, or it auto-plays |

### 🧠 AI Feature 1 — Smart Recommendation System

- **Location:** "🧠 Recommended For You" section (above product grid)
- **Algorithm:**
  - Tracks which products you view/add to cart
  - Builds a **preference vector** (category + brand affinity with recency weighting)
  - Scores all remaining products by: `(category score × 3) + (brand score × 1.5) + popularity + rating`
  - Shows top 6 recommendations, **excluding already-viewed items**
- **Cold Start:** When no history exists, shows top products by popularity

### 🤖 AI Feature 2 — AI Shopping Assistant Chatbot

- **Location:** Bottom-right corner (floating 🤖 button)
- **Try these queries:**
  - `"Show me laptops"`
  - `"Best phone under ₹15000"`
  - `"Recommend a budget smartphone"`
  - `"Show electronics deals"`
  - `"Top rated products"`
  - `"What's in my cart?"`
  - `"Show my wishlist"`
  - `"Best product under ₹1000"`
- **Quick Buttons:** Pre-built queries at the bottom of the chat panel
- **Engine:** Rule-based NLP with intent detection + product dataset querying

---

## 💾 localStorage Keys

| Key | Contents |
|---|---|
| `fk_cart` | Cart items array `[{...product, qty}]` |
| `fk_wishlist` | Wishlist items array |
| `fk_recent` | Recently viewed products (max 8) |
| `fk_darkmode` | Boolean dark mode preference |

To **reset** all data: open browser DevTools → Application → Local Storage → Clear All.

---

## 🛠 How to Extend

### Add More Products
Open `script.js` and add entries to the `PRODUCTS` array at the top:
```js
{ id: 29, name: "Your Product", category: "mobiles", price: 9999,
  rating: 4.2, popularity: 75, img: "URL_here", brand: "Brand" }
```
Valid categories: `mobiles`, `laptops`, `electronics`, `tvs`, `fashion`, `home`, `beauty`, `furniture`

### Add More Chatbot Intents
In `script.js`, find `getChatbotReply()` and add a new `if` block:
```js
if (/your_keyword/.test(q)) {
  return { text: "Your response", products: [] };
}
```

### Teach AI About a New Category
Add the keyword → category mapping inside `categoryMap` in `getChatbotReply()`:
```js
"gaming": "electronics",
"console": "electronics",
```

---

## 📊 AI Recommendation Algorithm (Explained)

```
User views Product A (mobiles, Samsung)
User views Product B (mobiles, OnePlus)
User adds Product C (laptops, Dell) to cart

Preference Vector:
  categories: { mobiles: 1.5, laptops: 0.33 }   ← recency weighted
  brands:     { Samsung: 1.0, OnePlus: 0.5, Dell: 0.33 }

Scoring Product X (mobiles, Samsung, ₹24999):
  catScore   = 1.5 × 3   = 4.5
  brandScore = 1.0 × 1.5 = 1.5
  popScore   = 88/100     = 0.88
  ratingScore= 4.3/5      = 0.86
  TOTAL SCORE             = 7.74   ← ranked high!
```

---

## 🎓 B.Tech Project Checklist

- [x] Vanilla JavaScript only (no React/Angular/Vue)
- [x] Original UI & CSS design unchanged
- [x] Functional search with live filtering
- [x] Product sorting (Price Low→High, High→Low, Popularity, Rating)
- [x] Add to Cart with localStorage
- [x] Cart item counter in navbar
- [x] Wishlist with localStorage
- [x] Dark/Light mode with localStorage
- [x] Recently Viewed Products section
- [x] Product Quick View Modal
- [x] Dynamic banner slider (prev/next + auto-play)
- [x] AI Feature 1: Smart Recommendation System
- [x] AI Feature 2: AI Shopping Assistant Chatbot
- [x] Clean, well-commented code
- [x] Separate `script.js` file
- [x] "AI Powered E-Commerce Features" section
- [x] Responsive design maintained

---

## 🔧 Browser Compatibility

| Browser | Status |
|---|---|
| Chrome 90+ | ✅ Full support |
| Firefox 88+ | ✅ Full support |
| Edge 90+ | ✅ Full support |
| Safari 14+ | ✅ Full support |

---

*Built with ❤️ using Vanilla JS · No frameworks · No backend · 100% client-side*