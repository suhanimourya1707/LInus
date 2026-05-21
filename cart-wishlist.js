/* ============================================================
   Linus Jewelry — cart-wishlist.js
   Full working Cart & Wishlist with slide-in panels.
   Include this on EVERY page after script.js
   ============================================================ */

/* ── STATE (in-memory, persisted to sessionStorage) ── */
let Linus_CART = JSON.parse(sessionStorage.getItem("Linus_cart") || "[]");
let Linus_WISHLIST = JSON.parse(
  sessionStorage.getItem("Linus_wishlist") || "[]",
);

function saveState() {
  sessionStorage.setItem("Linus_cart", JSON.stringify(Linus_CART));
  sessionStorage.setItem("Linus_wishlist", JSON.stringify(Linus_WISHLIST));
}

/* ── BADGE UPDATER ── */
function updateBadges() {
  const cartBadges = document.querySelectorAll("#cartCount");
  const wishBadges = document.querySelectorAll("#wishCount");
  cartBadges.forEach((b) => {
    b.textContent = Linus_CART.reduce((s, i) => s + i.qty, 0);
  });
  wishBadges.forEach((b) => {
    b.textContent = Linus_WISHLIST.length;
  });
}

/* ─────────────────────────────────────────────────
   CART FUNCTIONS
───────────────────────────────────────────────── */
function addToCart(name, price, emoji, moq) {
  emoji = emoji || "💎";
  price = price || "Price on request";
  moq = moq || "";
  const existing = Linus_CART.find((i) => i.name === name);
  if (existing) {
    existing.qty++;
  } else {
    Linus_CART.push({ name, price, emoji, moq, qty: 1, id: Date.now() });
  }
  saveState();
  updateBadges();
  showToast("🛒 Added to cart: " + name);
  renderCartPanel();
}

function removeFromCart(id) {
  Linus_CART = Linus_CART.filter((i) => i.id !== id);
  saveState();
  updateBadges();
  renderCartPanel();
}

function changeQty(id, delta) {
  const item = Linus_CART.find((i) => i.id === id);
  if (!item) return;
  item.qty = Math.max(1, item.qty + delta);
  saveState();
  updateBadges();
  renderCartPanel();
}

function clearCart() {
  Linus_CART = [];
  saveState();
  updateBadges();
  renderCartPanel();
}

function openCart() {
  ensureCartPanel();
  renderCartPanel();
  document.getElementById("LinusCartPanel").classList.add("open");
  document.getElementById("LinusPanelOverlay").classList.add("open");
  document.body.style.overflow = "hidden";
}

function closeCart() {
  const p = document.getElementById("LinusCartPanel");
  const o = document.getElementById("LinusPanelOverlay");
  if (p) p.classList.remove("open");
  if (o) o.classList.remove("open");
  document.body.style.overflow = "";
}

function renderCartPanel() {
  const body = document.getElementById("LinusCartBody");
  if (!body) return;
  if (Linus_CART.length === 0) {
    body.innerHTML = `
      <div class="Linus-panel-empty">
        <span>🛒</span>
        <p>Your cart is empty</p>
        <small>Add products from our collections to get started.</small>
      </div>`;
    document.getElementById("LinusCartFooter").style.display = "none";
    return;
  }
  body.innerHTML = Linus_CART.map(
    (item) => `
    <div class="Linus-cart-item">
      <div class="Linus-ci-emoji">${item.emoji}</div>
      <div class="Linus-ci-info">
        <div class="Linus-ci-name">${item.name}</div>
        <div class="Linus-ci-price">${item.price}</div>
        ${item.moq ? `<div class="Linus-ci-moq">${item.moq}</div>` : ""}
        <div class="Linus-ci-qty">
          <button onclick="changeQty(${item.id}, -1)">−</button>
          <span>${item.qty}</span>
          <button onclick="changeQty(${item.id}, +1)">+</button>
        </div>
      </div>
      <button class="Linus-ci-remove" onclick="removeFromCart(${item.id})" title="Remove">✕</button>
    </div>`,
  ).join("");
  document.getElementById("LinusCartFooter").style.display = "block";
  document.getElementById("LinusCartItemCount").textContent =
    Linus_CART.reduce((s, i) => s + i.qty, 0) + " item(s) in cart";
}

