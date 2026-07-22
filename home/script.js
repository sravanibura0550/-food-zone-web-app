/* ============================================
   FOODZONE ULTRA PREMIUM — script.js
   Full featured JavaScript
============================================ */

"use strict";


// ===================== DOM READY =====================
document.addEventListener("DOMContentLoaded", () => {

  // === PROGRESS BAR ===
  const progressBar = document.getElementById("progressBar");
  window.addEventListener("scroll", () => {
    const scrollTop = document.documentElement.scrollTop;
    const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const progress = scrollTop / scrollHeight * 100;
    if (progressBar) progressBar.style.width = progress + "%";
  });

  // === BACK TO TOP ===
  const backToTop = document.getElementById("backToTop");
  window.addEventListener("scroll", () => {
    if (!backToTop) return;
    if (window.scrollY > 400) {
      backToTop.classList.add("show");
    } else {
      backToTop.classList.remove("show");
    }
  });
  if (backToTop) {
    backToTop.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  // === NAVBAR SCROLL EFFECT ===
  const navbar = document.querySelector(".navbar");
  window.addEventListener("scroll", () => {
    if (!navbar) return;
    if (window.scrollY > 80) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }
  });

  // === DARK MODE ===
  const themeBtn = document.getElementById("themeBtn");
  const savedTheme = localStorage.getItem("foodzone-theme");
  if (savedTheme === "dark") {
    document.body.classList.add("dark");
    if (themeBtn) themeBtn.innerHTML = '<i class="fa-solid fa-sun"></i>';
  }
  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      document.body.classList.toggle("dark");
      const isDark = document.body.classList.contains("dark");
      localStorage.setItem("foodzone-theme", isDark ? "dark" : "light");
      themeBtn.innerHTML = isDark
        ? '<i class="fa-solid fa-sun"></i>'
        : '<i class="fa-solid fa-moon"></i>';
      premiumToast(isDark ? "🌙 Dark Mode On" : "☀️ Light Mode On");
    });
  }

  // === MOBILE MENU ===
  const mobileMenuBtn = document.getElementById("mobileMenuBtn");
  const navLinks = document.getElementById("navLinks");
  if (mobileMenuBtn && navLinks) {
    mobileMenuBtn.addEventListener("click", () => {
      navLinks.classList.toggle("mobile-open");
      mobileMenuBtn.innerHTML = navLinks.classList.contains("mobile-open")
        ? '<i class="fa-solid fa-xmark"></i>'
        : '<i class="fa-solid fa-bars"></i>';
    });
    // Close on nav link click
    navLinks.querySelectorAll(".nav-link").forEach(link => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("mobile-open");
        mobileMenuBtn.innerHTML = '<i class="fa-solid fa-bars"></i>';
      });
    });
  }

  // === NAV ACTIVE ON SCROLL ===
  const sections = document.querySelectorAll("section[id]");
  const navLinkItems = document.querySelectorAll(".nav-link");
  window.addEventListener("scroll", () => {
    let current = "";
    sections.forEach(section => {
      if (window.scrollY >= section.offsetTop - 200) {
        current = section.getAttribute("id");
      }
    });
    navLinkItems.forEach(link => {
      link.classList.remove("active");
      const href = link.getAttribute("href");
      if (href && current && href.includes(current)) {
        link.classList.add("active");
      }
    });
  });

  // === HERO BUTTONS ===
  const orderNowBtn = document.getElementById("orderNowBtn");
  const exploreBtn = document.getElementById("exploreBtn");
  if (orderNowBtn) {
    orderNowBtn.addEventListener("click", () => {
      const cartSidebar = document.getElementById("cartSidebar");
      if (cartSidebar) openCart();
      premiumToast("🛒 Ready to order? Add items to cart!");
    });
  }
  if (exploreBtn) {
    exploreBtn.addEventListener("click", () => {
      const target = document.getElementById("categories");
      if (target) target.scrollIntoView({ behavior: "smooth" });
    });
  }

  // === SEARCH ===
  const searchInput = document.getElementById("searchInput");
  const searchBtn = document.getElementById("searchBtn");

  function performSearch() {
    if (!searchInput) return;
    const query = searchInput.value.toLowerCase().trim();
    if (!query) { premiumToast("🔍 Enter something to search!"); return; }

    const trendingSection = document.querySelector(".trending-section");
    if (trendingSection) {
      trendingSection.scrollIntoView({ behavior: "smooth" });
    }

    const foodCards = document.querySelectorAll(".food-card");
    let found = 0;
    foodCards.forEach(card => {
      const title = card.querySelector("h3")?.innerText.toLowerCase() || "";
      const desc = card.querySelector(".food-desc")?.innerText.toLowerCase() || "";
      const match = title.includes(query) || desc.includes(query);
      card.style.display = match ? "block" : "none";
      if (match) {
        found++;
        card.style.animation = "none";
        card.offsetHeight; // reflow
        card.style.animation = "revealUp 0.5s ease both";
      }
    });
    premiumToast(found > 0 ? `🍽 Found ${found} item(s) for "${query}"` : `😕 No results for "${query}"`);
  }

  if (searchBtn) searchBtn.addEventListener("click", performSearch);
  if (searchInput) {
    searchInput.addEventListener("keydown", e => {
      if (e.key === "Enter") performSearch();
    });
  }

  // Keyboard shortcut
  document.addEventListener("keydown", e => {
    if (e.key === "/" && document.activeElement !== searchInput) {
      e.preventDefault();
      if (searchInput) {
        searchInput.focus();
        premiumToast("🔍 Search Activated");
      }
    }
  });

  // === FOOD FILTER ===
  const filterBtns = document.querySelectorAll(".filter-btn");
  const filterEmpty = document.getElementById("filterEmpty");
  filterBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      filterBtns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      const filter = btn.getAttribute("data-filter");
      const foodCards = document.querySelectorAll(".food-card");
      let visible = 0;
      foodCards.forEach(card => {
        const cat = card.getAttribute("data-cat") || "";
        const match = filter === "all" || cat === filter;
        card.style.display = match ? "block" : "none";
        if (match) visible++;
      });
      // Reset search input
      if (searchInput) searchInput.value = "";
      if (filterEmpty) filterEmpty.style.display = visible === 0 ? "block" : "none";
    });
  });

  // === CATEGORY CARDS FILTER LINK ===
  document.querySelectorAll(".category-card").forEach(card => {
    card.addEventListener("click", () => {
      const cat = card.getAttribute("data-category");
      const filterSection = document.querySelector(".food-filter-section");
      if (filterSection) filterSection.scrollIntoView({ behavior: "smooth" });
      setTimeout(() => {
        const matchBtn = document.querySelector(`.filter-btn[data-filter="${cat}"]`);
        if (matchBtn) matchBtn.click();
      }, 600);
    });
  });

  // === RESTAURANT BUTTONS ===
  document.querySelectorAll(".view-menu-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const name = btn.getAttribute("data-name");
      premiumToast(`🍽 Opening ${name}...`);
    });
  });

  // === OFFER BUTTONS ===
  document.querySelectorAll(".claim-offer").forEach(btn => {
    btn.addEventListener("click", () => {
      const text = btn.innerText.trim();
      if (text === "Get Now") {
        premiumToast("🛵 Free Delivery Applied!");
      } else if (text === "Claim Offer") {
        premiumToast("🏷 Code FOOD40 Copied! Use at checkout.");
      } else {
        premiumToast("🎉 Offer Activated! Select your pizzas.");
      }
    });
  });

  // === PROMO BUTTONS ===
  document.querySelectorAll(".promo-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      premiumToast("✅ Deal Activated!");
    });
  });

  // === APP DOWNLOAD BUTTONS ===
  document.querySelectorAll(".app-download-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      premiumToast("📱 Download Starting...");
    });
  });

  // === FAQ ACCORDION ===
  document.querySelectorAll(".faq-item").forEach(item => {
    const question = item.querySelector(".faq-question");
    const answer = item.querySelector(".faq-answer");
    if (!question || !answer) return;
    answer.style.display = "none";
    question.addEventListener("click", () => {
      const isOpen = item.classList.contains("open");
      document.querySelectorAll(".faq-item").forEach(fi => {
        fi.classList.remove("open");
        const a = fi.querySelector(".faq-answer");
        if (a) a.style.display = "none";
      });
      if (!isOpen) {
        item.classList.add("open");
        answer.style.display = "block";
      }
    });
  });

  // === NEWSLETTER ===
  const subscribeBtn = document.getElementById("subscribeBtn");
  const emailInput = document.getElementById("emailInput");
  if (subscribeBtn && emailInput) {
    subscribeBtn.addEventListener("click", () => {
      const email = emailInput.value.trim();
      const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!email) {
        premiumToast("❌ Please enter your email");
      } else if (!regex.test(email)) {
        premiumToast("⚠️ Enter a valid email address");
      } else {
        emailInput.value = "";
        premiumToast("🎉 Subscribed! Welcome to FoodZone family.");
      }
    });
    emailInput.addEventListener("keydown", e => {
      if (e.key === "Enter") subscribeBtn.click();
    });
  }

  // === AI CHAT ===
  const aiChat = document.getElementById("aiChat");
  if (aiChat) {
    aiChat.addEventListener("click", () => {
      premiumToast("🤖 AI Assistant launching soon...");
    });
  }

  // === SCROLL REVEAL ===
  const revealEls = document.querySelectorAll(".reveal-card");
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.classList.add("visible");
        }, 80 * (Array.from(entry.target.parentElement?.children || []).indexOf(entry.target) % 6));
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealEls.forEach(el => revealObserver.observe(el));

  // === COUNTER ANIMATION ===
  const counters = document.querySelectorAll(".counter[data-target]");
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseInt(el.getAttribute("data-target"));
        animateCounter(el, target);
        counterObserver.unobserve(el);
      }
    });
  }, { threshold: 0.5 });
  counters.forEach(c => counterObserver.observe(c));

  function animateCounter(el, target) {
    const duration = 1800;
    const start = performance.now();
    const suffix = target >= 1000 ? (target >= 1000000 ? "M+" : "K+") : "+";
    const displayTarget = target >= 1000000 ? Math.round(target / 1000000) : target >= 1000 ? Math.round(target / 1000) : target;

    function update(timestamp) {
      const elapsed = timestamp - start;
      const progress = Math.min(elapsed / duration, 1);
      const ease = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(displayTarget * ease);
      el.textContent = current + suffix;
      if (progress < 1) requestAnimationFrame(update);
      else el.textContent = displayTarget + suffix;
    }
    requestAnimationFrame(update);
  }

  // === ORDER TRACKING ANIMATION ===
  const trackingSteps = document.querySelectorAll(".tracking-step");
  const trackingLines = document.querySelectorAll(".line-fill");
  let trackIndex = 0;
  let trackInitialized = false;

  const trackingObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !trackInitialized) {
        trackInitialized = true;
        setInterval(animateTracking, 2800);
      }
    });
  }, { threshold: 0.3 });

  const trackSection = document.querySelector(".tracking-section");
  if (trackSection) trackingObserver.observe(trackSection);

  function animateTracking() {
    trackIndex = (trackIndex + 1) % (trackingSteps.length + 1);
    if (trackIndex === 0) trackIndex = 1;

    trackingSteps.forEach((step, i) => {
      step.classList.toggle("active", i < trackIndex);
    });
    trackingLines.forEach((line, i) => {
      line.style.width = i < trackIndex - 1 ? "100%" : "0%";
    });
  }
  // Initialize tracking: steps 1 & 2 active
  if (trackingSteps.length) {
    trackingSteps[0]?.classList.add("active");
    trackingSteps[1]?.classList.add("active");
    trackIndex = 2;
    if (trackingLines[0]) trackingLines[0].style.width = "100%";
  }

});

