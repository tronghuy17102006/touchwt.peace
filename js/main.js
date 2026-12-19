// touchwt.peace - Main JavaScript

document.addEventListener('DOMContentLoaded', () => {
  updateCartCount();
  initMobileMenu();
  initSearch();
  initPopups();
  
  // Page-specific init
  const page = document.body.dataset.page;
  if (page === 'home') initHome();
  if (page === 'shop') initShop();
  if (page === 'product') initProductDetail();
  if (page === 'cart') initCart();
  if (page === 'blog' || document.querySelector('.blog-grid')) initBlog();
});

function initMobileMenu() {
  const toggle = document.querySelector('.mobile-toggle');
  const nav = document.querySelector('.nav');
  if (toggle && nav) {
    toggle.addEventListener('click', () => nav.classList.toggle('open'));
  }
}

function initSearch() {
  const form = document.querySelector('.search-box');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const q = form.querySelector('input').value.trim();
      if (q) window.location.href = `shop.html?search=${encodeURIComponent(q)}`;
    });
  }
}

// ========== HOME ==========
function initHome() {
  renderProductGrid('#featured-products', getProducts().filter(p => p.featured).slice(0, 4));
  renderProductGrid('#bestsellers', getProducts().filter(p => p.bestseller).slice(0, 4));
  renderProductGrid('#new-arrivals', getProducts().filter(p => p.newArrival).slice(0, 4));
  renderProductGrid('#sale-products', getProducts().filter(p => p.badge === 'sale').slice(0, 4));
}

function renderProductGrid(selector, products) {
  const container = document.querySelector(selector);
  if (!container) return;
  
  container.innerHTML = products.map(p => `
    <div class="product-card">
      <div class="product-image">
        <a href="product.html?id=${p.id}">
          <img src="${p.images[0]}" alt="${p.name}" loading="lazy">
        </a>
        ${p.badge ? `<span class="product-badge ${p.badge}">${p.badge === 'sale' ? 'Giảm giá' : 'Mới'}</span>` : ''}
        <div class="product-actions">
          <button onclick="quickAdd(${p.id})" title="Thêm vào giỏ">
            <svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 01-8 0"/></svg>
          </button>
        </div>
      </div>
      <div class="product-info">
        <div class="product-category">${p.categoryName}</div>
        <a href="product.html?id=${p.id}" class="product-name">${p.name}</a>
        <div class="product-price">
          <span class="price-current">${formatPrice(p.price)}</span>
          ${p.comparePrice ? `<span class="price-original">${formatPrice(p.comparePrice)}</span>` : ''}
        </div>
      </div>
    </div>
  `).join('');
}

function quickAdd(productId) {
  const product = getProductById(productId);
  if (!product) return;
  const color = product.colors[0].name;
  const size = product.sizes[0];
  addToCart(productId, color, size, 1);
}

// ========== SHOP ==========
function initShop() {
  const params = new URLSearchParams(window.location.search);
  let products = getProducts();
  
  // Filter by category
  const cat = params.get('category');
  if (cat) {
    products = products.filter(p => p.category === cat);
    const title = document.querySelector('.page-header h1');
    if (title) {
      const names = {
        'do-ngu-nu': 'Đồ ngủ nữ',
        'do-ngu-nam': 'Đồ ngủ nam',
        'do-ngu-doi': 'Đồ ngủ đôi',
        'bo-suu-tap': 'Bộ sưu tập',
        'set-qua-tang': 'Set quà tặng',
        'ao-nu': 'Áo nữ',
        'quan-nu': 'Quần nữ',
        'vay-dam': 'Váy & Đầm',
        'ao-khoac': 'Áo khoác',
        'phu-kien': 'Phụ kiện'
      };
      title.textContent = names[cat] || 'Cửa hàng';
    }
  }
  
  // Search
  const search = params.get('search');
  if (search) {
    products = products.filter(p => 
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      (p.description || '').toLowerCase().includes(search.toLowerCase())
    );
  }
  
  // Sort
  const sortSelect = document.getElementById('sort-select');
  if (sortSelect) {
    sortSelect.addEventListener('change', () => {
      renderShopProducts(sortProducts(products, sortSelect.value));
    });
  }
  
  // Filters
  setupFilters(products);
  renderShopProducts(products);
  
  // Result count
  const countEl = document.getElementById('product-count');
  if (countEl) countEl.textContent = products.length;
}

function sortProducts(products, sort) {
  const arr = [...products];
  switch (sort) {
    case 'price-asc': return arr.sort((a, b) => a.price - b.price);
    case 'price-desc': return arr.sort((a, b) => b.price - a.price);
    case 'newest': return arr.sort((a, b) => (b.newArrival ? 1 : 0) -