/* ─────────────────────────────────────────────────
   WISHLIST FUNCTIONS
───────────────────────────────────────────────── */
function addToWishlist(name, price, emoji, moq) {
  emoji = emoji || "💎";
  price = price || "Price on request";
  moq = moq || "";
  if (Linus_WISHLIST.find((i) => i.name === name)) {
    showToast("💛 Already in wishlist: " + name);
    return;
  }
  Linus_WISHLIST.push({ name, price, emoji, moq, id: Date.now() });
  saveState();
  updateBadges();
  showToast("🤍 Added to wishlist: " + name);
  renderWishlistPanel();
}

function removeFromWishlist(id) {
  Linus_WISHLIST = Linus_WISHLIST.filter((i) => i.id !== id);
  saveState();
  updateBadges();
  renderWishlistPanel();
}

function moveToCart(id) {
  const item = Linus_WISHLIST.find((i) => i.id === id);
  if (!item) return;
  removeFromWishlist(id);
  addToCart(item.name, item.price, item.emoji, item.moq);
  openCart();
}

function openWishlist() {
  ensureWishlistPanel();
  renderWishlistPanel();
  document.getElementById("LinusWishPanel").classList.add("open");
  document.getElementById("LinusPanelOverlay").classList.add("open");
  document.body.style.overflow = "hidden";
}

function closeWishlist() {
  const p = document.getElementById("LinusWishPanel");
  const o = document.getElementById("LinusPanelOverlay");
  if (p) p.classList.remove("open");
  if (o) o.classList.remove("open");
  document.body.style.overflow = "";
}

function renderWishlistPanel() {
  const body = document.getElementById("LinusWishBody");
  if (!body) return;
  if (Linus_WISHLIST.length === 0) {
    body.innerHTML = `
      <div class="Linus-panel-empty">
        <span>🤍</span>
        <p>Your wishlist is empty</p>
        <small>Save products you love to revisit later.</small>
      </div>`;
    return;
  }
  body.innerHTML = Linus_WISHLIST.map(
    (item) => `
    <div class="Linus-cart-item">
      <div class="Linus-ci-emoji">${item.emoji}</div>
      <div class="Linus-ci-info">
        <div class="Linus-ci-name">${item.name}</div>
        <div class="Linus-ci-price">${item.price}</div>
        ${item.moq ? `<div class="Linus-ci-moq">${item.moq}</div>` : ""}
        <button class="Linus-move-btn" onclick="moveToCart(${item.id})">Move to Cart →</button>
      </div>
      <button class="Linus-ci-remove" onclick="removeFromWishlist(${item.id})" title="Remove">✕</button>
    </div>`,
  ).join("");
}

/* ─────────────────────────────────────────────────
   PANEL DOM CREATION
───────────────────────────────────────────────── */
function ensureOverlay() {
  if (document.getElementById("LinusPanelOverlay")) return;
  const o = document.createElement("div");
  o.id = "LinusPanelOverlay";
  o.className = "Linus-panel-overlay";
  o.onclick = () => {
    closeCart();
    closeWishlist();
  };
  document.body.appendChild(o);
}

function ensureCartPanel() {
  ensureOverlay();
  if (document.getElementById("LinusCartPanel")) return;
  const p = document.createElement("div");
  p.id = "LinusCartPanel";
  p.className = "Linus-side-panel";
  p.innerHTML = `
    <div class="Linus-panel-head">
      <h3>🛒 Your Cart</h3>
      <button onclick="closeCart()">✕</button>
    </div>
    <div class="Linus-panel-body" id="LinusCartBody"></div>
    <div class="Linus-panel-footer" id="LinusCartFooter" style="display:none">
      <div id="LinusCartItemCount" class="Linus-panel-count"></div>
      <button class="Linus-panel-enquire" onclick="enquireCart()">📞 Enquire About Cart</button>
      <button class="Linus-panel-clear" onclick="clearCart()">Clear Cart</button>
    </div>`;
  document.body.appendChild(p);
}