// ===================== CART =====================
let cart = [];
try {
  cart = JSON.parse(localStorage.getItem("foodzone-cart") || "[]");
} catch { cart = []; }

const floatingCart = document.getElementById("floatingCart");
const cartSidebar = document.getElementById("cartSidebar");
const cartOverlay = document.getElementById("cartOverlay");
const closeCartBtn = document.getElementById("closeCart");
const cartItemsEl = document.getElementById("cartItems");
const cartCountEl = document.getElementById("cartCount");
const cartTotalEl = document.getElementById("cartTotal");
const cartSubtotalEl = document.getElementById("cartSubtotal");
const cartFooter = document.getElementById("cartFooter");
const cartEmpty = document.getElementById("cartEmpty");
const checkoutBtn = document.getElementById("checkoutBtn");
const clearCartBtn = document.getElementById("clearCartBtn");

function openCart() {
  if (cartSidebar) cartSidebar.classList.add("open");
  if (cartOverlay) cartOverlay.classList.add("active");
  document.body.style.overflow = "hidden";
}
function closeCart() {
  if (cartSidebar) cartSidebar.classList.remove("open");
  if (cartOverlay) cartOverlay.classList.remove("active");
  document.body.style.overflow = "";
}

if (floatingCart) floatingCart.addEventListener("click", openCart);
if (closeCartBtn) closeCartBtn.addEventListener("click", closeCart);
if (cartOverlay) cartOverlay.addEventListener("click", closeCart);

