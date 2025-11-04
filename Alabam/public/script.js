// script.js - front-end only shop (no backend)
const PRODUCTS = [
  { id: 'p1', name: 'Samsung Galaxy S24', price: 119999, category: 'Phones', img: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=800&q=60' },
  { id: 'p2', name: 'MacBook Pro 14"', price: 259999, category: 'Laptops', img: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=800&q=60' },
  { id: 'p3', name: 'LG OLED TV 55"', price: 139999, category: 'TVs', img: 'images/TV.jpg' },
  { id: 'p4', name: 'Haier Fridge 300L', price: 74999, category: 'Fridges', img: 'images/fridge.jpg' },
  { id: 'p5', name: 'Sony WH-1000XM5', price: 32999, category: 'Audio', img: 'images/heads.jpg' },
  { id: 'p6', name: 'PlayStation 5', price: 89999, category: 'Gaming', img: 'images/ps5.jpg' }
  
];

const CART_KEY = 'moite_frontend_cart_v1';
let cart = JSON.parse(localStorage.getItem(CART_KEY) || '[]');

function formatKenya(n){ return n.toLocaleString('en-KE'); }

function renderProducts(){
  const grid = document.getElementById('product-grid');
  grid.innerHTML = '';
  PRODUCTS.forEach(p => {
    const el = document.createElement('div'); el.className = 'product';
    el.innerHTML = `
      <img src="${p.img}" alt="${p.name}">
      <h4>${p.name}</h4>
      <p class="muted">${p.category}</p>
      <div class="price">Ksh ${formatKenya(p.price)}</div>
      <div class="actions">
        <button class="btn-primary" data-add="${p.id}">Add to cart</button>
        <button class="btn-ghost" data-view="${p.id}">View</button>
      </div>`;
    grid.appendChild(el);
  });
}

function saveCart(){
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  renderCart();
}

function addToCart(id){
  const item = cart.find(x => x.id === id);
  if (item) item.qty++;
  else cart.push({ id, qty: 1 });
  saveCart();
  toast('Added to cart');
}

function changeQty(id, delta){
  const item = cart.find(x => x.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty < 1) cart = cart.filter(x => x.id !== id);
  saveCart();
}

function removeFromCart(id){
  cart = cart.filter(x => x.id !== id);
  saveCart();
}

function renderCart(){
  const list = document.getElementById('cart-list');
  list.innerHTML = '';
  const enriched = cart.map(ci => {
    const p = PRODUCTS.find(x => x.id === ci.id) || {};
    return { ...ci, name: p.name || 'Unknown', price: p.price || 0, img: p.img || '' };
  });

  const totalItems = enriched.reduce((s,i) => s + i.qty, 0);
  document.getElementById('cart-items').textContent = totalItems;
  document.getElementById('cart-count').textContent = totalItems;

  if (enriched.length === 0){
    list.innerHTML = '<div class="muted">Your cart is empty — add items from the shop.</div>';
    document.getElementById('subtotal').textContent = 0;
    return;
  }

  enriched.forEach(it => {
    const row = document.createElement('div'); row.className = 'cart-item';
    row.innerHTML = `
      <img src="${it.img}" alt="${it.name}">
      <div style="flex:1">
        <div style="font-weight:600">${it.name}</div>
        <div class="muted">Ksh ${formatKenya(it.price)} • x${it.qty}</div>
        <div style="margin-top:6px;display:flex;gap:6px">
          <button class="btn-ghost" data-dec="${it.id}">-</button>
          <button class="btn-ghost" data-inc="${it.id}">+</button>
          <button class="btn-ghost" style="background:#fee2e2;color:#991b1b" data-rem="${it.id}">Remove</button>
        </div>
      </div>`;
    list.appendChild(row);
  });

  const subtotal = enriched.reduce((s,i) => s + i.price * i.qty, 0);
  document.getElementById('subtotal').textContent = subtotal;
}

// Toast
function toast(msg){
  const t = document.createElement('div'); t.textContent = msg;
  t.style.position = 'fixed'; t.style.right = '18px'; t.style.bottom = '22px';
  t.style.background = '#111827'; t.style.color = 'white'; t.style.padding = '10px 14px';
  t.style.borderRadius = '8px'; t.style.boxShadow = '0 8px 30px rgba(2,6,23,.3)';
  document.body.appendChild(t);
  setTimeout(()=> t.style.opacity = '0', 1600);
  setTimeout(()=> t.remove(), 2000);
}

// Print & download helpers (receipt content)
function printHTML(html){
  const w = window.open('','print'); w.document.write('<html><head><title>Receipt</title></head><body>'+html+'</body></html>');
  w.document.close(); w.print();
}
function downloadHTML(html, filename = 'moite-receipt.html'){
  const blob = new Blob([html], { type: 'text/html' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a'); a.href = url; a.download = filename; a.click(); URL.revokeObjectURL(url);
}

// Place order (simulate)
function placeOrder(){
  const name = document.getElementById('cust-name').value.trim();
  const phone = document.getElementById('cust-phone').value.trim();
  const address = document.getElementById('cust-address').value.trim();
  const deliveryCenter = document.getElementById('delivery-center').value;
  const deliveryOption = document.querySelector('input[name="delivery"]:checked').value;

  if (cart.length === 0){ toast('Cart is empty'); return; }
  if (!name || !phone){ toast('Please enter name and phone'); return; }

  const items = cart.map(ci => {
    const p = PRODUCTS.find(x => x.id === ci.id);
    return { id: ci.id, name: p.name, price: p.price, qty: ci.qty };
  });
  const subtotal = items.reduce((s,i) => s + i.price * i.qty, 0);
  const deliveryFee = deliveryOption === 'door' ? 1200 : 0;
  const total = subtotal + deliveryFee;
  const orderId = 'MO-' + Date.now().toString().slice(-6);
  const created = new Date();

  // generate receipt HTML
  const receiptHtml = `
    <div class="receipt">
      <div class="flex-between">
        <div>
          <h3>Order #${orderId}</h3>
          <div class="muted">${created.toLocaleString()}</div>
        </div>
        <div class="success">Paid</div>
      </div>
      <div style="margin-top:8px"><strong>${name}</strong> • ${phone}<br><small class="muted">Delivery center: ${deliveryCenter} • ${deliveryOption}</small></div>
      <hr style="margin:10px 0;border:none;border-top:1px solid #eef1f5">
      <div>
        ${items.map(i => `<div style="display:flex;justify-content:space-between;margin-bottom:6px"><div>${i.name} x${i.qty}</div><div>Ksh ${formatKenya(i.price*i.qty)}</div></div>`).join('')}
      </div>
      <div style="display:flex;justify-content:space-between;font-weight:700;margin-top:8px"><div>Subtotal</div><div>Ksh ${formatKenya(subtotal)}</div></div>
      <div style="display:flex;justify-content:space-between;margin-top:6px"><div>Delivery</div><div>Ksh ${formatKenya(deliveryFee)}</div></div>
      <div style="display:flex;justify-content:space-between;font-size:18px;font-weight:900;margin-top:8px"><div>Total</div><div>Ksh ${formatKenya(total)}</div></div>
      <div style="margin-top:12px;display:flex;gap:8px">
        <button onclick="printHTML(document.getElementById('receipt-area').innerHTML)" class="btn-ghost">Print</button>
        <button onclick="downloadHTML(document.getElementById('receipt-area').innerHTML)" class="btn-primary">Download</button>
      </div>
      <div class="note">${deliveryOption === 'pickup' ? `Pickup: come to ${deliveryCenter} center within 3 days and bring Order ID ${orderId}.` : 'Estimated delivery: 2-4 business days to your address.'}</div>
    </div>`;

  document.getElementById('receipt-area').innerHTML = receiptHtml;

  // clear cart
  cart = []; saveCart();
  toast('Order placed — receipt generated');
}

// Event delegation for product actions & cart buttons
document.addEventListener('click', (e) => {
  const add = e.target.closest('[data-add]');
  if (add) return addToCart(add.getAttribute('data-add'));

  const view = e.target.closest('[data-view]');
  if (view){
    const id = view.getAttribute('data-view'); const p = PRODUCTS.find(x=>x.id===id);
    return alert(`${p.name}\nKsh ${formatKenya(p.price)}\n\nCategory: ${p.category}`);
  }

  const dec = e.target.closest('[data-dec]');
  if (dec) return changeQty(dec.getAttribute('data-dec'), -1);

  const inc = e.target.closest('[data-inc]');
  if (inc) return changeQty(inc.getAttribute('data-inc'), 1);

  const rem = e.target.closest('[data-rem]');
  if (rem) return removeFromCart(rem.getAttribute('data-rem'));
});

// header buttons
document.getElementById('btn-shop').addEventListener('click', ()=> window.scrollTo({top:0,behavior:'smooth'}));
document.getElementById('btn-cart').addEventListener('click', ()=> document.querySelector('.sidebar').scrollIntoView({behavior:'smooth'}));
document.getElementById('clear-btn').addEventListener('click', ()=> { cart=[]; saveCart(); toast('Cart cleared'); });
document.getElementById('pay-btn').addEventListener('click', placeOrder);

// initial render
renderProducts();
renderCart();
// Header Animation Functions
function initHeaderAnimations() {
  // Scroll effects
  let lastScrollY = window.scrollY;
  const navbar = document.querySelector('.navbar');
  const loadingBar = document.createElement('div');
  loadingBar.className = 'navbar-loading';
  navbar.appendChild(loadingBar);

  // Scroll event for header effects
  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    
    // Add/remove scrolled class
    if (scrollY > 100) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
    
    // Shrink effect
    if (scrollY > 200) {
      navbar.classList.add('shrink');
    } else {
      navbar.classList.remove('shrink');
    }
    
    // Hide/show on scroll direction
    if (scrollY > lastScrollY && scrollY > 100) {
      navbar.style.transform = 'translateY(-100%)';
    } else {
      navbar.style.transform = 'translateY(0)';
    }
    
    lastScrollY = scrollY;
    
    // Update active section in navigation
    updateActiveSection();
  });

  // Loading simulation
  simulateLoading();

  // Initialize mobile menu
  initMobileMenu();

  // Add cart icon to header if shop exists
  addCartToHeader();
}

// Simulate loading animation
function simulateLoading() {
  const navbar = document.querySelector('.navbar');
  navbar.classList.add('loading');
  
  setTimeout(() => {
    navbar.classList.remove('loading');
  }, 2000);
}

// Mobile menu functionality
function initMobileMenu() {
  const mobileMenuBtn = document.createElement('button');
  mobileMenuBtn.className = 'mobile-menu-btn';
  mobileMenuBtn.innerHTML = '☰';
  mobileMenuBtn.setAttribute('aria-label', 'Toggle menu');
  
  const navbar = document.querySelector('.navbar');
  const navLinks = document.querySelector('.nav-links');
  
  // Insert mobile menu button
  navbar.insertBefore(mobileMenuBtn, navLinks);
  
  // Toggle mobile menu
  mobileMenuBtn.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    mobileMenuBtn.innerHTML = navLinks.classList.contains('active') ? '✕' : '☰';
  });
  
  // Close mobile menu when clicking on links
  document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('active');
      mobileMenuBtn.innerHTML = '☰';
    });
  });
  
  // Close mobile menu when clicking outside
  document.addEventListener('click', (e) => {
    if (!navbar.contains(e.target) && navLinks.classList.contains('active')) {
      navLinks.classList.remove('active');
      mobileMenuBtn.innerHTML = '☰';
    }
  });
}

