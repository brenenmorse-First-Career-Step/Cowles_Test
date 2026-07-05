/* =====================================================
   COWLES CUSTOM — shared header, footer, cart, search.
   Include AFTER data.js and shopify.js on every page.
   ===================================================== */

(function(){
"use strict";

/* ---------- safe localStorage (cart persists between visits) ---------- */
function store(key, val){
  try{
    if(val === undefined) return JSON.parse(localStorage.getItem(key) || "null");
    localStorage.setItem(key, JSON.stringify(val));
  }catch(e){ return null; }
}

/* ---------- shared chrome ---------- */
const PAGE = document.body.dataset.page || "";
const active = p => PAGE === p ? ' style="color:#fff;background:#1e1e1e"' : "";

const TOP = `
<div class="topbar">
  <div class="wrap">
    <div class="topbar-badges">
      <span><svg viewBox="0 0 24 24" fill="none" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M9 12l2 2 4-5"/></svg>Automotive-Grade Quality</span>
      <span><svg viewBox="0 0 24 24" fill="none" stroke-width="2"><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1"/></svg>Precision Engineered</span>
      <span><svg class="flag" viewBox="0 0 18 12"><rect width="18" height="12" fill="#b22234"/><g fill="#fff"><rect y="1.7" width="18" height="1.2"/><rect y="4.1" width="18" height="1.2"/><rect y="6.5" width="18" height="1.2"/><rect y="8.9" width="18" height="1.2"/></g><rect width="8" height="6.5" fill="#3c3b6e"/></svg>Made in the USA</span>
    </div>
    <div class="tophelp">Need Help? <a href="tel:18001232695">1-800-123-COWLES</a></div>
  </div>
</div>
<header class="site">
  <div class="wrap nav">
    <a class="logo" href="index.html" aria-label="Cowles Custom home"><img src="assets/img/logo-primary-dark.png" alt="Cowles Custom" style="height:46px;width:auto"></a>
    <nav class="navlinks" aria-label="Main">
      <a href="shop.html"${active("shop")}>Shop Products</a>
      <a href="find-by-vehicle.html"${active("vehicle")}>Find by Vehicle</a>
      <a href="resources.html"${active("resources")}>Resources</a>
      <a href="about.html"${active("about")}>About Us</a>
      <a href="dealer.html"${active("dealer")}>Dealer Program</a>
    </nav>
    <div class="nav-actions">
      <div class="nav-search">
        <svg viewBox="0 0 24 24" fill="none" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg>
        <input id="navSearch" type="search" placeholder="Search products..." aria-label="Search products">
      </div>
      <a class="icon-btn" href="contact.html" aria-label="Contact">
        <svg viewBox="0 0 24 24" fill="none" stroke-width="1.8"><circle cx="12" cy="8" r="4"/><path d="M4 20c1.5-3.5 4.5-5 8-5s6.5 1.5 8 5"/></svg>
      </a>
      <button class="icon-btn" id="cartBtn" aria-label="Open cart">
        <svg viewBox="0 0 24 24" fill="none" stroke-width="1.8"><path d="M3 4h2l2.4 12.2A2 2 0 0 0 9.4 18h8.9a2 2 0 0 0 2-1.6L22 8H6"/><circle cx="10" cy="21" r="1.4"/><circle cx="18" cy="21" r="1.4"/></svg>
        <span class="cart-count" id="cartCount">0</span>
      </button>
      <a class="icon-btn burger" href="shop.html" aria-label="Shop">
        <svg viewBox="0 0 24 24" fill="none" stroke-width="2"><path d="M4 7h16M4 12h16M4 17h16"/></svg>
      </a>
    </div>
  </div>
</header>`;

const BOTTOM = `
<footer class="site">
  <div class="wrap">
    <div class="foot-grid">
      <div class="foot-brand">
        <a class="logo" href="index.html"><img src="assets/img/logo-primary-dark.png" alt="Cowles Custom" style="height:52px;width:auto"></a>
        <p>Engineered trim solutions that deliver a factory finish with effortless installation and lasting performance.</p>
        <div class="socials">
          <a href="#" aria-label="Facebook"><svg viewBox="0 0 24 24"><path d="M13.5 21v-7h2.4l.4-3h-2.8V9.1c0-.9.3-1.5 1.6-1.5h1.3V4.9c-.6-.1-1.4-.2-2.3-.2-2.3 0-3.9 1.4-3.9 4V11H7.8v3h2.4v7h3.3z"/></svg></a>
          <a href="#" aria-label="Instagram"><svg viewBox="0 0 24 24"><path d="M12 4.3c2.5 0 2.8 0 3.8.1 2.5.1 3.7 1.3 3.8 3.8.1 1 .1 1.3.1 3.8s0 2.8-.1 3.8c-.1 2.5-1.3 3.7-3.8 3.8-1 .1-1.3.1-3.8.1s-2.8 0-3.8-.1c-2.5-.1-3.7-1.3-3.8-3.8-.1-1-.1-1.3-.1-3.8s0-2.8.1-3.8C4.5 5.7 5.7 4.5 8.2 4.4c1-.1 1.3-.1 3.8-.1zM12 2.5c-2.6 0-2.9 0-3.9.1-3.4.2-5.3 2-5.5 5.5-.1 1-.1 1.3-.1 3.9s0 2.9.1 3.9c.2 3.4 2 5.3 5.5 5.5 1 .1 1.3.1 3.9.1s2.9 0 3.9-.1c3.4-.2 5.3-2 5.5-5.5.1-1 .1-1.3.1-3.9s0-2.9-.1-3.9c-.2-3.4-2-5.3-5.5-5.5-1-.1-1.3-.1-3.9-.1zm0 4.6a4.9 4.9 0 1 0 0 9.8 4.9 4.9 0 0 0 0-9.8zm0 8.1a3.2 3.2 0 1 1 0-6.4 3.2 3.2 0 0 1 0 6.4zm5.1-8.3a1.1 1.1 0 1 0 0-2.3 1.1 1.1 0 0 0 0 2.3z"/></svg></a>
          <a href="#" aria-label="YouTube"><svg viewBox="0 0 24 24"><path d="M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.5 2.5 0 0 0 2.4 7.2 26 26 0 0 0 2 12a26 26 0 0 0 .4 4.8 2.5 2.5 0 0 0 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8A26 26 0 0 0 22 12a26 26 0 0 0-.4-4.8zM10 15.2V8.8L15.5 12 10 15.2z"/></svg></a>
          <a href="#" aria-label="TikTok"><svg viewBox="0 0 24 24"><path d="M16.7 3c.3 1.9 1.5 3.1 3.6 3.3v2.6c-1.3 0-2.5-.4-3.6-1.1v5.9a5.5 5.5 0 1 1-5.5-5.5c.3 0 .6 0 .9.1v2.8a2.7 2.7 0 1 0 1.9 2.6V3h2.7z"/></svg></a>
        </div>
      </div>
      <div class="fcol"><h4>Shop</h4>
        <a href="shop.html">All Products</a>
        <a href="shop.html?cat=body-side">Body Side Molding</a>
        <a href="shop.html?cat=door-edge">Door Edge Guard</a>
        <a href="shop.html?cat=rv">RV / Heavy Duty</a>
        <a href="shop.html?cat=specialty">Specialty Products</a></div>
      <div class="fcol"><h4>Customer Service</h4>
        <a href="contact.html">Contact Us</a>
        <a href="contact.html">Shipping &amp; Returns</a>
        <a href="contact.html">Track Your Order</a>
        <a href="contact.html">Warranty</a></div>
      <div class="fcol"><h4>Resources</h4>
        <a href="resources.html">Installation Guides</a>
        <a href="resources.html">How-To Videos</a>
        <a href="find-by-vehicle.html">Fitment Guide</a></div>
      <div class="fcol"><h4>Company</h4>
        <a href="about.html">About Cowles Custom</a>
        <a href="dealer.html">Dealer Program</a>
        <a href="contact.html">News &amp; Updates</a></div>
      <div class="newsletter">
        <h4 style="font-family:var(--disp);font-weight:700;font-size:14px;letter-spacing:.14em;text-transform:uppercase;margin-bottom:14px">Stay in the Loop</h4>
        <p>Sign up for new product updates, tips &amp; exclusive offers.</p>
        <form class="nl-form" id="nlForm">
          <input type="email" placeholder="Enter your email" required aria-label="Email address">
          <button type="submit" aria-label="Subscribe"><svg viewBox="0 0 24 24" fill="none" stroke-width="2.4"><path d="M5 12h14M13 6l6 6-6 6"/></svg></button>
        </form>
        <div class="nl-ok" id="nlOk">You're on the list. Welcome to the crew.</div>
      </div>
    </div>
    <div class="foot-legal">
      <span>© 2026 Cowles Custom. All Rights Reserved.</span>
      <div class="links"><a href="#">Privacy Policy</a><a href="#">Terms of Use</a><a href="#">Accessibility</a></div>
      <span class="madeusa">Made in the USA
        <svg class="flag" viewBox="0 0 18 12"><rect width="18" height="12" fill="#b22234"/><g fill="#fff"><rect y="1.7" width="18" height="1.2"/><rect y="4.1" width="18" height="1.2"/><rect y="6.5" width="18" height="1.2"/><rect y="8.9" width="18" height="1.2"/></g><rect width="8" height="6.5" fill="#3c3b6e"/></svg>
      </span>
    </div>
  </div>
</footer>
<div class="overlay" id="overlay"></div>
<aside class="drawer" id="drawer" aria-label="Shopping cart">
  <div class="drawer-head"><h3>Your Cart</h3><button id="closeDrawer" aria-label="Close cart">&times;</button></div>
  <div class="drawer-items" id="drawerItems"></div>
  <div class="drawer-foot">
    <div class="subtotal"><span>Subtotal</span><span id="subtotal">$0.00</span></div>
    <button class="btn btn-red" id="checkoutBtn">Checkout</button>
    <small id="checkoutNote">Secure checkout powered by Shopify.</small>
  </div>
</aside>
<div class="toast" id="toast"></div>`;

document.body.insertAdjacentHTML("afterbegin", TOP);
document.body.insertAdjacentHTML("beforeend", BOTTOM);

/* ---------- cart ---------- */
let cart = store("cc_cart") || [];
const drawer = document.getElementById("drawer");
const overlay = document.getElementById("overlay");

function openCart(){ drawer.classList.add("open"); overlay.classList.add("open"); renderCart(); }
function closeCart(){ drawer.classList.remove("open"); overlay.classList.remove("open"); }
function updateCount(){
  document.getElementById("cartCount").textContent = cart.reduce((s,l)=>s+l.qty,0);
  store("cc_cart", cart);
}
function addToCart(id, qty){
  const p = PRODUCTS.find(x=>x.id===id); if(!p) return;
  const line = cart.find(l=>l.id===id);
  line ? line.qty += (qty||1) : cart.push({id:p.id,name:p.name,meta:p.meta,price:p.price,sku:p.sku,art:p.art,img:p.img||"",qty:qty||1});
  updateCount(); toast(p.name + " added to cart");
}
function renderCart(){
  const box = document.getElementById("drawerItems");
  box.innerHTML = cart.length ? cart.map(l=>`
    <div class="ci">
      <div class="cimg">${l.img?`<img src="${l.img}" alt="" style="width:100%;height:100%;object-fit:cover">`:art(l.art)}</div>
      <div class="cinfo"><b>${l.name}</b><small>${l.meta}</small>
        <div class="cctrl">
          <div class="qty">
            <button data-act="dec" data-id="${l.id}" aria-label="Decrease quantity">−</button>
            <span>${l.qty}</span>
            <button data-act="inc" data-id="${l.id}" aria-label="Increase quantity">+</button>
          </div>
          <button class="rm" data-act="rm" data-id="${l.id}">Remove</button>
        </div>
      </div>
      <div class="cprice">${money(l.price*l.qty)}</div>
    </div>`).join("")
    : '<div class="cart-empty">Your cart is empty.<br><a href="shop.html" style="color:var(--red-hi)">Browse products</a> to get started.</div>';
  document.getElementById("subtotal").textContent = money(cart.reduce((s,l)=>s+l.price*l.qty,0));
}

document.getElementById("cartBtn").addEventListener("click", openCart);
document.getElementById("closeDrawer").addEventListener("click", closeCart);
overlay.addEventListener("click", closeCart);
document.addEventListener("keydown", e=>{ if(e.key==="Escape") closeCart(); });

document.addEventListener("click", e=>{
  const add = e.target.closest(".add-cart");
  if(add){ addToCart(add.dataset.id, parseInt(add.dataset.qty||"1",10)); return; }
  const b = e.target.closest("#drawerItems button[data-act]");
  if(b){
    const l = cart.find(x=>x.id===b.dataset.id);
    if(b.dataset.act==="inc") l.qty++;
    if(b.dataset.act==="dec") l.qty = Math.max(1,l.qty-1);
    if(b.dataset.act==="rm") cart = cart.filter(x=>x.id!==b.dataset.id);
    updateCount(); renderCart();
  }
});

/* ---------- checkout → Shopify ---------- */
document.getElementById("checkoutBtn").addEventListener("click", ()=>{
  if(!cart.length){ toast("Your cart is empty."); return; }
  const url = typeof shopifyCheckoutURL === "function" ? shopifyCheckoutURL(cart) : null;
  if(url){ location.href = url; }
  else {
    toast("Shopify isn't connected yet — see assets/js/shopify.js");
    document.getElementById("checkoutNote").textContent = "Setup needed: add your store domain & variant IDs in assets/js/shopify.js.";
  }
});

/* ---------- nav search → shop page ---------- */
document.getElementById("navSearch").addEventListener("keydown", e=>{
  if(e.key==="Enter" && e.target.value.trim())
    location.href = "shop.html?q=" + encodeURIComponent(e.target.value.trim());
});

/* ---------- newsletter ---------- */
document.getElementById("nlForm").addEventListener("submit", e=>{
  e.preventDefault();
  document.getElementById("nlOk").style.display = "block";
  e.target.reset();
});

/* ---------- toast ---------- */
let toastTimer;
window.toast = function(msg){
  const t = document.getElementById("toast");
  t.textContent = msg; t.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(()=>t.classList.remove("show"), 2200);
};
window.addToCart = addToCart;
window.updateCartCount = updateCount;

updateCount();
})();