function updateCartUI() {
  if (!cartItemsEl || !cartCountEl) return;

  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);

  cartCountEl.textContent = totalItems;
  if (cartTotalEl) cartTotalEl.textContent = "₹" + total;
  if (cartSubtotalEl) cartSubtotalEl.textContent = "₹" + total;

  if (cart.length === 0) {
    if (cartEmpty) cartEmpty.style.display = "flex";
    if (cartFooter) cartFooter.style.display = "none";
    cartItemsEl.innerHTML = `
      <div class="cart-empty" id="cartEmpty">
        <div class="cart-empty-icon">🛒</div>
        <h3>Your cart is empty</h3>
        <p>Add some delicious food!</p>
      </div>
    `;
  } else {
    if (cartFooter) cartFooter.style.display = "block";
    cartItemsEl.innerHTML = "";
    cart.forEach((item, index) => {
      const div = document.createElement("div");
      div.className = "cart-item";
      div.innerHTML = `
        <div style="flex:1">
          <div class="cart-item-name">${item.name}</div>
          <div style="display:flex;align-items:center;gap:10px;margin-top:8px">
            <button class="qty-btn" data-action="dec" data-index="${index}" style="width:26px;height:26px;border:1px solid var(--border);border-radius:50%;background:transparent;cursor:pointer;font-weight:700;display:flex;align-items:center;justify-content:center;font-size:14px;color:var(--text)">−</button>
            <span style="font-weight:700;min-width:20px;text-align:center">${item.qty}</span>
            <button class="qty-btn" data-action="inc" data-index="${index}" style="width:26px;height:26px;border:1px solid var(--border);border-radius:50%;background:var(--gradient);border-color:var(--primary);cursor:pointer;font-weight:700;display:flex;align-items:center;justify-content:center;font-size:14px;color:white">+</button>
          </div>
        </div>
        <div style="display:flex;flex-direction:column;align-items:flex-end;gap:8px">
          <span class="cart-item-price">₹${item.price * item.qty}</span>
          <button class="cart-item-remove" data-index="${index}">
            <i class="fa-solid fa-trash-can"></i>
          </button>
        </div>
      `;
      cartItemsEl.appendChild(div);
    });

    // Qty buttons
    cartItemsEl.querySelectorAll(".qty-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const idx = parseInt(btn.getAttribute("data-index"));
        const action = btn.getAttribute("data-action");
        if (action === "inc") {
          cart[idx].qty++;
        } else {
          cart[idx].qty--;
          if (cart[idx].qty <= 0) cart.splice(idx, 1);
        }
        saveCart();
        updateCartUI();
      });
    });

    // Remove buttons
    cartItemsEl.querySelectorAll(".cart-item-remove").forEach(btn => {
      btn.addEventListener("click", () => {
        const idx = parseInt(btn.getAttribute("data-index"));
        const name = cart[idx].name;
        cart.splice(idx, 1);
        saveCart();
        updateCartUI();
        premiumToast(`❌ ${name} removed`);
      });
    });
  }

  // Cart count badge animation
  if (cartCountEl) {
    cartCountEl.style.transform = "scale(1.4)";
    setTimeout(() => { cartCountEl.style.transform = "scale(1)"; cartCountEl.style.transition = "transform 0.2s ease"; }, 200);
  }
}

