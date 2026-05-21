/* ============================================================
   Linus Jewelry — script.js
   Shared JavaScript used across ALL pages.
   ============================================================ */

/* ── HERO SLIDER (only runs if slider exists on the page) ── */
(function () {
  const slides = document.querySelectorAll(".slide");
  const dots = document.querySelectorAll(".sdot");
  if (!slides.length) return; // no slider on this page

  let curSlide = 0;

  function goSlide(n) {
    slides[curSlide].classList.remove("active");
    dots[curSlide].classList.remove("active");
    curSlide = (n + slides.length) % slides.length;
    slides[curSlide].classList.add("active");
    dots[curSlide].classList.add("active");
  }

  document
    .getElementById("slidePrev")
    .addEventListener("click", () => goSlide(curSlide - 1));
  document
    .getElementById("slideNext")
    .addEventListener("click", () => goSlide(curSlide + 1));
  dots.forEach((d) => d.addEventListener("click", () => goSlide(+d.dataset.i)));
  setInterval(() => goSlide(curSlide + 1), 5500);
})();

/* ── LIVE SEARCH ── */
(function () {
  const si = document.getElementById("srchIn");
  const sd = document.getElementById("srchDrop");
  if (!si) return;

  /* Product list used for search suggestions */
  const PRODUCTS = [
    {
      em: "",
      name: "Designer Bangle Set",
      cat: "Bracelets",
      price: "₹800–₹1,500/set",
      moq: "MOQ 30 sets",
      page: "bracelets.html",
    },
    {
      em: "",
      name: "Kundan Necklace Set",
      cat: "Necklaces",
      price: "₹2,500–₹4,200/set",
      moq: "MOQ 20 sets",
      page: "necklaces.html",
    },
    {
      em: "",
      name: "American Diamond Earrings",
      cat: "Earrings",
      price: "₹350–₹750/pair",
      moq: "MOQ 100 pairs",
      page: "women.html",
    },
    {
      em: "",
      name: "Designer Bangle Set",
      cat: "Bangles",
      price: "₹800–₹1,500/set",
      moq: "MOQ 30 sets",
      page: "women.html",
    },
    {
      em: "",
      name: "Silver Chain Collection",
      cat: "Chains",
      price: "₹600–₹1,200/pc",
      moq: "MOQ 50 pcs",
      page: "men.html",
    },
    {
      em: "",
      name: "Traditional Anklets",
      cat: "Anklets",
      price: "₹400–₹900/pair",
      moq: "MOQ 40 pairs",
      page: "women.html",
    },
    {
      em: "",
      name: "Bridal Collection Set",
      cat: "Bridal",
      price: "₹8,000–₹15,000/set",
      moq: "MOQ 10 sets",
      page: "women.html",
    },
    {
      em: "",
      name: "Fashion Jewelry Mix",
      cat: "Fashion",
      price: "₹250–₹600/pc",
      moq: "MOQ 200 pcs",
      page: "index.html",
    },
    {
      em: "",
      name: "Men's Gold Chain",
      cat: "Chains",
      price: "₹1,200–₹3,500/pc",
      moq: "MOQ 20 pcs",
      page: "men.html",
    },
    {
      em: "",
      name: "Men's Kada Bracelet",
      cat: "Bracelets",
      price: "₹600–₹1,800/pc",
      moq: "MOQ 30 pcs",
      page: "men.html",
    },
  ];

  si.addEventListener("input", function () {
    const q = this.value.toLowerCase().trim();
    if (q.length < 2) {
      sd.classList.remove("open");
      return;
    }
    const hits = PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) || p.cat.toLowerCase().includes(q),
    );
    sd.innerHTML = hits.length
      ? hits
          .map(
            (p) =>
              `<div class="sr-item" onclick="window.location='${p.page}'">
            <span class="sr-em">${p.em}</span>
            <div>
              <div class="sr-name">${p.name}</div>
              <div class="sr-meta">${p.cat} · ${p.price} · ${p.moq}</div>
            </div>
          </div>`,
          )
          .join("")
      : '<div style="padding:18px;text-align:center;color:#bba0a5;font-size:13px">No results found</div>';
    sd.classList.add("open");
  });

  document.addEventListener("click", (e) => {
    if (!si.contains(e.target) && !sd.contains(e.target))
      sd.classList.remove("open");
  });
})();

/* ── SCROLL REVEAL ── */
(function () {
  const revEls = document.querySelectorAll(".reveal");
  const ro = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("shown");
          ro.unobserve(e.target);
        }
      });
    },
    { threshold: 0.12 },
  );
  revEls.forEach((el) => ro.observe(el));
})();

/* ── FAQ ACCORDION ── */
function doFAQ(q) {
  const a = q.nextElementSibling;
  const wasOpen = a.classList.contains("open");
  document
    .querySelectorAll(".faq-a.open")
    .forEach((x) => x.classList.remove("open"));
  document
    .querySelectorAll(".faq-q.active")
    .forEach((x) => x.classList.remove("active"));
  if (!wasOpen) {
    a.classList.add("open");
    q.classList.add("active");
  }
}

/* ── CONTACT / FORM ── */
function jumpContact() {
  /* If we're on the contact page, scroll to form; otherwise navigate */
  const sec = document.getElementById("contact");
  if (sec) {
    sec.scrollIntoView({ behavior: "smooth" });
  } else {
    window.location.href = "contact.html";
  }
}

function submitForm(e) {
  e.preventDefault();
  alert(
    "Thank you! Our team will get back to you within 24 hours.\nFor urgent queries, WhatsApp us directly.",
  );
  e.target.reset();
}

