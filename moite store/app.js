// app.js - front-end demo shop

// Sample product data (id, name, category, price (KES), description, image)
const products = [
  {id:1, name:"Wireless Headphones", category:"Electronics", price:3999, desc:"Bluetooth over-ear with noise cancellation.", img:"images/heads.jpg"},
  {id:2, name:"Slim Laptop Bag", category:"Fashion", price:1200, desc:"Water-resistant bag for 15.6\" laptops.", img:"images/slimbag.jpg"},
  {id:3, name:"Espresso Machine", category:"Home", price:9500, desc:"Compact espresso maker for home baristas.", img:"images/espresso.jpg"},
  {id:4, name:"Running Shoes", category:"Fashion", price:3200, desc:"Lightweight sport shoes with cushioned sole.", img:"images/running shoes.jpg"},
  {id:5, name:"Smartphone", category:"Electronics", price:28999, desc:"6.7-inch display, 128GB storage.", img:"images/iPhone13.jpg"},
  {id:6, name:"Chef's Knife", category:"Home", price:899, desc:"High-carbon stainless steel blade.", img:"images/chef knife.jpg"},
  {id:7, name:"Organic Coffee 1kg", category:"Groceries", price:1200, desc:"Premium roasted beans from Kenya.", img:"images/coffee.jpg"},
  {id:8, name:"Cotton Bedsheet Set", category:"Home", price:2400, desc:"4-piece breathable bedsheet set.", img:"images/bedsheet.jpg"},
  {id:9, name:"Bluetooth Speaker", category:"Electronics", price:2200, desc:"Portable speaker with deep bass.", img:"images/jbl.jpg"},
  {id:10,name:"Sunglasses", category:"Fashion", price:750, desc:"UV-protection stylish sunglasses.", img:"images/sun glasses.jpg"},
  {id:11, name:"Sukuma Wiki", category:"Groceries", price:100, desc:"Fresh kales.", img:"images/kales.jpg"},
  {id:12, name:"Fresh Milk", category:"Home", price:50, desc:"boxes.", img:"images/milk.jpg"},
  {id:13, name:"Gas cooker", category:"Home", price:10000, desc:"packs.", img:"images/gas cooker.jpg"},
  {id:14, name:"Inspirational Book", category:"Books", price:850, desc:"A motivational read to boost your mindset.", img:"images/books.jpg"},
  {id:15, name:"Storage Basket", category:"Home", price:1200, desc:"Handwoven multipurpose storage basket.", img:"images/basket.jpg"},
  {id:16, name:"Ceramic Plates Set", category:"Home", price:2200, desc:"Set of 6 high-quality ceramic dinner plates.", img:"images/plates.jpg"},
  {id:17, name:"Sanitary Towels", category:"Health", price:350, desc:"Comfortable, absorbent sanitary pads for women.", img:"images/pads.jpeg"}

];

// state
let cart = {}; // { productId: qty }
const ITEMS_PER_PAGE = 9;
let currentPage = 1;
let filteredProducts = [...products];

// DOM refs
const productsEl = document.querySelector('#products');
const cartCountEl = document.querySelector('#cartCount');
const cartItemsEl = document.querySelector('#cartItems');
const cartTotalEl = document.querySelector('#cartTotal');
const searchInput = document.querySelector('#searchInput');
const categorySelect = document.querySelector('#categorySelect');
const sortSelect = document.querySelector('#sortSelect');
const paginationEl = document.querySelector('#pagination');
const yearEl = document.querySelector('#year');

// init
document.addEventListener('DOMContentLoaded', () => {
  yearEl.textContent = new Date().getFullYear();
  loadCartFromStorage();
  populateCategories();
  renderProducts();
  renderCart();
});

// localStorage helpers
function saveCartToStorage(){
  localStorage.setItem('moite_cart', JSON.stringify(cart));
}
function loadCartFromStorage(){
  const data = localStorage.getItem('moite_cart');
  if(data) cart = JSON.parse(data);
  else cart = {};
}

// categories dropdown
function populateCategories(){
  const cats = Array.from(new Set(products.map(p=>p.category)));
  cats.forEach(c=>{
    const opt = document.createElement('option');
    opt.value = c; opt.textContent = c;
    categorySelect.appendChild(opt);
  });
}