function saveCart() {
  try {
    localStorage.setItem("foodzone-cart", JSON.stringify(cart));
  } catch {}
}

// Add to cart
document.querySelectorAll(".add-cart").forEach(btn => {
  btn.addEventListener("click", () => {
    const card = btn.closest(".food-card");
    const name = card.querySelector("h3")?.innerText || "";
    const priceText = card.querySelector(".price")?.innerText || "0";
    const price = parseInt(priceText.replace(/[^0-9]/g, "")) || 0;

    const existing = cart.find(i => i.name === name);
    if (existing) {
      existing.qty++;
    } else {
      cart.push({ name, price, qty: 1 });
    }
    saveCart();
    updateCartUI();
    premiumToast(`🛒 ${name} added to cart!`);

    // Button bounce animation
    btn.style.transform = "scale(0.88)";
    setTimeout(() => btn.style.transform = "", 200);
  });
});

// Checkout
if (checkoutBtn) {
  checkoutBtn.addEventListener("click", () => {
    if (cart.length === 0) {
      premiumToast("🛒 Cart is empty!");
      return;
    }
    premiumToast("🚀 Proceeding to checkout...");
    setTimeout(() => {
      premiumToast("✅ Order placed successfully! ETA: 30 min 🚚");
      cart = [];
      saveCart();
      updateCartUI();
      closeCart();
    }, 1800);
  });
}