// Add cart icon to header
function addCartToHeader() {
  const navLinks = document.querySelector('.nav-links');
  if (!navLinks) return;
  
  const cartLi = document.createElement('li');
  cartLi.className = 'cart-badge';
  cartLi.innerHTML = `
    <a href="#shop" class="cart-icon-header" id="header-cart-btn">
      🛒
      <span id="cart-count">0</span>
    </a>
  `;
  
  navLinks.appendChild(cartLi);
  
  // Add click event to cart icon
  document.getElementById('header-cart-btn').addEventListener('click', (e) => {
    e.preventDefault();
    const shopSection = document.getElementById('shop');
    if (shopSection) {
      shopSection.scrollIntoView({ behavior: 'smooth' });
      // Highlight cart section
      document.querySelectorAll('.nav-links a').forEach(link => link.classList.remove('active-section'));
      e.target.closest('a').classList.add('active-section');
    }
  });
}

// Update active section in navigation
function updateActiveSection() {
  const sections = document.querySelectorAll('section');
  const navLinks = document.querySelectorAll('.nav-links a');
  
  let currentSection = '';
  
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 100;
    const sectionHeight = section.clientHeight;
    const sectionId = section.getAttribute('id');
    
    if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
      currentSection = sectionId;
    }
  });
  
  navLinks.forEach(link => {
    link.classList.remove('active-section');
    if (link.getAttribute('href') === `#${currentSection}`) {
      link.classList.add('active-section');
    }
  });
}

