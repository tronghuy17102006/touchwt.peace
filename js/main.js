// touchwt.peace - Main JavaScript

document.addEventListener('DOMContentLoaded', () => {
  updateCartCount();
  initMobileMenu();
  initSearch();
  initPopups();
  initAccountIcon();

  // Page-specific init
  const page = document.body.dataset.page;
  if (page === 'home') initHome();
  if (page === 'shop') initShop();
  if (page === 'product') initProductDetail();
  if (page === 'cart') initCart();
  if (page === 'blog' || document.querySelector('.blog-grid')) initBlog();
  if (page === 'post') initPostDetail();
  if (page === 'account') initAccountPage();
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
  const products = [...getProducts()].reverse();
  renderProductGrid('#featured-products', products.filter(p => p.featured).slice(0, 8));
  renderProductGrid('#bestsellers', products.filter(p => p.bestseller).slice(0, 8));
  renderProductGrid('#new-arrivals', products.filter(p => p.newArrival).slice(0, 8));
  renderProductGrid('#sale-products', products.filter(p => p.badge === 'sale').slice(0, 8));
  setTimeout(showWelcomePopup, 500); // Hiện popup sau 0.5 giây khi vào trang chủ
}

function renderProductGrid(selector, products) {
  const container = document.querySelector(selector);
  if (!container) return;

  if (!products.length) {
    container.innerHTML = '<p style="grid-column:1/-1;text-align:center;color:var(--gray);padding:32px 0;">Chưa có sản phẩm nào.</p>';
    return;
  }

  container.innerHTML = products.map(p => `
    <div class="product-card">
      <div class="product-image">
        <a href="product.html?id=${p.id}">
          <img src="${(p.images && p.images[0]) || ''}" alt="${p.name}" loading="lazy">
        </a>
        ${p.badge ? `<span class="product-badge ${p.badge}">${p.badge === 'sale' ? 'Giảm giá' : 'Mới'}</span>` : ''}
        <div class="product-actions">
          <button onclick="quickAdd(${p.id})" title="Thêm vào giỏ">
            <svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 01-8 0"/></svg>
          </button>
        </div>
      </div>
      <div class="product-info">
        <div class="product-category">${p.categoryName || ''}</div>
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
  const color = (product.colors && product.colors[0]) ? product.colors[0].name : 'Mặc định';
  const size = (product.sizes && product.sizes[0]) ? product.sizes[0] : 'One Size';
  addToCart(productId, color, size, 1);
}

// ========== SHOP ==========
let currentShopProducts = [];

function initShop() {
  const params = new URLSearchParams(window.location.search);
  let products = [...getProducts()].reverse();

  // Filter by category
  const cat = params.get('category');
  // 1. Tự động gạch chân đúng mục trên thanh menu (Header Nav)
  const navLinks = document.querySelectorAll('.nav-list > li > a');
  navLinks.forEach(a => a.classList.remove('active'));
  if (cat) {
    if (['do-ngu', 'do-ngu-nu', 'do-ngu-nam', 'do-ngu-doi'].includes(cat)) {
      const link = document.querySelector('.nav-list a[href*="category=do-ngu"]');
      if (link) link.classList.add('active');
    } else {
      const link = document.querySelector(`.nav-list a[href*="category=${cat}"]`);
      if (link) link.classList.add('active');
    }
  }

  // 2. Tự động tích đúng nút tròn (radio) ở cột DANH MỤC bên trái
  const catRadios = document.querySelectorAll('input[name="category"]');
  if (catRadios.length) {
    catRadios.forEach(radio => {
      if (cat && radio.value === cat) {
        radio.checked = true;
      } else if (!cat && (radio.value === 'all' || radio.value === '')) {
        radio.checked = true;
      } else {
        radio.checked = false;
      }

      radio.addEventListener('change', () => {
        if (radio.value === 'all' || radio.value === '') {
          window.location.href = 'shop.html';
        } else {
          window.location.href = `shop.html?category=${radio.value}`;
        }
      });
    });
  }
  if (cat) {
    if (cat === 'do-ngu') {
      products = products.filter(p => ['do-ngu-nu', 'do-ngu-nam', 'do-ngu-doi'].includes(p.category));
    } else if (cat === 'khuyen-mai') {
      products = products.filter(p => p.badge === 'sale');
    } else {
      products = products.filter(p => p.category === cat);
    }

    const title = document.querySelector('.page-header h1');
    if (title) {
      const names = {
        'do-ngu': 'Đồ ngủ',
        'do-ngu-nu': 'Đồ ngủ nữ',
        'do-ngu-nam': 'Đồ ngủ nam',
        'do-ngu-doi': 'Đồ ngủ đôi',
        'bo-suu-tap': 'Bộ sưu tập',
        'set-qua-tang': 'Set quà tặng',
        'khuyen-mai': 'Khuyến mãi',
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
    const q = search.toLowerCase();
    products = products.filter(p =>
      p.name.toLowerCase().includes(q) ||
      (p.description || '').toLowerCase().includes(q) ||
      (p.sku || '').toLowerCase().includes(q)
    );
    const title = document.querySelector('.page-header h1');
    if (title) title.textContent = `Kết quả: "${search}"`;
  }

  currentShopProducts = products;

  // Sort
  const sortSelect = document.getElementById('sort-select');
  if (sortSelect) {
    sortSelect.addEventListener('change', () => {
      renderShopProducts(sortProducts(currentShopProducts, sortSelect.value));
    });
  }

  // Filters
  setupFilters(products);
  renderShopProducts(products);
}

function sortProducts(products, sort) {
  const arr = [...products];
  switch (sort) {
    case 'price-asc': return arr.sort((a, b) => a.price - b.price);
    case 'price-desc': return arr.sort((a, b) => b.price - a.price);
    case 'newest': return arr.sort((a, b) => (b.newArrival ? 1 : 0) - (a.newArrival ? 1 : 0));
    case 'bestseller': return arr.sort((a, b) => (b.bestseller ? 1 : 0) - (a.bestseller ? 1 : 0));
    default: return arr;
  }
}

function setupFilters(baseProducts) {
  const applyAllFilters = () => {
    let filtered = [...baseProducts];

    // Price filter
    const selectedPrices = Array.from(document.querySelectorAll('input[name="price"]:checked')).map(el => el.value);
    if (selectedPrices.length) {
      filtered = filtered.filter(p => {
        return selectedPrices.some(range => {
          if (range === '0-300') return p.price < 300000;
          if (range === '300-500') return p.price >= 300000 && p.price <= 500000;
          if (range === '500+') return p.price > 500000;
          return true;
        });
      });
    }

    // Color filter
    const activeColors = Array.from(document.querySelectorAll('.filters .color-swatch.active')).map(el => el.dataset.color);
    if (activeColors.length) {
      filtered = filtered.filter(p =>
        (p.colors || []).some(c => activeColors.includes(c.name))
      );
    }

    // Size filter
    const selectedSizes = Array.from(document.querySelectorAll('input[name="size"]:checked')).map(el => el.value);
    if (selectedSizes.length) {
      filtered = filtered.filter(p =>
        (p.sizes || []).some(s => selectedSizes.includes(s))
      );
    }

    currentShopProducts = filtered;
    const sortSelect = document.getElementById('sort-select');
    const sorted = sortSelect ? sortProducts(filtered, sortSelect.value) : filtered;
    renderShopProducts(sorted);
  };

  document.querySelectorAll('input[name="price"], input[name="size"]').forEach(el => {
    el.addEventListener('change', applyAllFilters);
  });

  document.querySelectorAll('.filters .color-swatch').forEach(el => {
    el.addEventListener('click', () => {
      el.classList.toggle('active');
      applyAllFilters();
    });
  });
}

function renderShopProducts(products) {
  const container = document.getElementById('shop-products');
  const countEl = document.getElementById('product-count');
  if (countEl) countEl.textContent = products.length;
  if (!container) return;

  if (!products.length) {
    container.innerHTML = `
      <div class="empty-state">
        <h2>Không tìm thấy sản phẩm</h2>
        <p>Thử chọn danh mục khác hoặc xóa bộ lọc để xem thêm sản phẩm.</p>
        <a href="shop.html" class="btn btn-primary">Xem tất cả</a>
      </div>
    `;
    return;
  }

  container.innerHTML = `
    <div class="product-grid" style="grid-template-columns: repeat(3, 1fr);">
      ${products.map(p => `
        <div class="product-card">
          <div class="product-image">
            <a href="product.html?id=${p.id}">
              <img src="${(p.images && p.images[0]) || ''}" alt="${p.name}" loading="lazy">
            </a>
            ${p.badge ? `<span class="product-badge ${p.badge}">${p.badge === 'sale' ? 'Giảm giá' : 'Mới'}</span>` : ''}
            <div class="product-actions">
              <button onclick="quickAdd(${p.id})" title="Thêm vào giỏ">
                <svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 01-8 0"/></svg>
              </button>
            </div>
          </div>
          <div class="product-info">
            <div class="product-category">${p.categoryName || ''}</div>
            <a href="product.html?id=${p.id}" class="product-name">${p.name}</a>
            <div class="product-price">
              <span class="price-current">${formatPrice(p.price)}</span>
              ${p.comparePrice ? `<span class="price-original">${formatPrice(p.comparePrice)}</span>` : ''}
            </div>
          </div>
        </div>
      `).join('')}
    </div>
  `;
}

// ========== PRODUCT DETAIL ==========
function initProductDetail() {
  const params = new URLSearchParams(window.location.search);
  const id = params.get('id');
  const product = id ? getProductById(id) : getProducts()[0];
  if (!product) return;

  document.title = `${product.name} | touchwt.peace`;
  document.getElementById('product-name').textContent = product.name;
  document.getElementById('product-sku').textContent = `Mã SP: ${product.sku || ''}`;
  document.getElementById('product-material').textContent = product.material || 'Cotton cao cấp';
  document.getElementById('product-care').textContent = product.care || 'Giặt máy nhẹ, không tẩy';
  document.getElementById('product-desc').textContent = product.description || '';
  // Tự động ẩn dòng "Hướng dẫn chọn size" nếu là Set quà tặng
  const sizeGuideEl = document.querySelector('.size-guide');
  if (sizeGuideEl && product.category === 'set-qua-tang') {
    sizeGuideEl.style.display = 'none';
  }
  const priceEl = document.getElementById('product-price');
  priceEl.innerHTML = `
    <span class="price-current">${formatPrice(product.price)}</span>
    ${product.comparePrice ? `<span class="price-original">${formatPrice(product.comparePrice)}</span>` : ''}
  `;

  // Gallery
  const images = (product.images && product.images.length) ? product.images : [''];
  const mainImg = document.getElementById('main-image');
  const thumbsEl = document.getElementById('gallery-thumbs');
  mainImg.src = images[0];
  thumbsEl.innerHTML = images.map((src, i) => `
    <img src="${src}" class="${i === 0 ? 'active' : ''}" onclick="selectImage(this, '${src}')" alt="Ảnh ${i + 1}">
  `).join('');

  // Colors
  let selectedColor = (product.colors && product.colors[0]) ? product.colors[0].name : 'Mặc định';
  const colorEl = document.getElementById('color-options');
  colorEl.innerHTML = (product.colors || []).map((c, i) => `
    <div class="color-swatch ${i === 0 ? 'active' : ''}"
         style="background:${c.code || '#E8DFD0'};border:1px solid #ddd"
         title="${c.name}"
         data-color="${c.name}"
         data-image="${c.image || ''}"></div>
  `).join('');
  colorEl.querySelectorAll('.color-swatch').forEach((sw, i) => {
    sw.addEventListener('click', () => {
      colorEl.querySelectorAll('.color-swatch').forEach(s => s.classList.remove('active'));
      sw.classList.add('active');
      selectedColor = sw.dataset.color;

      // Tự động đổi ảnh chính khi bấm chọn màu
      const thumbs = thumbsEl.querySelectorAll('img');
      const colorImg = sw.dataset.image;

      if (colorImg) {
        mainImg.src = colorImg;
        thumbs.forEach(img => {
          img.classList.toggle('active', img.getAttribute('src') === colorImg);
        });
      } else {
        // Nếu nút màu chưa gắn link ảnh riêng, tự động map vào các ảnh cuối (bỏ qua ảnh bìa đầu)
        const offset = Math.max(0, thumbs.length - colorEl.querySelectorAll('.color-swatch').length);
        const targetThumb = thumbs[i + offset];
        if (targetThumb) {
          mainImg.src = targetThumb.getAttribute('src');
          thumbs.forEach(img => img.classList.remove('active'));
          targetThumb.classList.add('active');
        }
      }
    });
  });

  // Sizes
  const sizes = (product.sizes && product.sizes.length) ? product.sizes : ['One Size'];
  let selectedSize = sizes[0];
  const sizeEl = document.getElementById('size-options');
  sizeEl.innerHTML = sizes.map((s, i) => `
    <button type="button" class="size-btn ${i === 0 ? 'active' : ''}" data-size="${s}">${s}</button>
  `).join('');
  sizeEl.querySelectorAll('.size-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      sizeEl.querySelectorAll('.size-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      selectedSize = btn.dataset.size;
    });
  });

  // Buttons
  document.getElementById('add-to-cart').addEventListener('click', () => {
    const qty = parseInt(document.getElementById('quantity').value) || 1;
    addToCart(product.id, selectedColor, selectedSize, qty);
  });

  document.getElementById('buy-now').addEventListener('click', () => {
    const qty = parseInt(document.getElementById('quantity').value) || 1;
    addToCart(product.id, selectedColor, selectedSize, qty);
    window.location.href = 'cart.html';
  });

  // Related products
  const related = getProducts().filter(p => p.id !== product.id).slice(0, 4);
  renderProductGrid('#related-products', related);
}

function selectImage(thumb, src) {
  document.getElementById('main-image').src = src;
  document.querySelectorAll('#gallery-thumbs img').forEach(img => img.classList.remove('active'));
  thumb.classList.add('active');
}

function changeQty(delta) {
  const input = document.getElementById('quantity');
  if (!input) return;
  let val = parseInt(input.value) + delta;
  if (val < 1) val = 1;
  input.value = val;
}

// ========== CART ==========
let cartDiscount = 0;

function initCart() {
  renderCart();

  const applyBtn = document.getElementById('apply-coupon');
  if (applyBtn) {
    applyBtn.addEventListener('click', () => {
      const code = document.getElementById('coupon-code').value.trim();
      const msgEl = document.getElementById('coupon-message');
      const subtotal = getCartTotal();
      const res = applyPromo(code, subtotal);
      if (res.valid) {
        cartDiscount = res.discount || 0;
        msgEl.style.color = 'var(--success)';
        msgEl.textContent = res.message;
      } else {
        cartDiscount = 0;
        msgEl.style.color = '#c44';
        msgEl.textContent = res.message;
      }
      renderCartSummary();
    });
  }

  const checkoutBtn = document.getElementById('checkout-btn');
  if (checkoutBtn) {
    checkoutBtn.addEventListener('click', () => {
     const cart = getCart();
      if (!cart.length) {
        showToast('Giỏ hàng đang trống!');
        return;
      }
      // Lưu đơn hàng vào tài khoản
      const orders = JSON.parse(localStorage.getItem('tp_orders') || '[]');
      const total = Math.max(0, getCartTotal() + (getCartTotal() >= 699000 ? 0 : 30000) - cartDiscount);
      orders.unshift({
        id: 'TP' + Date.now().toString().slice(-6),
        date: new Date().toLocaleDateString('vi-VN'),
        status: 'da-dat',
        items: cart,
        total: total
      });
      localStorage.setItem('tp_orders', JSON.stringify(orders));

      alert('Đặt hàng thành công! Cảm ơn bạn đã mua sắm tại touchwt.peace.');
      saveCart([]);
      cartDiscount = 0;
      renderCart();
    });
  }
}

function renderCart() {
  const cart = getCart();
  const container = document.getElementById('cart-items');
  if (!container) return;

  if (!cart.length) {
    container.innerHTML = `
      <div class="empty-state">
        <h2>Giỏ hàng của bạn đang trống</h2>
        <p>Khám phá thêm những sản phẩm mới nhất tại cửa hàng.</p>
        <a href="shop.html" class="btn btn-primary">Tiếp tục mua sắm</a>
      </div>
    `;
    renderCartSummary();
    return;
  }

  container.innerHTML = cart.map((item, i) => `
    <div class="cart-item">
      <img src="${item.image}" alt="${item.name}">
      <div class="cart-item-info">
        <h3>${item.name}</h3>
        <p>Màu: ${item.color} · Size: ${item.size}</p>
        <div class="quantity-selector" style="margin:8px 0 0;">
          <button onclick="updateCartQty(${i}, ${item.quantity - 1})">−</button>
          <input type="text" value="${item.quantity}" readonly>
          <button onclick="updateCartQty(${i}, ${item.quantity + 1})">+</button>
        </div>
      </div>
      <div class="cart-item-price">
        <div class="price">${formatPrice(item.price * item.quantity)}</div>
        <button class="remove-item" onclick="removeCartItem(${i})">Xóa</button>
      </div>
    </div>
  `).join('');

  renderCartSummary();
}

function updateCartQty(index, qty) {
  updateCartItem(index, qty);
  renderCart();
}

function removeCartItem(index) {
  removeFromCart(index);
  renderCart();
}

function renderCartSummary() {
  const subtotal = getCartTotal();
  const shipping = subtotal === 0 || subtotal >= 699000 ? 0 : 30000;
  const total = Math.max(0, subtotal + shipping - cartDiscount);

  const subEl = document.getElementById('summary-subtotal');
  const shipEl = document.getElementById('summary-shipping');
  const discEl = document.getElementById('summary-discount');
  const totalEl = document.getElementById('summary-total');

  if (subEl) subEl.textContent = formatPrice(subtotal);
  if (shipEl) shipEl.textContent = shipping === 0 ? 'Miễn phí' : formatPrice(shipping);
  if (discEl) discEl.textContent = '-' + formatPrice(cartDiscount);
  if (totalEl) totalEl.textContent = formatPrice(total);
}

// ========== BLOG ==========
function initBlog() {
  const container = document.querySelector('.blog-grid');
  if (!container || typeof getPosts !== 'function') return;
  const posts = getPosts();
  if (!posts.length) return;

  container.innerHTML = posts.map(post => `
    <article class="blog-card">
      <img src="${post.image}" alt="${post.title}">
      <div class="blog-card-body">
        <div class="date">${post.date || ''}</div>
        <h3>${post.title}</h3>
        <p>${post.excerpt || ''}</p>
        <a href="${post.link || '#'}" class="btn btn-sm btn-outline">Đọc tiếp</a>
      </div>
    </article>
  `).join('');
}

// ========== POPUPS ==========
function initPopups() {
  // Đã bỏ sự kiện bấm ra ngoài để người xem chủ động bấm nút X tắt popup
}

// ========== HERO BANNER SLIDER ==========
let currentSlide = 0;
let slideTimer;

function goToSlide(index) {
  const slides = document.querySelectorAll('.hero-slider .slide');
  const dots = document.querySelectorAll('.slider-dots .dot');
  if (!slides.length) return;

  slides[currentSlide].classList.remove('active');
  if (dots[currentSlide]) dots[currentSlide].classList.remove('active');

  currentSlide = (index + slides.length) % slides.length;

  slides[currentSlide].classList.add('active');
  if (dots[currentSlide]) dots[currentSlide].classList.add('active');

  // Reset lại bộ đếm mỗi khi khách bấm chọn chấm tròn
  clearInterval(slideTimer);
  slideTimer = setInterval(() => goToSlide(currentSlide + 1), 4000);
}

if (document.querySelector('.hero-slider')) {
  slideTimer = setInterval(() => goToSlide(currentSlide + 1), 4000);
}

// ========== HƯỚNG DẪN CHỌN SIZE TỰ ĐỘNG THEO DANH MỤC ==========
function showSizeGuide() {
  const overlay = document.getElementById('popup-overlay');
  const content = document.getElementById('popup-content');
  if (!overlay || !content) return;

  // Lấy thông tin sản phẩm đang xem từ đường dẫn URL (?id=...)
  const params = new URLSearchParams(window.location.search);
  const id = params.get('id');
  const product = id ? getProductById(id) : getProducts()[0];
  const cat = product ? product.category : '';
  if (cat === 'set-qua-tang') return;

  let bodyHTML = '';

  if (cat === 'do-ngu-nu') {
    bodyHTML = `
      <p style="font-weight: 600; margin-bottom: 8px;">Bảng size Nữ</p>
      <img src="images/size-nu.jpg" alt="Bảng size nữ" style="width: 100%; height: auto; border-radius: 8px; display: block;">
    `;
  } else if (cat === 'do-ngu-nam') {
    bodyHTML = `
      <p style="font-weight: 600; margin-bottom: 8px;">Bảng size Nam</p>
      <img src="images/size-nam.jpg" alt="Bảng size nam" style="width: 100%; height: auto; border-radius: 8px; display: block;">
    `;
  } else {
    // Đồ ngủ đôi, Bộ sưu tập, ... -> Hiện cả 2 bảng
    bodyHTML = `
      <p style="font-weight: 600; margin-bottom: 8px;">1. Bảng size Nữ</p>
      <img src="images/size-nu.jpg" alt="Bảng size nữ" style="width: 100%; height: auto; border-radius: 8px; display: block; margin-bottom: 20px;">
      <p style="font-weight: 600; margin-bottom: 8px;">2. Bảng size Nam</p>
      <img src="images/size-nam.jpg" alt="Bảng size nam" style="width: 100%; height: auto; border-radius: 8px; display: block;">
    `;
  }

  content.style.maxWidth = '650px';
  content.style.maxHeight = '85vh';
  content.style.overflowY = 'auto';
  content.innerHTML = `
    <button class="popup-close" onclick="document.getElementById('popup-overlay').classList.remove('show')">&times;</button>
    <h3 style="margin-bottom: 16px;">Hướng dẫn chọn size</h3>
    ${bodyHTML}
  `;
  overlay.classList.add('show');
}

// ========== POPUP TỰ ĐỘNG HIỆN KHI VÀO WEB ==========
function showWelcomePopup() {
  if (document.body.dataset.page !== 'home') return;

  const overlay = document.getElementById('popup-overlay');
  const content = document.getElementById('popup-content');
  if (!overlay || !content) return;

  content.style.maxWidth = '500px';
  content.style.padding = '0';
  content.style.background = 'transparent';
  content.style.position = 'relative';
  content.innerHTML = `
    <button type="button" class="popup-close" onclick="document.getElementById('popup-overlay').classList.remove('show')" style="position: absolute; top: 8px; right: 8px; background: rgba(0,0,0,0.7); color: #fff; border: none; width: 32px; height: 32px; border-radius: 50%; font-size: 20px; line-height: 1; cursor: pointer; z-index: 10;">&times;</button>
    <a href="shop.html">
      <img src="images/pop-up.webp" alt="Khuyến mãi touchwt.peace" style="width: 100%; height: auto; border-radius: 10px; display: block;">
    </a>
  `;

  overlay.classList.add('show');
}
// ========== CHI TIẾT BÀI VIẾT ==========
function initPostDetail() {
  const container = document.getElementById('post-detail');
  if (!container || typeof getPosts !== 'function') return;

  const params = new URLSearchParams(window.location.search);
  const id = params.get('id');
  const posts = getPosts();
  const post = posts.find(p => String(p.id) === String(id)) || posts[0];

  if (!post) {
    container.innerHTML = '<h2>Không tìm thấy bài viết</h2><a href="blog.html" class="btn btn-primary">Quay lại</a>';
    return;
  }

  document.title = `${post.title} | touchwt.peace`;
  container.innerHTML = `
    <div style="color: var(--gray); margin-bottom: 8px;">${post.date || ''}</div>
    <h1 style="margin-bottom: 20px;">${post.title}</h1>
    ${post.image ? `<img src="${post.image}" alt="${post.title}" style="width:100%; border-radius:10px; margin-bottom:24px;">` : ''}
    <div style="line-height: 1.8; font-size: 16px;">${post.content || post.excerpt || ''}</div>
    <hr style="margin: 32px 0;">
    <div style="display:flex; gap:12px; flex-wrap:wrap;">
      <a href="index.html" class="btn btn-outline">← Về trang chủ</a>
      <a href="shop.html" class="btn btn-primary">Xem tất cả sản phẩm</a>
    </div>
  `;
}
// ========== TÀI KHOẢN & ĐĂNG NHẬP ==========
function getCurrentUser() {
  try { return JSON.parse(localStorage.getItem('tp_user')); } catch { return null; }
}

function initAccountIcon() {
  const icon = document.querySelector('.header-actions a[href*="admin"], .header-actions a[title*="Tài khoản"]');
  if (!icon) return;

  icon.addEventListener('click', (e) => {
    e.preventDefault();
    if (getCurrentUser()) {
      // Đã đăng nhập -> vào thẳng trang tài khoản
      window.location.href = 'account.html';
    } else {
      // Chưa đăng nhập -> mở popup đăng nhập/đăng ký
      showAuthModal();
    }
  });
}

function showAuthModal(tab = 'login') {
  let overlay = document.getElementById('popup-overlay');
  let content = document.getElementById('popup-content');
  if (!overlay || !content) return;

  content.style.maxWidth = '400px';
  content.style.padding = '28px';
  content.style.background = '#fff';
  content.innerHTML = `
    <button type="button" class="popup-close" onclick="document.getElementById('popup-overlay').classList.remove('show')" style="position:absolute;top:10px;right:12px;background:none;border:none;font-size:24px;cursor:pointer;">&times;</button>
    <div style="display:flex;gap:12px;margin-bottom:20px;border-bottom:1px solid #eee;padding-bottom:10px;">
      <button type="button" onclick="showAuthModal('login')" style="background:none;border:none;font-weight:${tab==='login'?'700':'400'};font-size:16px;cursor:pointer;color:${tab==='login'?'#000':'#888'};">Đăng nhập</button>
      <button type="button" onclick="showAuthModal('register')" style="background:none;border:none;font-weight:${tab==='register'?'700':'400'};font-size:16px;cursor:pointer;color:${tab==='register'?'#000':'#888'};">Đăng ký</button>
    </div>
    <form onsubmit="handleAuthSubmit(event, '${tab}')">
      ${tab === 'register' ? `<div style="margin-bottom:12px;"><input id="auth-name" type="text" placeholder="Họ và tên" required style="width:100%;padding:10px;border:1px solid #ddd;border-radius:8px;"></div>` : ''}
      <div style="margin-bottom:12px;"><input id="auth-email" type="email" placeholder="Email của bạn" required style="width:100%;padding:10px;border:1px solid #ddd;border-radius:8px;"></div>
      <div style="margin-bottom:16px;"><input id="auth-pass" type="password" placeholder="Mật khẩu" required style="width:100%;padding:10px;border:1px solid #ddd;border-radius:8px;"></div>
      <button type="submit" class="btn btn-primary" style="width:100%;">${tab === 'login' ? 'Đăng nhập' : 'Tạo tài khoản'}</button>
    </form>
  `;
  overlay.classList.add('show');
}

function handleAuthSubmit(e, tab) {
  e.preventDefault();
  const email = document.getElementById('auth-email').value.trim();
  const name = tab === 'register' ? document.getElementById('auth-name').value.trim() : email.split('@')[0];
  const existing = getCurrentUser() || {};
  const user = {
    name: existing.email === email && existing.name ? existing.name : name,
    email: email,
    phone: existing.phone || '',
    address: existing.address || ''
  };
  localStorage.setItem('tp_user', JSON.stringify(user));
  document.getElementById('popup-overlay').classList.remove('show');
  window.location.href = 'account.html';
}

function initAccountPage() {
  const user = getCurrentUser();
  if (!user) {
    window.location.href = 'index.html';
    return;
  }
  document.getElementById('acc-name-display').textContent = user.name;
  document.getElementById('acc-email-display').textContent = user.email;
  document.getElementById('acc-avatar').textContent = (user.name || 'U')[0].toUpperCase();

  document.getElementById('prof-name').value = user.name || '';
  document.getElementById('prof-email').value = user.email || '';
  document.getElementById('prof-phone').value = user.phone || '';
  document.getElementById('prof-address').value = user.address || '';

  filterOrders('da-dat');
}

function switchAccountSection(sec) {
  document.querySelectorAll('.account-nav button[data-section]').forEach(b => b.classList.toggle('active', b.dataset.section === sec));
  document.getElementById('section-orders').style.display = sec === 'orders' ? 'block' : 'none';
  document.getElementById('section-profile').style.display = sec === 'profile' ? 'block' : 'none';
}

function filterOrders(status) {
  document.querySelectorAll('.order-tab').forEach(b => b.classList.toggle('active', b.dataset.status === status));
  const list = document.getElementById('orders-list');
  const orders = JSON.parse(localStorage.getItem('tp_orders') || '[]').filter(o => o.status === status);

  const labels = {
    'da-dat': 'Đã đặt',
    'dang-giao': 'Đang giao',
    'da-giao': 'Đã giao',
    'da-nhan': 'Đã nhận hàng',
    'tra-hang': 'Trả hàng & hoàn tiền'
  };

  if (!orders.length) {
    list.innerHTML = `<p style="color:#888;text-align:center;padding:32px 0;">Chưa có đơn hàng nào ở mục "${labels[status]}".</p>`;
    return;
  }

  list.innerHTML = orders.map(o => `
    <div class="order-card">
      <div class="order-card-head">
        <span>Mã đơn: #${o.id} · ${o.date}</span>
        <span class="order-status">${labels[o.status]}</span>
      </div>
      ${o.items.map(it => `
        <div style="display:flex;gap:12px;align-items:center;margin-bottom:8px;">
          <img src="${it.image}" style="width:48px;height:48px;object-fit:cover;border-radius:6px;">
          <div style="flex:1;">
            <div style="font-size:14px;font-weight:500;">${it.name}</div>
            <div style="font-size:12px;color:#777;">${it.color} · Size ${it.size} × ${it.quantity}</div>
          </div>
          <div style="font-size:14px;font-weight:600;">${formatPrice(it.price * it.quantity)}</div>
        </div>
      `).join('')}
      <div style="text-align:right;border-top:1px solid #f0f0f0;padding-top:10px;margin-top:8px;">
        Tổng tiền: <strong>${formatPrice(o.total)}</strong>
      </div>
    </div>
  `).join('');
}

function saveUserProfile(e) {
  e.preventDefault();
  const user = {
    name: document.getElementById('prof-name').value.trim(),
    email: document.getElementById('prof-email').value.trim(),
    phone: document.getElementById('prof-phone').value.trim(),
    address: document.getElementById('prof-address').value.trim()
  };
  localStorage.setItem('tp_user', JSON.stringify(user));
  document.getElementById('acc-name-display').textContent = user.name;
  document.getElementById('acc-email-display').textContent = user.email;
  document.getElementById('acc-avatar').textContent = (user.name || 'U')[0].toUpperCase();
  document.getElementById('prof-msg').textContent = 'Đã lưu thông tin!';
  setTimeout(() => { document.getElementById('prof-msg').textContent = ''; }, 2500);
}

function logoutUser() {
  localStorage.removeItem('tp_user');
  window.location.href = 'index.html';
}