// Clear cart
if (clearCartBtn) {
  clearCartBtn.addEventListener("click", () => {
    if (cart.length === 0) { premiumToast("🛒 Cart is already empty!"); return; }
    cart = [];
    saveCart();
    updateCartUI();
    premiumToast("🗑 Cart cleared");
  });
}

// Initialize cart UI
updateCartUI();

// ===================== TOAST =====================
function premiumToast(message) {
  // Remove old toasts
  document.querySelectorAll(".premium-toast").forEach(t => t.remove());

  const toast = document.createElement("div");
  toast.className = "premium-toast";
  toast.textContent = message;
  document.body.appendChild(toast);

  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      toast.classList.add("show");
    });
  });

  setTimeout(() => {
    toast.classList.remove("show");
    setTimeout(() => toast.remove(), 500);
  }, 2800);
}

// ===================== PARTNER LOGOS HOVER =====================
document.querySelectorAll(".partner-item").forEach(p => {
  p.addEventListener("mouseenter", () => {
    p.style.transform = "translateY(-8px)";
    p.style.transition = "0.3s ease";
  });
  p.addEventListener("mouseleave", () => {
    p.style.transform = "translateY(0)";
  });
});

// ===================== GLOBAL BUTTON HOVER =====================
document.querySelectorAll("button:not(.add-cart):not(.qty-btn):not(.cart-item-remove)").forEach(btn => {
  if (!btn.style.transform) {
    btn.addEventListener("mouseenter", () => {
      if (!btn.style.transform || btn.style.transform === "none") {
        btn.style.transition = "0.2s ease";
      }
    });
  }
});

// ===================== SMOOTH ANCHOR SCROLL =====================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", e => {
    const id = anchor.getAttribute("href").slice(1);
    if (!id) return;
    const target = document.getElementById(id);
    if (target) {
      e.preventDefault();
      const offset = 80;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: "smooth" });
    }
  });
});

// ===================== TESTIMONIAL AUTO-CAROUSEL =====================
const testimonialCards = document.querySelectorAll(".testimonial-card");
let testIndex = 0;
if (testimonialCards.length > 0 && window.innerWidth < 640) {
  testimonialCards.forEach((c, i) => {
    c.style.display = i === 0 ? "block" : "none";
  });
  setInterval(() => {
    testimonialCards[testIndex].style.display = "none";
    testIndex = (testIndex + 1) % testimonialCards.length;
    testimonialCards[testIndex].style.display = "block";
    testimonialCards[testIndex].style.animation = "revealUp 0.5s ease both";
  }, 4000);
}

// ===================== IMAGE ERROR FALLBACK =====================
document.querySelectorAll("img").forEach(img => {
  img.addEventListener("error", () => {
    img.style.background = "linear-gradient(135deg, #ff4500, #ff8c00)";
    img.style.objectFit = "contain";
  });
});

console.log("%c🍔 FoodZone Ultra Premium v2.0", "color:#ff4500;font-size:18px;font-weight:bold;");
console.log("%cBuilt with ❤️ — Fast, Fresh & Delicious!", "color:#ff8c00;font-size:12px;");