function ensureWishlistPanel() {
  ensureOverlay();
  if (document.getElementById("LinusWishPanel")) return;
  const p = document.createElement("div");
  p.id = "LinusWishPanel";
  p.className = "Linus-side-panel Linus-wish-panel";
  p.innerHTML = `
    <div class="Linus-panel-head">
      <h3>🤍 Wishlist</h3>
      <button onclick="closeWishlist()">✕</button>
    </div>
    <div class="Linus-panel-body" id="LinusWishBody"></div>`;
  document.body.appendChild(p);
}

function enquireCart() {
  if (Linus_CART.length === 0) return;
  const lines = Linus_CART.map((i) => `${i.name} (Qty: ${i.qty})`).join("%0A");
  const msg = `Hello Linus Jewelry! I'm interested in enquiring about the following items:%0A%0A${lines}%0A%0APlease share pricing and availability. Thank you!`;
  window.open("https://wa.me/919876543210?text=" + msg);
}

/* ─────────────────────────────────────────────────
   TOAST NOTIFICATION
───────────────────────────────────────────────── */
function showToast(msg) {
  let t = document.getElementById("LinusToast");
  if (!t) {
    t = document.createElement("div");
    t.id = "LinusToast";
    document.body.appendChild(t);
  }
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(t._timer);
  t._timer = setTimeout(() => t.classList.remove("show"), 2800);
}