// render products with pagination
function renderProducts(){
  // apply search, category, sort
  const q = searchInput.value.trim().toLowerCase();
  const cat = categorySelect.value;
  filteredProducts = products.filter(p=>{
    const matchQ = (p.name + ' ' + p.desc).toLowerCase().includes(q);
    const matchCat = cat === 'all' ? true : p.category === cat;
    return matchQ && matchCat;
  });

  // sort
  const sort = sortSelect.value;
  if(sort === 'price-asc') filteredProducts.sort((a,b)=>a.price-b.price);
  else if(sort === 'price-desc') filteredProducts.sort((a,b)=>b.price-a.price);
  else if(sort === 'name-asc') filteredProducts.sort((a,b)=>a.name.localeCompare(b.name));

  // pagination
  const total = filteredProducts.length;
  const totalPages = Math.max(1, Math.ceil(total / ITEMS_PER_PAGE));
  if(currentPage > totalPages) currentPage = totalPages;
  const start = (currentPage - 1) * ITEMS_PER_PAGE;
  const pageItems = filteredProducts.slice(start, start + ITEMS_PER_PAGE);

  // render cards
  productsEl.innerHTML = '';
  pageItems.forEach(p => productsEl.appendChild(createProductCard(p)));

  // render pagination
  renderPagination(totalPages);
}

// product card element
function createProductCard(p){
  const col = document.createElement('div');
  col.className = 'col-sm-6 col-md-4';

  const card = document.createElement('div');
  card.className = 'card card-product';

  const img = document.createElement('img');
  img.className = 'product-thumb';
  img.src = p.img;
  img.alt = p.name;

  const body = document.createElement('div');
  body.className = 'card-body';

  const title = document.createElement('h5');
  title.className = 'card-title';
  title.textContent = p.name;

  const cat = document.createElement('span');
  cat.className = 'badge bg-secondary badge-category mb-2';
  cat.textContent = p.category;

  const desc = document.createElement('p');
  desc.className = 'small text-muted';
  desc.textContent = p.desc;

  const price = document.createElement('div');
  price.className = 'd-flex justify-content-between align-items-center';
  price.innerHTML = `<div class="price">KES ${p.price.toLocaleString()}</div>`;

  const btns = document.createElement('div');
  btns.className = 'mt-3 d-flex gap-2';

  const viewBtn = document.createElement('button');
  viewBtn.className = 'btn btn-outline-primary btn-sm flex-grow-1';
  viewBtn.textContent = 'Quick view';
  viewBtn.addEventListener('click', ()=>openProductModal(p));

  const addBtn = document.createElement('button');
  addBtn.className = 'btn btn-success btn-sm';
  addBtn.textContent = 'Add';
  addBtn.addEventListener('click', ()=>{ addToCart(p.id,1); });

  btns.appendChild(viewBtn);
  btns.appendChild(addBtn);

  body.appendChild(cat);
  body.appendChild(title);
  body.appendChild(desc);
  body.appendChild(price);
  body.appendChild(btns);

  card.appendChild(img);
  card.appendChild(body);
  col.appendChild(card);
  return col;
}

// product modal
function openProductModal(p){
  const pmName = document.getElementById('pm-name');
  const pmDesc = document.getElementById('pm-desc');
  const pmImg = document.getElementById('pm-img');
  const pmPrice = document.getElementById('pm-price');
  const pmQty = document.getElementById('pm-qty');
  const pmAdd = document.getElementById('pm-add');

  pmName.textContent = p.name;
  pmDesc.textContent = p.desc;
  pmImg.src = p.img;
  pmPrice.textContent = `KES ${p.price.toLocaleString()}`;
  pmQty.value = 1;

  // set add button handler
  pmAdd.onclick = () => {
    const qty = Number(pmQty.value) || 1;
    addToCart(p.id, qty);
    const modalEl = document.getElementById('productModal');
    const modal = bootstrap.Modal.getInstance(modalEl);
    if(modal) modal.hide();
  };

  const modal = new bootstrap.Modal(document.getElementById('productModal'));
  modal.show();
}

// cart functions
function addToCart(productId, qty = 1){
  productId = String(productId);
  cart[productId] = (cart[productId] || 0) + qty;
  if(cart[productId] <= 0) delete cart[productId];
  saveCartToStorage();
  renderCart();
  showToast('Added to cart');
}

function setCartQty(productId, qty){
  productId = String(productId);
  qty = Number(qty);
  if(qty <= 0){ delete cart[productId]; }
  else cart[productId] = qty;
  saveCartToStorage();
  renderCart();
}

function removeFromCart(productId){
  productId = String(productId);
  delete cart[productId];
  saveCartToStorage();
  renderCart();
}

function clearCart(){
  cart = {};
  saveCartToStorage();
  renderCart();
}