/* ── LOGIN MODAL ── */
function openLogin(tab) {
  document.getElementById("loginOverlay").classList.add("open");
  document.body.style.overflow = "hidden";
  if (tab === "reg") mTab("Reg");
}

function closeLogin() {
  document.getElementById("loginOverlay").classList.remove("open");
  document.body.style.overflow = "";
}

(function () {
  const overlay = document.getElementById("loginOverlay");
  if (!overlay) return;
  overlay.addEventListener("click", function (e) {
    if (e.target === this) closeLogin();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeLogin();
  });
})();

function mTab(t) {
  ["Login", "Reg"].forEach((x) => {
    document.getElementById("mPanel" + x).classList.remove("on");
    document.getElementById("mTab" + x).classList.remove("on");
  });
  document.getElementById("mPanel" + t).classList.add("on");
  document.getElementById("mTab" + t).classList.add("on");
}

function doLogin() {
  alert("Welcome back to Linus Jewelry e-commerce Portal! 🎉");
  closeLogin();
  sessionStorage.setItem("Linus_v", "1");
}
function doRegister() {
  alert(
    "Registration received! Our team will contact you within 24 hours to complete your onboarding.",
  );
  closeLogin();
}

/* ── PRODUCT MODAL (used on product pages) ── */
function openProductModal(name, price, moq, emoji, badge, desc) {
  document.getElementById("pm-emoji").textContent = emoji;
  document.getElementById("pm-badge").textContent = badge;
  document.getElementById("pm-name").textContent = name;
  document.getElementById("pm-price").textContent = price;
  document.getElementById("pm-moq").textContent = "📦 " + moq;
  document.getElementById("pm-desc").textContent = desc;
  document.getElementById("productModal").classList.add("open");
  document.body.style.overflow = "hidden";
}

function closeProductModal() {
  document.getElementById("productModal").classList.remove("open");
  document.body.style.overflow = "";
}

(function () {
  const overlay = document.getElementById("productModal");
  if (!overlay) return;
  overlay.addEventListener("click", function (e) {
    if (e.target === this) closeProductModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeProductModal();
  });
})();

/* ── CART COUNT (simple in-memory) ── */
let cartCount = 0;
function addToCart() {
  cartCount++;
  const badge = document.querySelector(".ha-item .badge");
  if (badge) badge.textContent = cartCount;
  closeProductModal();
  alert("Added to cart! 🛒\nYou have " + cartCount + " item(s) in your cart.");
}

/* ── SET ACTIVE NAV LINK based on current page ── */
(function () {
  const path = window.location.pathname;
  const page = path.substring(path.lastIndexOf("/") + 1) || "index.html";
  const navLinks = document.querySelectorAll(".nav-inner a");
  navLinks.forEach((link) => {
    const href = link.getAttribute("href");
    if (href === page || (page === "" && href === "index.html")) {
      link.classList.add("active");
    }
  });
})();
/* ── FEATURE MODAL ── */
function openFeatModal(icon, title, sub, bodyHTML) {
  document.getElementById("featModalIcon").textContent = icon;
  document.getElementById("featModalTitle").textContent = title;
  document.getElementById("featModalSub").textContent = sub;
  document.getElementById("featModalBody").innerHTML = bodyHTML;
  document.getElementById("featModal").classList.add("open");
  document.body.style.overflow = "hidden";
}
function closeFeatModal() {
  document.getElementById("featModal").classList.remove("open");
  document.body.style.overflow = "";
}
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeFeatModal();
});

/* ── CONTACT POPUP MODAL ── */
function openContactPopup() {
  document.getElementById("contactPopup").classList.add("open");
  document.body.style.overflow = "hidden";
}
function closeContactPopup() {
  document.getElementById("contactPopup").classList.remove("open");
  document.body.style.overflow = "";
}
function submitContactPopup(e) {
  e.preventDefault();
  closeContactPopup();
  alert("Thank you! Our team will get back to you within 24 hours. 🙏");
  e.target.reset();
}
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeContactPopup();
});
/* ── MORE AT Linus DROPDOWN ── */
function toggleMoreMenu(e) {
  e.preventDefault();
  const dropdown = document.getElementById("navMoreDropdown");
  const toggle = document.querySelector(".nav-more-toggle span");
  const isOpen = dropdown.classList.contains("open");
  dropdown.classList.toggle("open");
  if (toggle)
    toggle.textContent = isOpen ? "More at Linus ∧" : "More at Linus ∨";
}

// Close dropdown when clicking outside
document.addEventListener("click", function (e) {
  const wrap = document.querySelector(".nav-more-wrap");
  if (wrap && !wrap.contains(e.target)) {
    const dropdown = document.getElementById("navMoreDropdown");
    const toggle = document.querySelector(".nav-more-toggle span");
    if (dropdown) dropdown.classList.remove("open");
    if (toggle) toggle.textContent = "More at Linus ∧";
  }
});

/* ══════════════════════════════════════════
   LOGIN BENEFITS SYSTEM
   ── isLoggedIn() checks session storage
   ── Guest banner shows on every page
   ── Catalogue, deals, orders locked for guests
══════════════════════════════════════════ */

/* ── Check login state ── */
function isLoggedIn() {
  return sessionStorage.getItem("Linus_v") === "1";
}

/* ── Update account icon & label when logged in ── */
function updateAccountUI() {
  const accountItem = document.querySelector('.ha-item[onclick="openLogin()"]');
  if (!accountItem) return;
  if (isLoggedIn()) {
    accountItem.querySelector(".ha-icon").textContent = "✅";
    accountItem.querySelector(".ha-label").textContent = "Account";
    accountItem.setAttribute("onclick", "openDashboard()");
  }
}