/* ─────────────────────────────────────────────────
   STYLES (injected once)
───────────────────────────────────────────────── */
(function injectStyles() {
  if (document.getElementById("Linus-cw-styles")) return;
  const s = document.createElement("style");
  s.id = "Linus-cw-styles";
  s.textContent = `
    /* Panel overlay */
    .Linus-panel-overlay {
      display: none; position: fixed; inset: 0;
      background: rgba(26,18,21,.55); backdrop-filter: blur(3px);
      z-index: 2000;
    }
    .Linus-panel-overlay.open { display: block; }

    /* Side panel base */
    .Linus-side-panel {
      position: fixed; top: 0; right: -420px; width: 400px; max-width: 95vw;
      height: 100vh; background: #fff; z-index: 2100;
      display: flex; flex-direction: column;
      box-shadow: -8px 0 40px rgba(0,0,0,.18);
      transition: right .35s cubic-bezier(.4,0,.2,1);
      font-family: 'Jost', sans-serif;
    }
    .Linus-side-panel.open { right: 0; }
    .Linus-wish-panel { right: -420px; }

    /* Panel header */
    .Linus-panel-head {
      padding: 20px 22px; border-bottom: 1px solid #f0d8dc;
      display: flex; justify-content: space-between; align-items: center;
      background: #fff; flex-shrink: 0;
    }
    .Linus-panel-head h3 {
      font-family: 'Cormorant Garamond', serif; font-size: 22px;
      font-weight: 700; color: #1A1215;
    }
    .Linus-panel-head button {
      width: 32px; height: 32px; border: none; background: #fff0f2;
      border-radius: 50%; font-size: 14px; cursor: pointer; color: #c0152a;
      display: flex; align-items: center; justify-content: center;
      transition: background .2s;
    }
    .Linus-panel-head button:hover { background: #c0152a; color: #fff; }

    /* Panel body */
    .Linus-panel-body { flex: 1; overflow-y: auto; padding: 16px; }

    /* Empty state */
    .Linus-panel-empty {
      text-align: center; padding: 60px 20px; color: #7A6068;
    }
    .Linus-panel-empty span { font-size: 56px; display: block; margin-bottom: 14px; opacity: .4; }
    .Linus-panel-empty p { font-size: 16px; font-weight: 600; color: #1A1215; margin-bottom: 6px; }
    .Linus-panel-empty small { font-size: 13px; }

    /* Cart item */
    .Linus-cart-item {
      display: flex; gap: 12px; padding: 14px 0;
      border-bottom: 1px solid #f0d8dc; align-items: flex-start;
    }
    .Linus-cart-item:last-child { border-bottom: none; }
    .Linus-ci-emoji {
      width: 56px; height: 56px; background: #fff5f6; border-radius: 8px;
      display: flex; align-items: center; justify-content: center;
      font-size: 28px; flex-shrink: 0; border: 1px solid #f0d8dc;
    }
    .Linus-ci-info { flex: 1; min-width: 0; }
    .Linus-ci-name  { font-size: 13.5px; font-weight: 700; color: #1A1215; line-height: 1.35; margin-bottom: 3px; }
    .Linus-ci-price { font-size: 13px; color: #c0152a; font-weight: 600; margin-bottom: 2px; }
    .Linus-ci-moq   { font-size: 11px; color: #7A6068; margin-bottom: 8px; }

    /* Qty controls */
    .Linus-ci-qty { display: flex; align-items: center; gap: 8px; margin-top: 6px; }
    .Linus-ci-qty button {
      width: 26px; height: 26px; border: 1.5px solid #f0d8dc; background: #fff;
      border-radius: 4px; font-size: 16px; cursor: pointer; color: #c0152a;
      display: flex; align-items: center; justify-content: center;
      transition: all .2s; line-height: 1;
    }
    .Linus-ci-qty button:hover { background: #c0152a; color: #fff; border-color: #c0152a; }
    .Linus-ci-qty span { font-size: 14px; font-weight: 700; color: #1A1215; min-width: 20px; text-align: center; }

    /* Remove button */
    .Linus-ci-remove {
      width: 26px; height: 26px; border: none; background: transparent;
      color: #bba0a5; font-size: 13px; cursor: pointer; flex-shrink: 0;
      display: flex; align-items: center; justify-content: center;
      border-radius: 50%; transition: all .2s; margin-top: 2px;
    }
    .Linus-ci-remove:hover { background: #fff0f2; color: #c0152a; }

    /* Move to cart */
    .Linus-move-btn {
      margin-top: 8px; background: none; border: 1.5px solid #c0152a;
      color: #c0152a; padding: 5px 14px; border-radius: 4px; font-size: 11.5px;
      font-family: 'Jost', sans-serif; font-weight: 700; letter-spacing: .8px;
      cursor: pointer; transition: all .2s;
    }
    .Linus-move-btn:hover { background: #c0152a; color: #fff; }

    /* Footer */
    .Linus-panel-footer {
      padding: 16px 22px; border-top: 1px solid #f0d8dc;
      background: #fff; flex-shrink: 0;
    }
    .Linus-panel-count { font-size: 12px; color: #7A6068; margin-bottom: 10px; }
    .Linus-panel-enquire {
      width: 100%; padding: 13px; background: #c0152a; color: #fff;
      border: none; border-radius: 4px; font-family: 'Jost', sans-serif;
      font-size: 12.5px; font-weight: 700; letter-spacing: 1px; cursor: pointer;
      transition: background .25s; margin-bottom: 8px; text-transform: uppercase;
    }
    .Linus-panel-enquire:hover { background: #9A0E20; }
    .Linus-panel-clear {
      width: 100%; padding: 9px; background: transparent; color: #7A6068;
      border: 1px solid #f0d8dc; border-radius: 4px; font-family: 'Jost', sans-serif;
      font-size: 12px; cursor: pointer; transition: all .2s;
    }
    .Linus-panel-clear:hover { background: #fff0f2; color: #c0152a; border-color: #c0152a; }

    /* Toast */
    #LinusToast {
      position: fixed; bottom: 100px; left: 50%; transform: translateX(-50%) translateY(20px);
      background: #1A1215; color: #fff; padding: 11px 22px; border-radius: 6px;
      font-family: 'Jost', sans-serif; font-size: 13.5px; font-weight: 500;
      box-shadow: 0 6px 24px rgba(0,0,0,.25); z-index: 9999;
      opacity: 0; transition: all .3s; pointer-events: none; white-space: nowrap;
    }
    #LinusToast.show { opacity: 1; transform: translateX(-50%) translateY(0); }

    /* Override old alert-based button actions */
    .ha-item .badge { min-width: 16px; }
  `;
  document.head.appendChild(s);
})();

/* ─────────────────────────────────────────────────
   INIT on page load
───────────────────────────────────────────────── */
document.addEventListener("DOMContentLoaded", function () {
  updateBadges();

  /* Update all wishlist heart icons on product pages */
  document.querySelectorAll(".prod-wish").forEach((btn) => {
    const name =
      btn.closest(".prod-card")?.querySelector("h4")?.textContent || "";
    if (Linus_WISHLIST.find((i) => i.name === name)) {
      btn.textContent = "❤️";
    }
  });
});