// render cart UI
function renderCart(){
  // update count
  const count = Object.values(cart).reduce((s,n)=>s+n,0);
  cartCountEl.textContent = count;
  cartCountEl.style.display = count > 0 ? 'inline-block' : 'none';

  // render items
  cartItemsEl.innerHTML = '';
  if(count === 0){
    cartItemsEl.innerHTML = '<p class="text-center text-muted">Your cart is empty.</p>';
    cartTotalEl.textContent = `KES 0`;
    return;
  }

  let total = 0;
  for(const [id, qty] of Object.entries(cart)){
    const product = products.find(p=>String(p.id) === id);
    if(!product) continue;
    const lineTotal = product.price * qty;
    total += lineTotal;

    const row = document.createElement('div');
    row.className = 'd-flex align-items-center gap-3 mb-3';

    const img = document.createElement('img');
    img.src = product.img;
    img.width = 72; img.height = 54;
    img.style.objectFit = 'cover';
    img.className = 'rounded';

    const info = document.createElement('div');
    info.className = 'flex-grow-1';
    info.innerHTML = `<div class="fw-bold">${product.name}</div><div class="small text-muted">KES ${product.price.toLocaleString()}</div>`;

    const qtyControl = document.createElement('div');
    qtyControl.className = 'd-flex align-items-center gap-2';
    qtyControl.innerHTML = `
      <input type="number" min="1" value="${qty}" style="width:70px" class="form-control form-control-sm">
      <button class="btn btn-sm btn-outline-danger">Remove</button>
    `;

    // wire events
    qtyControl.querySelector('input').addEventListener('change', (e)=>{
      const newQ = Number(e.target.value) || 1;
      setCartQty(id, newQ);
    });
    qtyControl.querySelector('button').addEventListener('click', ()=> removeFromCart(id));

    row.appendChild(img);
    row.appendChild(info);
    row.appendChild(qtyControl);

    cartItemsEl.appendChild(row);
  }

  cartTotalEl.textContent = `KES ${total.toLocaleString()}`;
}

// search / filters events
searchInput.addEventListener('input', debounce(()=>{
  currentPage = 1; renderProducts();
}, 250));
categorySelect.addEventListener('change', ()=>{
  currentPage = 1; renderProducts();
});
sortSelect.addEventListener('change', ()=>{ renderProducts(); });

// pagination
function renderPagination(totalPages){
  paginationEl.innerHTML = '';
  if(totalPages <= 1) return;
  const ul = document.createElement('ul'); ul.className = 'pagination';
  for(let i=1;i<=totalPages;i++){
    const li = document.createElement('li'); li.className = 'page-item' + (i===currentPage ? ' active' : '');
    const a = document.createElement('a'); a.className = 'page-link'; a.href = '#';
    a.textContent = i;
    a.addEventListener('click', (e)=>{ e.preventDefault(); currentPage = i; renderProducts(); });
    li.appendChild(a); ul.appendChild(li);
  }
  paginationEl.appendChild(ul);
}

// checkout button
document.getElementById('checkoutBtn').addEventListener('click', ()=>{
  if(Object.keys(cart).length === 0){ showToast('Your cart is empty'); return; }
  // simulate checkout
  clearCart();
  const cartModalEl = document.getElementById('cartModal');
  const cartModal = bootstrap.Modal.getInstance(cartModalEl);
  if(cartModal) cartModal.hide();
  const checkoutModal = new bootstrap.Modal(document.getElementById('checkoutModal'));
  checkoutModal.show();
});

// clear cart button
document.getElementById('clearCart').addEventListener('click', ()=>{
  if(confirm('Clear the cart?')) clearCart();
});

// utility: debounce
function debounce(fn, ms=300){
  let t;
  return (...args)=>{ clearTimeout(t); t = setTimeout(()=>fn(...args), ms); };
}

// tiny toast using bootstrap's toast isn't included here; show simple transient message
function showToast(msg){
  // small ephemeral top-right notification
  const toast = document.createElement('div');
  toast.textContent = msg;
  toast.style.position = 'fixed';
  toast.style.right = '20px';
  toast.style.top = '20px';
  toast.style.background = '#111';
  toast.style.color = '#fff';
  toast.style.padding = '10px 14px';
  toast.style.borderRadius = '8px';
  toast.style.zIndex = 9999;
  toast.style.opacity = '0.95';
  document.body.appendChild(toast);
  setTimeout(()=>{ toast.remove(); }, 1400);
}