/* ── Show guest banner at top of page (only once per session) ── */
function showGuestBanner() {
  if (isLoggedIn()) return;
  if (sessionStorage.getItem("Linus_banner_dismissed")) return;

  const banner = document.createElement("div");
  banner.id = "guestBanner";
  banner.innerHTML = `
    <div class="guest-banner">
      <div class="gb-content">
        <span class="gb-icon">🔐</span>
        <div class="gb-text">
          <strong>Unlock e-commerce Partner Benefits!</strong>
          <span>Login to access e-commerce catalogue, exclusive deals & order tracking</span>
        </div>
        <div class="gb-perks">
          <span class="gb-perk" onclick="downloadCatalogue()" style="cursor:pointer">📄 Full Catalogue</span>
          <span class="gb-perk" onclick="openExclusiveDeals()" style="cursor:pointer">🎁 Exclusive Deals</span>
          <span class="gb-perk" onclick="openOrderTracking()" style="cursor:pointer">📦 Order Tracking</span>
        </div>
      </div>
      <div class="gb-actions">
        <button class="gb-login-btn" onclick="openLogin()">Login / Register</button>
        <button class="gb-close-btn" onclick="dismissGuestBanner()">✕</button>
      </div>
    </div>`;
  document.body.insertBefore(banner, document.body.firstChild);
}

function dismissGuestBanner() {
  const b = document.getElementById("guestBanner");
  if (b) b.remove();
  sessionStorage.setItem("Linus_banner_dismissed", "1");
}

/* ── Catalogue download — locked for guests ── */
function downloadCatalogue() {
  if (!isLoggedIn()) {
    showLockedPopup(
      "📄 Catalogue Locked",
      "Login or register as a e-commerce partner to download the full e-commerce catalogue.",
      "Get Full Catalogue",
    );
    return;
  }
  window.open("Linus-catalogue.pdf");
}

/* ── Order tracking — locked for guests ── */
function openOrderTracking() {
  if (!isLoggedIn()) {
    showLockedPopup(
      "📦 Order Tracking",
      "Login to your e-commerce account to track your orders and view order history.",
      "Login to Track Orders",
    );
    return;
  }
  showDashboard("orders");
}

/* ── Exclusive deals — locked for guests ── */
function openExclusiveDeals() {
  if (!isLoggedIn()) {
    showLockedPopup(
      "🎁 Exclusive Deals",
      "Login to unlock member-only deals, volume discounts and early access to new arrivals.",
      "Unlock Deals",
    );
    return;
  }
  showDashboard("deals");
}

/* ── Locked feature popup ── */
function showLockedPopup(title, message, btnText) {
  const existing = document.getElementById("lockedPopup");
  if (existing) existing.remove();

  const popup = document.createElement("div");
  popup.id = "lockedPopup";
  popup.className = "locked-popup-overlay";
  popup.innerHTML = `
    <div class="locked-popup" onclick="event.stopPropagation()">
      <button class="locked-popup-close" onclick="document.getElementById('lockedPopup').remove()">×</button>
      <div class="lp-lock">🔒</div>
      <h3>${title}</h3>
      <p>${message}</p>
      <div class="lp-perks">
        <div class="lp-perk"><span>📄</span> Full e-commerce catalogue</div>
        <div class="lp-perk"><span>🎁</span> Exclusive member deals</div>
        <div class="lp-perk"><span>📦</span> Order history & tracking</div>
        <div class="lp-perk"><span>💰</span> Special e-commerce pricing</div>
      </div>
      <button class="lp-btn" onclick="document.getElementById('lockedPopup').remove(); openLogin();">${btnText} →</button>
      <button class="lp-ghost" onclick="document.getElementById('lockedPopup').remove()">Continue as Guest</button>
    </div>`;
  popup.addEventListener("click", () => popup.remove());
  document.body.appendChild(popup);
}

/* ── Member dashboard popup (shown after login) ── */
function openDashboard(tab) {
  showDashboard(tab || "welcome");
}