// Enhanced mode toggle with animation
function enhanceModeToggle() {
  const modeToggle = document.getElementById('modeToggle');
  
  modeToggle.addEventListener('click', function() {
    // Add click animation
    this.style.animation = 'none';
    setTimeout(() => {
      this.style.animation = 'bounce 0.5s ease';
    }, 10);
    
    // Toggle theme
    document.body.classList.toggle('dark-theme');
    
    // Update icon with transition
    const isDark = document.body.classList.contains('dark-theme');
    this.innerHTML = isDark ? '☀️' : '🌙';
    
    // Save theme preference
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
    
    // Add floating effect
    document.querySelector('.navbar').classList.add('floating');
    setTimeout(() => {
      document.querySelector('.navbar').classList.remove('floating');
    }, 3000);
  });
  
  // Load saved theme
  const savedTheme = localStorage.getItem('theme');
  if (savedTheme === 'dark') {
    document.body.classList.add('dark-theme');
    modeToggle.innerHTML = '☀️';
  }
}

// Enhanced cart count animation
function animateCartCount() {
  const cartCount = document.getElementById('cart-count');
  if (cartCount) {
    cartCount.classList.add('cart-bounce');
    setTimeout(() => {
      cartCount.classList.remove('cart-bounce');
    }, 1000);
  }
}

// Hover effects for navigation
function initHoverEffects() {
  const navLinks = document.querySelectorAll('.nav-links a');
  
  navLinks.forEach(link => {
    link.addEventListener('mouseenter', function() {
      this.style.transform = 'translateY(-2px) scale(1.05)';
    });
    
    link.addEventListener('mouseleave', function() {
      this.style.transform = 'translateY(0) scale(1)';
    });
  });
}

// Initialize all header animations when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  initHeaderAnimations();
  enhanceModeToggle();
  initHoverEffects();
  
  // Update cart count in header
  updateCartCount();
});

// Update the existing updateCartCount function to include header animation
function updateCartCount() {
  const cartCount = document.getElementById('cart-count');
  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
  
  if (cartCount) {
    cartCount.textContent = totalItems;
    
    // Animate when items are added
    if (totalItems > 0) {
      animateCartCount();
    }
  }
}

// Update the existing addToCart function to trigger header animation
function addToCart(id) {
  const item = cart.find(x => x.id === id);
  if (item) {
    item.qty++;
  } else {
    cart.push({ id, qty: 1 });
  }
  saveCart();
  showToast('✅ Added to cart');
  
  // Trigger header cart animation
  animateCartCount();
}