function showDashboard(tab) {
  const existing = document.getElementById("memberDashboard");
  if (existing) existing.remove();

  const orders = [
    {
      id: "Linus-2025-001",
      date: "15 Mar 2025",
      items: "Kundan Necklace Set x20",
      status: "Delivered",
      color: "#2e7d32",
    },
    {
      id: "Linus-2025-002",
      date: "22 Mar 2025",
      items: "Bangle Set x30",
      status: "In Transit",
      color: "#e65100",
    },
    {
      id: "Linus-2025-003",
      date: "28 Mar 2025",
      items: "Gold Chain x20",
      status: "Processing",
      color: "#1565c0",
    },
  ];

  const deals = [
    {
      title: "🎁 Festival Special",
      desc: "Extra 12% off on Bridal Sets",
      code: "FEST12",
      exp: "30 Apr 2025",
    },
    {
      title: "📿 Necklace Bonanza",
      desc: "Buy 50+ necklaces, get 8% off",
      code: "NECK8",
      exp: "15 Apr 2025",
    },
    {
      title: "⚡ Flash Deal",
      desc: "Free shipping on next 3 orders",
      code: "SHIP3",
      exp: "10 Apr 2025",
    },
  ];

  const dash = document.createElement("div");
  dash.id = "memberDashboard";
  dash.className = "member-dash-overlay";
  dash.innerHTML = `
    <div class="member-dash" onclick="event.stopPropagation()">
      <button class="member-dash-close" onclick="document.getElementById('memberDashboard').remove()">×</button>
      <div class="md-header">
        <div class="md-welcome">
          <span class="md-avatar">👤</span>
          <div>
            <div class="md-name">Welcome back, Partner!</div>
            <div class="md-badge">⭐ Linus e-commerce Partner</div>
          </div>
        </div>
        <div class="md-tabs">
          <button class="md-tab ${tab === "welcome" || tab === "deals" ? "" : "active"}" id="tabOrders" onclick="switchDashTab('orders')">📦 Orders</button>
          <button class="md-tab ${tab === "deals" ? "active" : ""}" id="tabDeals"  onclick="switchDashTab('deals')">🎁 Deals</button>
          <button class="md-tab" id="tabCat"    onclick="switchDashTab('cat')">📄 Catalogue</button>
        </div>
      </div>

      <!-- Orders Tab -->
      <div class="md-panel" id="dashOrders">
        <h4>Your Recent Orders</h4>
        ${orders
          .map(
            (o) => `
          <div class="md-order">
            <div class="md-order-info">
              <strong>${o.id}</strong>
              <span>${o.items}</span>
              <span style="color:#999;font-size:11px">${o.date}</span>
            </div>
            <span class="md-order-status" style="background:${o.color}20;color:${o.color}">${o.status}</span>
          </div>`,
          )
          .join("")}
        <p style="font-size:12px;color:#999;margin-top:12px;text-align:center">These are sample orders. Connect your backend to show real orders.</p>
      </div>

      <!-- Deals Tab -->
      <div class="md-panel" id="dashDeals" style="display:none">
        <h4>Your Exclusive Deals</h4>
        ${deals
          .map(
            (d) => `
          <div class="md-deal">
            <div class="md-deal-info">
              <strong>${d.title}</strong>
              <span>${d.desc}</span>
              <span style="color:#999;font-size:11px">Expires: ${d.exp}</span>
            </div>
            <div class="md-deal-code" onclick="copyCode('${d.code}')">${d.code} 📋</div>
          </div>`,
          )
          .join("")}
      </div>

      <!-- Catalogue Tab -->
      <div class="md-panel" id="dashCat" style="display:none">
        <h4>Your Exclusive Catalogue</h4>
        <div class="md-cat-box">
          <div class="md-cat-icon">📄</div>
          <div class="md-cat-info">
            <strong>Linus Jewelry e-commerce Catalogue 2025</strong>
            <span>150+ pages · All categories · Prices & MOQ included</span>
          </div>
          <a href="Linus-catalogue.pdf" download="Linus-Jewelry-e-commerce-Catalogue-2025.pdf" class="md-cat-btn">⬇ Download</a>
        </div>
        <p style="font-size:12px;color:#999;margin-top:14px;text-align:center">More exclusive catalogues unlocked as you order more.</p>
      </div>

      <div class="md-footer">
        <button onclick="doLogout()" class="md-logout">Logout</button>
      </div>
    </div>`;
  dash.addEventListener("click", () => dash.remove());
  document.body.appendChild(dash);

  // Set correct active tab
  if (tab === "deals") switchDashTab("deals");
  else if (tab === "cat") switchDashTab("cat");
  else switchDashTab("orders");
}

function switchDashTab(tab) {
  ["Orders", "Deals", "Cat"].forEach((t) => {
    const panel = document.getElementById("dash" + t);
    const btn = document.getElementById("tab" + t);
    if (panel) panel.style.display = "none";
    if (btn) btn.classList.remove("active");
  });
  const p = document.getElementById(
    "dash" + tab.charAt(0).toUpperCase() + tab.slice(1),
  );
  const b = document.getElementById(
    "tab" + tab.charAt(0).toUpperCase() + tab.slice(1),
  );
  if (p) p.style.display = "block";
  if (b) b.classList.add("active");
}

function copyCode(code) {
  navigator.clipboard
    .writeText(code)
    .then(() => alert('Coupon code "' + code + '" copied! 🎉'));
}

function doLogout() {
  sessionStorage.removeItem("Linus_v");
  sessionStorage.removeItem("Linus_banner_dismissed");
  document.getElementById("memberDashboard")?.remove();
  location.reload();
}

/* ── Override doLogin to trigger UI updates ── */
const _origDoLogin = doLogin;
function doLogin() {
  sessionStorage.setItem("Linus_v", "1");
  closeLogin();
  dismissGuestBanner();
  updateAccountUI();
  // Show welcome dashboard
  setTimeout(() => showDashboard("welcome"), 300);
}

/* ══════════════════════════════════════════
   LIVE GOLD RATE BAR
   Uses metals.live (free, no API key) for XAU/USD
   Converts to INR using open.er-api.com (free, no key)
   Falls back to last known values if fetch fails
══════════════════════════════════════════ */
(function () {
  /* Fallback values (shown instantly while fetching) */
  const FALLBACK = { usd24: 88.2, usd22: 80.85, inr24: 7340, inr22: 6729 };

  /* Store last change direction for flicker animation */
  let lastUSD = null,
    lastINR = null;

  function fmtINR(v) {
    return (
      "₹ " + v.toLocaleString("en-IN", { maximumFractionDigits: 0 }) + "/g"
    );
  }
  function fmtUSD(v) {
    return "$ " + v.toFixed(2) + "/g";
  }

  function changeClass(current, previous) {
    if (previous === null) return "up";
    return current >= previous ? "up" : "dn";
  }

  function changeTxt(current, previous, divisor) {
    if (previous === null) return "";
    const pct = (((current - previous) / previous) * 100).toFixed(1);
    const sign = pct >= 0 ? "▲ +" : "▼ ";
    return sign + Math.abs(pct) + "%";
  }

  function buildTickerHTML(d) {
    const u24cls = changeClass(d.usd24, lastUSD);
    const u22cls = changeClass(d.usd22, lastUSD ? lastUSD * (22 / 24) : null);
    const i24cls = changeClass(d.inr24, lastINR);
    const i22cls = changeClass(d.inr22, lastINR ? lastINR * (22 / 24) : null);

    const u24pct = changeTxt(d.usd24, lastUSD, 1);
    const i24pct = changeTxt(d.inr24, lastINR, 1);

    return `
      <div class="gr-item">
        <span class="gr-flag">🇮🇳</span>
        <span class="gr-karat">24K</span>
        <span class="gr-price">${fmtINR(d.inr24)}</span>
        <span class="gr-change ${i24cls}">${i24cls === "up" ? "▲" : "▼"} ${i24pct || "—"}</span>
      </div>
      <div class="gr-item">
        <span class="gr-flag">🇮🇳</span>
        <span class="gr-karat">22K</span>
        <span class="gr-price">${fmtINR(d.inr22)}</span>
        <span class="gr-change ${i22cls}">${i22cls === "up" ? "▲" : "▼"} ${i24pct || "—"}</span>
      </div>
      <div class="gr-divider">|</div>
      <div class="gr-item">
        <span class="gr-flag">🇺🇸</span>
        <span class="gr-karat">24K</span>
        <span class="gr-price">${fmtUSD(d.usd24)}</span>
        <span class="gr-change ${u24cls}">${u24cls === "up" ? "▲" : "▼"} ${u24pct || "—"}</span>
      </div>
      <div class="gr-item">
        <span class="gr-flag">🇺🇸</span>
        <span class="gr-karat">22K</span>
        <span class="gr-price">${fmtUSD(d.usd22)}</span>
        <span class="gr-change ${u22cls}">${u22cls === "up" ? "▼" : "▲"} ${u24pct || "—"}</span>
      </div>
      <div class="gr-divider">|</div>
      <div class="gr-item">
        <span class="gr-flag">🇮🇳</span>
        <span class="gr-karat">24K</span>
        <span class="gr-price">${fmtINR(d.inr24)}</span>
        <span class="gr-change ${i24cls}">${i24cls === "up" ? "▲" : "▼"} ${i24pct || "—"}</span>
      </div>
      <div class="gr-divider">|</div>
      <div class="gr-item">
        <span class="gr-flag">🇺🇸</span>
        <span class="gr-karat">24K</span>
        <span class="gr-price">${fmtUSD(d.usd24)}</span>
        <span class="gr-change ${u24cls}">${u24cls === "up" ? "▲" : "▼"} ${u24pct || "—"}</span>
      </div>`;
  }

  function updateBar(d) {
    const ticker = document.querySelector(".gr-ticker");
    if (!ticker) return;
    ticker.innerHTML = buildTickerHTML(d);
    lastUSD = d.usd24;
    lastINR = d.inr24;

    /* Flash the label to show it's live */
    const label = document.querySelector(".gr-label");
    if (label) {
      label.textContent = "🟢 Live Gold Rate";
      label.title = "Updated: " + new Date().toLocaleTimeString("en-IN");
    }
  }

  async function fetchLiveRates() {
    try {
      /* Step 1: Get XAU/USD spot price (troy oz → grams: 1 troy oz = 31.1035 g) */
      /* Using metals-api via allorigins proxy (free, no key) */
      const metalRes = await fetch("https://api.metals.live/v1/spot/gold", {
        signal: AbortSignal.timeout(6000),
      });
      const metalData = await metalRes.json();

      /* metals.live returns [{gold: price_per_troy_oz_in_USD}] */
      const pricePerOz =
        metalData[0]?.gold || metalData?.gold || metalData?.price;
      if (!pricePerOz) throw new Error("No gold price");

      const usd24PerG = pricePerOz / 31.1035;
      const usd22PerG = usd24PerG * (22 / 24);

      /* Step 2: Get USD→INR exchange rate */
      const fxRes = await fetch("https://open.er-api.com/v6/latest/USD", {
        signal: AbortSignal.timeout(6000),
      });
      const fxData = await fxRes.json();
      const usdToINR = fxData?.rates?.INR || 84.0;

      const inr24PerG = usd24PerG * usdToINR;
      const inr22PerG = usd22PerG * usdToINR;

      updateBar({
        usd24: Math.round(usd24PerG * 100) / 100,
        usd22: Math.round(usd22PerG * 100) / 100,
        inr24: Math.round(inr24PerG),
        inr22: Math.round(inr22PerG),
      });
    } catch (err) {
      console.warn(
        "Linus Gold Rate: Live fetch failed, using fallback.",
        err.message,
      );
      /* Show fallback but keep label neutral */
      const label = document.querySelector(".gr-label");
      if (label) label.textContent = "🪙 Today's Gold Rate";
    }
  }

  /* On page load: show fallback instantly, then fetch live */
  document.addEventListener("DOMContentLoaded", function () {
    fetchLiveRates();
    /* Refresh every 5 minutes */
    setInterval(fetchLiveRates, 5 * 60 * 1000);
  });
})();

/* ── Run on every page load ── */
document.addEventListener("DOMContentLoaded", function () {
  updateAccountUI();
  // Show guest banner after 2 seconds if not logged in
  setTimeout(showGuestBanner, 2000);
});
/* ══════════════════════════════════════════════════════════════
   WISHLIST & CART  — Full working system
   Replaces the old alert('Coming Soon!') buttons.
   Works across all pages without any HTML changes.
══════════════════════════════════════════════════════════════ */

/* ── STATE ── */
var Linus_CART = JSON.parse(sessionStorage.getItem("Linus_cart") || "[]");
var Linus_WISHLIST = JSON.parse(
  sessionStorage.getItem("Linus_wishlist") || "[]",
);

function LinusSave() {
  sessionStorage.setItem("Linus_cart", JSON.stringify(Linus_CART));
  sessionStorage.setItem("Linus_wishlist", JSON.stringify(Linus_WISHLIST));
}

/* ── BADGE UPDATE ── */
function LinusUpdateBadges() {
  var cartTotal = Linus_CART.reduce(function (s, i) {
    return s + i.qty;
  }, 0);
  document.querySelectorAll("#cartCount").forEach(function (b) {
    b.textContent = cartTotal;
  });
  document.querySelectorAll("#wishCount").forEach(function (b) {
    b.textContent = Linus_WISHLIST.length;
  });

  /* Also patch any static badges that still show hard-coded numbers */
  var allBadges = document.querySelectorAll(".ha-item .badge");
  allBadges.forEach(function (badge) {
    var item = badge.closest(".ha-item");
    if (!item) return;
    var label = item.querySelector(".ha-label");
    if (!label) return;
    if (label.textContent.trim() === "Wishlist") {
      badge.id = "wishCount";
      badge.textContent = Linus_WISHLIST.length;
    }
    if (label.textContent.trim() === "Cart") {
      badge.id = "cartCount";
      badge.textContent = cartTotal;
    }
  });
}

/* ── PATCH HEADER BUTTONS on DOM ready ── */
document.addEventListener("DOMContentLoaded", function () {
  LinusUpdateBadges();

  /* Fix Stores button — Vercel is case-sensitive; file is Stores.html */
  document.querySelectorAll(".ha-item").forEach(function (item) {
    var icon = item.querySelector(".ha-icon");
    var label = item.querySelector(".ha-label");
    if (!icon || !label) return;

    if (label.textContent.trim() === "Stores") {
      item.setAttribute("onclick", "window.location='Stores.html'");
    }
    if (label.textContent.trim() === "Wishlist") {
      item.setAttribute("onclick", "openWishlist()");
    }
    if (label.textContent.trim() === "Cart") {
      item.setAttribute("onclick", "openCart()");
    }
  });
});

/* ─────────────────────────
   CART FUNCTIONS
───────────────────────── */
function addToCart(name, price, emoji, moq) {
  name = name || "Selected Item";
  price = price || "Price on request";
  emoji = emoji || "💎";
  moq = moq || "";
  var existing = Linus_CART.find(function (i) {
    return i.name === name;
  });
  if (existing) {
    existing.qty++;
  } else {
    Linus_CART.push({
      id: Date.now(),
      name: name,
      price: price,
      emoji: emoji,
      moq: moq,
      qty: 1,
    });
  }
  LinusSave();
  LinusUpdateBadges();
  LinusToast("🛒 Added to cart: " + name);
  if (document.getElementById("LinusCartBody")) LinusRenderCart();
}

function LinusRemoveCart(id) {
  Linus_CART = Linus_CART.filter(function (i) {
    return i.id !== id;
  });
  LinusSave();
  LinusUpdateBadges();
  LinusRenderCart();
}

function LinusChangeQty(id, d) {
  var item = Linus_CART.find(function (i) {
    return i.id === id;
  });
  if (item) {
    item.qty = Math.max(1, item.qty + d);
  }
  LinusSave();
  LinusUpdateBadges();
  LinusRenderCart();
}

function LinusClearCart() {
  Linus_CART = [];
  LinusSave();
  LinusUpdateBadges();
  LinusRenderCart();
}

function openCart() {
  LinusEnsureCartPanel();
  LinusRenderCart();
  document.getElementById("LinusCartPanel").classList.add("open");
  document.getElementById("LinusOverlay").classList.add("open");
  document.body.style.overflow = "hidden";
}

function closeCart() {
  var p = document.getElementById("LinusCartPanel");
  var o = document.getElementById("LinusOverlay");
  if (p) p.classList.remove("open");
  LinusMaybeCloseOverlay();
  document.body.style.overflow = "";
}

function LinusRenderCart() {
  var body = document.getElementById("LinusCartBody");
  var foot = document.getElementById("LinusCartFoot");
  if (!body) return;
  if (Linus_CART.length === 0) {
    body.innerHTML =
      '<div class="Linus-empty"><span>🛒</span><p>Your cart is empty</p><small>Add products to enquire about them.</small></div>';
    if (foot) foot.style.display = "none";
    return;
  }
  body.innerHTML = Linus_CART.map(function (item) {
    return (
      '<div class="Linus-item">' +
      '<div class="Linus-item-em">' +
      item.emoji +
      "</div>" +
      '<div class="Linus-item-info">' +
      '<div class="Linus-item-name">' +
      item.name +
      "</div>" +
      '<div class="Linus-item-price">' +
      item.price +
      "</div>" +
      (item.moq ? '<div class="Linus-item-moq">' + item.moq + "</div>" : "") +
      '<div class="Linus-item-qty">' +
      '<button onclick="LinusChangeQty(' +
      item.id +
      ',-1)">−</button>' +
      "<span>" +
      item.qty +
      "</span>" +
      '<button onclick="LinusChangeQty(' +
      item.id +
      ',1)">+</button>' +
      "</div></div>" +
      '<button class="Linus-item-rm" onclick="LinusRemoveCart(' +
      item.id +
      ')">✕</button>' +
      "</div>"
    );
  }).join("");
  if (foot) {
    foot.style.display = "block";
    var cnt = document.getElementById("LinusCartCnt");
    if (cnt)
      cnt.textContent =
        Linus_CART.reduce(function (s, i) {
          return s + i.qty;
        }, 0) + " item(s) in cart";
  }
}

function LinusEnquireCart() {
  if (!Linus_CART.length) return;
  var lines = Linus_CART.map(function (i) {
    return i.name + " (Qty: " + i.qty + ")";
  }).join("%0A");
  var msg =
    "Hello Linus Jewelry!%0AI would like to enquire about:%0A%0A" +
    lines +
    "%0A%0APlease share pricing and availability. Thank you!";
  window.open("https://wa.me/919876543210?text=" + msg);
}

/* ─────────────────────────
   WISHLIST FUNCTIONS
───────────────────────── */
function addToWishlist(name, price, emoji, moq) {
  name = name || "Selected Item";
  price = price || "Price on request";
  emoji = emoji || "💎";
  moq = moq || "";
  if (
    Linus_WISHLIST.find(function (i) {
      return i.name === name;
    })
  ) {
    LinusToast("Already in wishlist: " + name);
    return;
  }
  Linus_WISHLIST.push({
    id: Date.now(),
    name: name,
    price: price,
    emoji: emoji,
    moq: moq,
  });
  LinusSave();
  LinusUpdateBadges();
  LinusToast("🤍 Saved to wishlist: " + name);
  if (document.getElementById("LinusWishBody")) LinusRenderWish();
}

function LinusRemoveWish(id) {
  Linus_WISHLIST = Linus_WISHLIST.filter(function (i) {
    return i.id !== id;
  });
  LinusSave();
  LinusUpdateBadges();
  LinusRenderWish();
}

function LinusMoveToCart(id) {
  var item = Linus_WISHLIST.find(function (i) {
    return i.id === id;
  });
  if (!item) return;
  LinusRemoveWish(id);
  addToCart(item.name, item.price, item.emoji, item.moq);
  closeWishlist();
  openCart();
}

function openWishlist() {
  LinusEnsureWishPanel();
  LinusRenderWish();
  document.getElementById("LinusWishPanel").classList.add("open");
  document.getElementById("LinusOverlay").classList.add("open");
  document.body.style.overflow = "hidden";
}

function closeWishlist() {
  var p = document.getElementById("LinusWishPanel");
  if (p) p.classList.remove("open");
  LinusMaybeCloseOverlay();
  document.body.style.overflow = "";
}

function LinusRenderWish() {
  var body = document.getElementById("LinusWishBody");
  if (!body) return;
  if (Linus_WISHLIST.length === 0) {
    body.innerHTML =
      '<div class="Linus-empty"><span>🤍</span><p>Your wishlist is empty</p><small>Save products you love to revisit later.</small></div>';
    return;
  }
  body.innerHTML = Linus_WISHLIST.map(function (item) {
    return (
      '<div class="Linus-item">' +
      '<div class="Linus-item-em">' +
      item.emoji +
      "</div>" +
      '<div class="Linus-item-info">' +
      '<div class="Linus-item-name">' +
      item.name +
      "</div>" +
      '<div class="Linus-item-price">' +
      item.price +
      "</div>" +
      (item.moq ? '<div class="Linus-item-moq">' + item.moq + "</div>" : "") +
      '<button class="Linus-move-btn" onclick="LinusMoveToCart(' +
      item.id +
      ')">Move to Cart →</button>' +
      "</div>" +
      '<button class="Linus-item-rm" onclick="LinusRemoveWish(' +
      item.id +
      ')">✕</button>' +
      "</div>"
    );
  }).join("");
}

/* ─────────────────────────
   PANEL DOM BUILDERS
───────────────────────── */
function LinusEnsureOverlay() {
  if (document.getElementById("LinusOverlay")) return;
  var o = document.createElement("div");
  o.id = "LinusOverlay";
  o.className = "Linus-overlay";
  o.onclick = function () {
    closeCart();
    closeWishlist();
  };
  document.body.appendChild(o);
}

function LinusMaybeCloseOverlay() {
  var cartOpen = document
    .getElementById("LinusCartPanel")
    ?.classList.contains("open");
  var wishOpen = document
    .getElementById("LinusWishPanel")
    ?.classList.contains("open");
  if (!cartOpen && !wishOpen) {
    var o = document.getElementById("LinusOverlay");
    if (o) o.classList.remove("open");
  }
}

function LinusEnsureCartPanel() {
  LinusEnsureOverlay();
  if (document.getElementById("LinusCartPanel")) return;
  var p = document.createElement("div");
  p.id = "LinusCartPanel";
  p.className = "Linus-panel";
  p.innerHTML =
    "" +
    '<div class="Linus-panel-hd"><h3>🛒 Your Cart</h3><button onclick="closeCart()">✕</button></div>' +
    '<div class="Linus-panel-bd" id="LinusCartBody"></div>' +
    '<div class="Linus-panel-ft" id="LinusCartFoot" style="display:none">' +
    '  <div id="LinusCartCnt" class="Linus-cnt"></div>' +
    '  <button class="Linus-enquire-btn" onclick="LinusEnquireCart()">💬 Enquire via WhatsApp</button>' +
    '  <button class="Linus-clear-btn" onclick="LinusClearCart()">Clear Cart</button>' +
    "</div>";
  document.body.appendChild(p);
}

function LinusEnsureWishPanel() {
  LinusEnsureOverlay();
  if (document.getElementById("LinusWishPanel")) return;
  var p = document.createElement("div");
  p.id = "LinusWishPanel";
  p.className = "Linus-panel Linus-wish";
  p.innerHTML =
    "" +
    '<div class="Linus-panel-hd"><h3>🤍 Wishlist</h3><button onclick="closeWishlist()">✕</button></div>' +
    '<div class="Linus-panel-bd" id="LinusWishBody"></div>';
  document.body.appendChild(p);
}

/* ─────────────────────────
   TOAST
───────────────────────── */
function LinusToast(msg) {
  var t = document.getElementById("LinusToast");
  if (!t) {
    t = document.createElement("div");
    t.id = "LinusToast";
    document.body.appendChild(t);
  }
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(t._t);
  t._t = setTimeout(function () {
    t.classList.remove("show");
  }, 2800);
}

/* ─────────────────────────
   INJECT STYLES once
───────────────────────── */
(function () {
  if (document.getElementById("LinusCWStyles")) return;
  var s = document.createElement("style");
  s.id = "LinusCWStyles";
  s.textContent = [
    ".Linus-overlay{display:none;position:fixed;inset:0;background:rgba(26,18,21,.55);backdrop-filter:blur(3px);z-index:2000}",
    ".Linus-overlay.open{display:block}",
    '.Linus-panel{position:fixed;top:0;right:-420px;width:400px;max-width:95vw;height:100vh;background:#fff;z-index:2100;display:flex;flex-direction:column;box-shadow:-8px 0 40px rgba(0,0,0,.18);transition:right .35s cubic-bezier(.4,0,.2,1);font-family:"Jost",sans-serif}',
    ".Linus-panel.open{right:0}",
    ".Linus-wish{right:-420px}",
    ".Linus-panel-hd{padding:20px 22px;border-bottom:1px solid #f0d8dc;display:flex;justify-content:space-between;align-items:center;flex-shrink:0}",
    '.Linus-panel-hd h3{font-family:"Cormorant Garamond",serif;font-size:22px;font-weight:700;color:#1A1215}',
    ".Linus-panel-hd button{width:32px;height:32px;border:none;background:#fff0f2;border-radius:50%;font-size:14px;cursor:pointer;color:#c0152a;display:flex;align-items:center;justify-content:center;transition:background .2s}",
    ".Linus-panel-hd button:hover{background:#c0152a;color:#fff}",
    ".Linus-panel-bd{flex:1;overflow-y:auto;padding:16px}",
    ".Linus-empty{text-align:center;padding:60px 20px;color:#7A6068}",
    ".Linus-empty span{font-size:56px;display:block;margin-bottom:14px;opacity:.35}",
    ".Linus-empty p{font-size:16px;font-weight:600;color:#1A1215;margin-bottom:6px}",
    ".Linus-empty small{font-size:13px}",
    ".Linus-item{display:flex;gap:12px;padding:14px 0;border-bottom:1px solid #f0d8dc;align-items:flex-start}",
    ".Linus-item:last-child{border-bottom:none}",
    ".Linus-item-em{width:54px;height:54px;background:#fff5f6;border-radius:8px;display:flex;align-items:center;justify-content:center;font-size:26px;flex-shrink:0;border:1px solid #f0d8dc}",
    ".Linus-item-info{flex:1;min-width:0}",
    ".Linus-item-name{font-size:13.5px;font-weight:700;color:#1A1215;line-height:1.35;margin-bottom:3px}",
    ".Linus-item-price{font-size:13px;color:#c0152a;font-weight:600;margin-bottom:2px}",
    ".Linus-item-moq{font-size:11px;color:#7A6068;margin-bottom:6px}",
    ".Linus-item-qty{display:flex;align-items:center;gap:8px;margin-top:6px}",
    ".Linus-item-qty button{width:26px;height:26px;border:1.5px solid #f0d8dc;background:#fff;border-radius:4px;font-size:16px;cursor:pointer;color:#c0152a;line-height:1;display:flex;align-items:center;justify-content:center;transition:all .2s}",
    ".Linus-item-qty button:hover{background:#c0152a;color:#fff;border-color:#c0152a}",
    ".Linus-item-qty span{font-size:14px;font-weight:700;color:#1A1215;min-width:18px;text-align:center}",
    ".Linus-item-rm{width:26px;height:26px;border:none;background:transparent;color:#bba0a5;font-size:13px;cursor:pointer;flex-shrink:0;border-radius:50%;transition:all .2s;display:flex;align-items:center;justify-content:center;margin-top:2px}",
    ".Linus-item-rm:hover{background:#fff0f2;color:#c0152a}",
    '.Linus-move-btn{margin-top:8px;background:none;border:1.5px solid #c0152a;color:#c0152a;padding:5px 14px;border-radius:4px;font-size:11.5px;font-family:"Jost",sans-serif;font-weight:700;letter-spacing:.8px;cursor:pointer;transition:all .2s}',
    ".Linus-move-btn:hover{background:#c0152a;color:#fff}",
    ".Linus-panel-ft{padding:16px 22px;border-top:1px solid #f0d8dc;flex-shrink:0}",
    ".Linus-cnt{font-size:12px;color:#7A6068;margin-bottom:10px}",
    '.Linus-enquire-btn{width:100%;padding:13px;background:#c0152a;color:#fff;border:none;border-radius:4px;font-family:"Jost",sans-serif;font-size:12.5px;font-weight:700;letter-spacing:1px;cursor:pointer;transition:background .25s;margin-bottom:8px;text-transform:uppercase}',
    ".Linus-enquire-btn:hover{background:#9A0E20}",
    '.Linus-clear-btn{width:100%;padding:9px;background:transparent;color:#7A6068;border:1px solid #f0d8dc;border-radius:4px;font-family:"Jost",sans-serif;font-size:12px;cursor:pointer;transition:all .2s}',
    ".Linus-clear-btn:hover{background:#fff0f2;color:#c0152a;border-color:#c0152a}",
    '#LinusToast{position:fixed;bottom:100px;left:50%;transform:translateX(-50%) translateY(20px);background:#1A1215;color:#fff;padding:11px 22px;border-radius:6px;font-family:"Jost",sans-serif;font-size:13.5px;font-weight:500;box-shadow:0 6px 24px rgba(0,0,0,.25);z-index:9999;opacity:0;transition:all .3s;pointer-events:none;white-space:nowrap}',
    "#LinusToast.show{opacity:1;transform:translateX(-50%) translateY(0)}",
  ].join("");
  document.head.appendChild(s);
})();
