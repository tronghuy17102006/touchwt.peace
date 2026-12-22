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
  let products = [...getProducts()].sort((a, b) => a.price - b.price);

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
  document.getElementById('product-desc').style.whiteSpace = 'pre-line';
  const descEl = document.getElementById('product-desc');
descEl.textContent = product.description || '';
descEl.style.whiteSpace = 'pre-line';
descEl.style.lineHeight = '1.7';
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
       const colorCount = colorEl.querySelectorAll('.color-swatch').length;
        const offset = thumbs.length > colorCount ? 1 : 0;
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
      if (!getCart().length) {
        showToast('Giỏ hàng đang trống!');
        return;
      }
      if (!getCurrentUser()) {
        // Chưa đăng nhập -> mở đăng nhập/đăng ký, xong sẽ quay lại mở popup thanh toán
        sessionStorage.setItem('tp_pending_checkout', 'true');
        showAuthModal('login', true);
        return;
      }
      showCheckoutPopup();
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
 if (!posts.length) {
  container.innerHTML = '<p style="grid-column:1/-1;text-align:center;color:var(--gray);padding:32px 0;">Chưa có bài viết nào.</p>';
  return;
}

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
      <img src="images/pop up2.png" alt="Khuyến mãi touchwt.peace" style="width: 100%; height: auto; border-radius: 10px; display: block;">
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
// ========== TÀI KHOẢN & ĐĂNG NHẬP (ĐỒNG BỘ TOÀN BỘ TRANG) ==========
function getCurrentUser() {
  try {
    return JSON.parse(localStorage.getItem('tp_user'));
  } catch {
    return null;
  }
}

function getRegisteredAccounts() {
  try {
    return JSON.parse(localStorage.getItem('tp_accounts') || '[]');
  } catch {
    return [];
  }
}

function initAccountIcon() {
  // Bắt tất cả icon người ở header (kể cả trang cart.html, shop.html, product.html...)
  const icons = document.querySelectorAll(
    '.header-actions a[href*="admin"], .header-actions a[href*="login"], .header-actions a[href*="account"], .header-actions a[title*="Tài khoản"]'
  );
  if (!icons.length) return;

  icons.forEach(icon => {
    // Luôn gán lại sự kiện click để không bị chuyển nhầm sang login.html
    icon.addEventListener('click', (e) => {
      e.preventDefault();
      if (getCurrentUser()) {
        // Đã đăng nhập -> vào thẳng trang tài khoản, không bắt đăng nhập lại
        window.location.href = 'account.html';
      } else {
        // Chưa đăng nhập -> mở popup đăng nhập/đăng ký đồng bộ
        showAuthModal('login', false);
      }
    });
  });
}

function showAuthModal(tab = 'login', fromCheckout = false) {
  let overlay = document.getElementById('popup-overlay');
  let content = document.getElementById('popup-content');
  if (!overlay || !content) return;

  content.style.maxWidth = '400px';
  content.style.padding = '28px';
  content.style.background = '#fff';
  content.style.maxHeight = '90vh';
  content.style.overflowY = 'auto';
  content.innerHTML = `
    <button type="button" class="popup-close" onclick="document.getElementById('popup-overlay').classList.remove('show')" style="position:absolute;top:10px;right:12px;background:none;border:none;font-size:24px;cursor:pointer;">&times;</button>
    <div style="display:flex;gap:12px;margin-bottom:20px;border-bottom:1px solid #eee;padding-bottom:10px;">
      <button type="button" onclick="showAuthModal('login', ${fromCheckout})" style="background:none;border:none;font-weight:${tab==='login'?'700':'400'};font-size:16px;cursor:pointer;color:${tab==='login'?'#000':'#888'};">Đăng nhập</button>
      <button type="button" onclick="showAuthModal('register', ${fromCheckout})" style="background:none;border:none;font-weight:${tab==='register'?'700':'400'};font-size:16px;cursor:pointer;color:${tab==='register'?'#000':'#888'};">Đăng ký</button>
    </div>
    ${fromCheckout ? '<p style="font-size:13px;color:#666;margin-bottom:12px;">Vui lòng đăng nhập hoặc đăng ký để tiếp tục thanh toán.</p>' : ''}
    <div id="auth-error" style="color:#c44;font-size:13px;margin-bottom:10px;display:none;"></div>
    <form onsubmit="handleAuthSubmit(event, '${tab}', ${fromCheckout})">
      ${tab === 'register' ? `<div style="margin-bottom:12px;"><input id="auth-name" type="text" placeholder="Họ và tên" required style="width:100%;padding:10px;border:1px solid #ddd;border-radius:8px;"></div>` : ''}
      <div style="margin-bottom:12px;"><input id="auth-email" type="email" placeholder="Email của bạn" required style="width:100%;padding:10px;border:1px solid #ddd;border-radius:8px;"></div>
      <div style="margin-bottom:16px;"><input id="auth-pass" type="password" placeholder="Mật khẩu" required style="width:100%;padding:10px;border:1px solid #ddd;border-radius:8px;"></div>
      <button type="submit" class="btn btn-primary" style="width:100%;">${tab === 'login' ? 'Đăng nhập' : 'Tạo tài khoản'}</button>
    </form>
  `;
  overlay.classList.add('show');
}

function handleAuthSubmit(e, tab, fromCheckout = false) {
  e.preventDefault();
  const email = document.getElementById('auth-email').value.trim().toLowerCase();
  const password = document.getElementById('auth-pass').value;
  const errEl = document.getElementById('auth-error');
  const accounts = getRegisteredAccounts();

  let user = null;

  if (tab === 'register') {
    const name = document.getElementById('auth-name').value.trim();
    const existed = accounts.find(a => a.email === email);
    if (existed) {
      if (errEl) {
        errEl.textContent = 'Email này đã được đăng ký, vui lòng chuyển sang tab Đăng nhập!';
        errEl.style.display = 'block';
      }
      return;
    }
    user = { name, email, password, phone: '', address: '' };
    accounts.push(user);
    localStorage.setItem('tp_accounts', JSON.stringify(accounts));
  } else {
    // Đăng nhập: kiểm tra đúng email & mật khẩu đã lưu
    const found = accounts.find(a => a.email === email);
    if (found) {
      if (found.password !== password) {
        if (errEl) {
          errEl.textContent = 'Mật khẩu không chính xác!';
          errEl.style.display = 'block';
        }
        return;
      }
      user = found;
    } else {
      // Nếu là tài khoản cũ chưa từng lưu vào tp_accounts -> tự lưu đồng bộ luôn
      const name = email.split('@')[0];
      user = { name, email, password, phone: '', address: '' };
      accounts.push(user);
      localStorage.setItem('tp_accounts', JSON.stringify(accounts));
    }
  }

  // Lưu trạng thái đăng nhập chung cho toàn bộ trang
  localStorage.setItem('tp_user', JSON.stringify(user));

  // Nếu vừa đăng nhập từ trang Giỏ hàng -> mở luôn popup thanh toán
  if (fromCheckout || sessionStorage.getItem('tp_pending_checkout') === 'true') {
    sessionStorage.removeItem('tp_pending_checkout');
    showCheckoutPopup();
  } else {
    document.getElementById('popup-overlay').classList.remove('show');
    window.location.href = 'account.html';
  }
}
// ========== POPUP THANH TOÁN & LIÊN KẾT NGÂN HÀNG ==========
function showCheckoutPopup() {
  const overlay = document.getElementById('popup-overlay');
  const content = document.getElementById('popup-content');
  if (!overlay || !content) return;

  const user = getCurrentUser() || {};
  const linkedBanks = JSON.parse(localStorage.getItem('tp_linked_banks') || '[]');
  const subtotal = getCartTotal();
  const shipping = subtotal === 0 || subtotal >= 699000 ? 0 : 30000;
  const total = Math.max(0, subtotal + shipping - cartDiscount);

  // Tự tính thời gian giao hàng dự kiến (3 - 5 ngày)
  const d1 = new Date(); d1.setDate(d1.getDate() + 3);
  const d2 = new Date(); d2.setDate(d2.getDate() + 5);
  const estDelivery = `${d1.toLocaleDateString('vi-VN')} – ${d2.toLocaleDateString('vi-VN')}`;

  content.style.maxWidth = '540px';
  content.style.width = '94%';
  content.style.padding = '24px';
  content.style.background = '#fff';
  content.style.maxHeight = '90vh';
  content.style.overflowY = 'auto';
  content.style.borderRadius = '12px';
  content.style.textAlign = 'left';

  content.innerHTML = `
    <button type="button" class="popup-close" onclick="document.getElementById('popup-overlay').classList.remove('show')" style="position:absolute;top:12px;right:14px;background:none;border:none;font-size:24px;cursor:pointer;">&times;</button>
    <h3 style="margin-bottom:18px;font-size:20px;">Thông tin thanh toán</h3>

    <form id="checkout-form" onsubmit="submitCheckoutOrder(event)">
      <!-- 2 cột: Họ tên & SĐT giống bố cục ảnh 2 -->
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-bottom:12px;">
        <div>
          <label style="font-size:12px;color:#666;display:block;margin-bottom:4px;">Họ và tên *</label>
          <input type="text" id="co-name" value="${user.name || ''}" placeholder="Nguyễn Văn A" required style="width:100%;padding:10px;border:1px solid #ddd;border-radius:6px;font-size:14px;">
        </div>
        <div>
          <label style="font-size:12px;color:#666;display:block;margin-bottom:4px;">Số điện thoại *</label>
          <input type="tel" id="co-phone" value="${user.phone || ''}" placeholder="(+84) ..." required style="width:100%;padding:10px;border:1px solid #ddd;border-radius:6px;font-size:14px;">
        </div>
      </div>

     <!-- Tỉnh/Thành phố, Quận/Huyện -->
      <div style="margin-bottom:12px;">
        <label style="font-size:12px;color:#666;display:block;margin-bottom:4px;">Tỉnh/Thành Phố, Quận/Huyện *</label>
        <input type="text" id="co-city" oninput="updateDeliveryEstimate()" placeholder="Ví dụ: Thành phố Hà Nội, Phường Kim Liên" required style="width:100%;padding:10px;border:1px solid #ddd;border-radius:6px;font-size:14px;">
      </div>

      <!-- Địa chỉ cụ thể -->
      <div style="margin-bottom:12px;">
        <label style="font-size:12px;color:#666;display:block;margin-bottom:4px;">Địa chỉ cụ thể *</label>
        <input type="text" id="co-address" oninput="updateDeliveryEstimate()" value="${user.address || ''}" placeholder="Số nhà, ngách, ngõ, tên đường..." required style="width:100%;padding:10px;border:1px solid #ddd;border-radius:6px;font-size:14px;">
      </div>

      <!-- Loại địa chỉ (Nhà Riêng / Văn Phòng) -->
      <div style="margin-bottom:14px;">
        <span style="font-size:13px;color:#555;display:block;margin-bottom:6px;">Loại địa chỉ:</span>
        <div style="display:flex;gap:10px;">
          <button type="button" class="co-addr-type active" data-type="Nhà Riêng" onclick="selectAddrType(this)" style="padding:7px 14px;border:1px solid #1a1a1a;background:#fff;color:#1a1a1a;border-radius:6px;cursor:pointer;font-size:13px;font-weight:600;">Nhà Riêng</button>
          <button type="button" class="co-addr-type" data-type="Văn Phòng" onclick="selectAddrType(this)" style="padding:7px 14px;border:1px solid #ddd;background:#fff;color:#555;border-radius:6px;cursor:pointer;font-size:13px;">Văn Phòng</button>
        </div>
        <input type="hidden" id="co-addr-type" value="Nhà Riêng">
      </div>

     <!-- Thời gian giao hàng dự kiến (chỉ hiện sau khi nhập địa chỉ) -->
      <div id="co-delivery-box" style="display:none;padding:4px 0;margin-bottom:16px;font-size:13px;color:#333;line-height:1.6;">
        <div><strong>Thời gian giao hàng dự kiến:</strong> ${estDelivery}</div>
        <div style="color:#666;">Vận chuyển nhanh</div>
      </div>

      <!-- Phương thức thanh toán -->
      <div style="margin-bottom:16px;">
        <label style="font-size:14px;font-weight:600;display:block;margin-bottom:8px;">Phương thức thanh toán</label>

       <label style="display:flex;align-items:center;gap:10px;padding:12px;border:1px solid #ddd;border-radius:8px;margin-bottom:8px;cursor:pointer;font-size:14px;text-align:left;justify-content:flex-start;">
          <input type="radio" name="co-payment" value="COD" checked onchange="toggleBankSection(false)" style="width:auto !important;margin:0;flex-shrink:0;">
          <span><strong>COD</strong> – Thanh toán khi nhận hàng</span>
        </label>

      <label style="display:flex;align-items:center;gap:10px;padding:12px;border:1px solid #ddd;border-radius:8px;margin-bottom:8px;cursor:pointer;font-size:14px;text-align:left;justify-content:flex-start;">
          <input type="radio" name="co-payment" value="BANK" onchange="toggleBankSection(true)" style="width:auto !important;margin:0;flex-shrink:0;">
          <span><strong>Ngân hàng liên kết</strong></span>
        </label>

        <!-- Khu vực chọn/thêm ngân hàng liên kết -->
        <div id="co-bank-section" style="display:none;padding:10px 12px;background:#fafafa;border:1px dashed #ccc;border-radius:8px;margin-bottom:8px;">
          ${linkedBanks.length ? `
            <div style="font-size:12px;color:#666;margin-bottom:6px;">Ngân hàng đã liên kết:</div>
            <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:8px;">
              ${linkedBanks.map((b, i) => `
                <label style="display:inline-flex;align-items:center;gap:4px;padding:5px 10px;border:1px solid #1a1a1a;border-radius:16px;font-size:12px;cursor:pointer;background:#fff;">
                  <input type="radio" name="co-bank-name" value="${b}" ${i===0?'checked':''}> ${b}
                </label>
              `).join('')}
            </div>
          ` : `<div style="font-size:12px;color:#888;margin-bottom:8px;">Chưa có ngân hàng liên kết.</div>`}

          <button type="button" onclick="toggleAddBankList()" style="background:none;border:1px solid #1a1a1a;color:#1a1a1a;padding:5px 10px;border-radius:6px;font-size:12px;cursor:pointer;font-weight:600;">+ Thêm ngân hàng liên kết</button>

          <div id="co-add-bank-list" style="display:none;margin-top:10px;padding-top:10px;border-top:1px solid #eee;">
            <div style="font-size:12px;color:#555;margin-bottom:6px;">Chọn ngân hàng để liên kết:</div>
            <div style="display:flex;flex-wrap:wrap;gap:6px;">
              ${['BIDV','Agribank','VietcomBank','ViettinBank','MB Bank','Techcombank','VIB'].map(bank => `
                <button type="button" onclick="linkNewBank('${bank}')" style="padding:6px 10px;border:1px solid #ddd;background:#fff;border-radius:6px;font-size:12px;cursor:pointer;">+ ${bank}</button>
              `).join('')}
            </div>
          </div>
        </div>

        <label style="display:flex;align-items:center;gap:10px;padding:12px;border:1px solid #ddd;border-radius:8px;cursor:pointer;font-size:14px;text-align:left;justify-content:flex-start;">
          <input type="radio" name="co-payment" value="MoMo" onchange="toggleBankSection(false)" style="width:auto !important;margin:0;flex-shrink:0;">
          <span><strong>Ví điện tử MoMo</strong></span>
        </label>
      </div>

      <div style="display:flex;justify-content:space-between;align-items:center;border-top:1px solid #eee;padding-top:14px;margin-top:10px;">
        <div>
          <span style="font-size:13px;color:#666;">Tổng thanh toán:</span>
          <div style="font-size:18px;font-weight:700;">${formatPrice(total)}</div>
        </div>
        <div style="display:flex;gap:8px;">
          <button type="button" onclick="document.getElementById('popup-overlay').classList.remove('show')" style="padding:10px 16px;border:1px solid #ddd;background:#fff;border-radius:6px;cursor:pointer;">Trở lại</button>
          <button type="submit" class="btn btn-primary" style="padding:10px 20px;">Hoàn thành</button>
        </div>
      </div>
    </form>
  `;

  overlay.classList.add('show');
  updateDeliveryEstimate();
}

function selectAddrType(btn) {
  document.querySelectorAll('.co-addr-type').forEach(b => {
    b.style.borderColor = '#ddd';
    b.style.color = '#555';
    b.style.fontWeight = '400';
  });
  btn.style.borderColor = '#1a1a1a';
  btn.style.color = '#1a1a1a';
  btn.style.fontWeight = '600';
  document.getElementById('co-addr-type').value = btn.dataset.type;
}

function updateDeliveryEstimate() {
  const city = (document.getElementById('co-city')?.value || '').trim();
  const address = (document.getElementById('co-address')?.value || '').trim();
  const box = document.getElementById('co-delivery-box');
  if (!box) return;
  box.style.display = (city && address) ? 'block' : 'none';
}

function toggleBankSection(show) {
  const sec = document.getElementById('co-bank-section');
  if (sec) sec.style.display = show ? 'block' : 'none';
}

function toggleAddBankList() {
  const el = document.getElementById('co-add-bank-list');
  if (el) el.style.display = el.style.display === 'none' ? 'block' : 'none';
}

function linkNewBank(bankName) {
  const banks = JSON.parse(localStorage.getItem('tp_linked_banks') || '[]');
  if (!banks.includes(bankName)) {
    banks.push(bankName);
    localStorage.setItem('tp_linked_banks', JSON.stringify(banks));
  }
  showToast(`Đã liên kết ngân hàng ${bankName}!`);
  // Mở lại popup và tự chọn mục Ngân hàng liên kết
  showCheckoutPopup();
  const bankRadio = document.querySelector('input[name="co-payment"][value="BANK"]');
  if (bankRadio) {
    bankRadio.checked = true;
    toggleBankSection(true);
  }
}

function submitCheckoutOrder(e) {
  e.preventDefault();
  const paymentEl = document.querySelector('input[name="co-payment"]:checked');
  let paymentMethod = paymentEl ? paymentEl.value : 'COD';

  if (paymentMethod === 'BANK') {
    const bankEl = document.querySelector('input[name="co-bank-name"]:checked');
    if (!bankEl) {
      showToast('Vui lòng bấm "+ Thêm ngân hàng liên kết" để chọn ngân hàng!');
      return;
    }
    paymentMethod = `Ngân hàng liên kết (${bankEl.value})`;
  } else if (paymentMethod === 'MoMo') {
    paymentMethod = 'Ví điện tử MoMo';
  }

  const cart = getCart();
  const total = Math.max(0, getCartTotal() + (getCartTotal() >= 699000 ? 0 : 30000) - cartDiscount);
  const fullAddress = `${document.getElementById('co-address').value.trim()}, ${document.getElementById('co-city').value.trim()} (${document.getElementById('co-addr-type').value})`;

  const orders = JSON.parse(localStorage.getItem('tp_orders') || '[]');
  orders.unshift({
    id: 'TP' + Date.now().toString().slice(-6),
    date: new Date().toLocaleDateString('vi-VN'),
    status: 'da-dat',
    items: cart,
    total: total,
    receiver: document.getElementById('co-name').value.trim(),
    phone: document.getElementById('co-phone').value.trim(),
    address: fullAddress,
    payment: paymentMethod
  });
  localStorage.setItem('tp_orders', JSON.stringify(orders));

  document.getElementById('popup-overlay').classList.remove('show');
  alert(`Đặt hàng thành công!\nPhương thức: ${paymentMethod}\nCảm ơn bạn đã mua sắm tại touchwt.peace.`);
  saveCart([]);
  cartDiscount = 0;
  renderCart();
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
/* ===== CHATBOX TRỰC TIẾP (touchwt.peace) ===== */
(function () {
  const STORAGE_KEY = 'tp_chatbox_messages';

  function initChatbox() {
    if (document.getElementById('tp-chat-toggle')) return;

    const chatHTML = `
      <button id="tp-chat-toggle" aria-label="Mở hộp thoại chat" title="Nhắn tin cho shop">
        <svg width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
          <path d="M21 11.5a8.38 8.38 0 01-.9 3.8 8.5 8.5 0 01-7.6 4.7 8.38 8.38 0 01-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 01-.9-3.8 8.5 8.5 0 014.7-7.6 8.38 8.38 0 013.8-.9h.5a8.48 8.48 0 018 8v.5z"/>
        </svg>
      </button>

      <div id="tp-chat-box">
        <div class="tp-chat-header">
          <div class="tp-chat-header-info">
            <strong>touchwt.peace</strong>
            <span>Nhân viên hỗ trợ • 8:00 – 23:00</span>
          </div>
          <button id="tp-chat-close" aria-label="Đóng chat">&times;</button>
        </div>

        <div class="tp-chat-messages" id="tp-chat-messages"></div>

        <form class="tp-chat-input-area" id="tp-chat-form">
          <input type="text" id="tp-chat-input" placeholder="Nhập tin nhắn..." autocomplete="off">
          <button type="submit" id="tp-chat-send" aria-label="Gửi">
            <svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
              <line x1="22" y1="2" x2="11" y2="13"></line>
              <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
            </svg>
          </button>
        </form>
      </div>
    `;

    document.body.insertAdjacentHTML('beforeend', chatHTML);

    const toggleBtn = document.getElementById('tp-chat-toggle');
    const chatBox = document.getElementById('tp-chat-box');
    const closeBtn = document.getElementById('tp-chat-close');
    const messagesEl = document.getElementById('tp-chat-messages');
    const form = document.getElementById('tp-chat-form');
    const input = document.getElementById('tp-chat-input');

    function getMessages() {
      try {
        const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
        if (saved && saved.length) return saved;
      } catch {}
      return [
        {
          sender: 'shop',
          text: 'Chào bạn! Bạn cần touchwt.peace hỗ trợ gì cứ nhắn vào đây nhé.',
          time: getCurrentTime()
        }
      ];
    }

    function saveMessages(list) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
    }

    function getCurrentTime() {
      const now = new Date();
      return now.toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' });
    }

    function renderMessages() {
      const list = getMessages();
      messagesEl.innerHTML = list.map(m => `
        <div class="tp-msg ${m.sender}">
          <div>${m.text}</div>
          <span class="tp-msg-time">${m.time || ''}</span>
        </div>
      `).join('');
      messagesEl.scrollTop = messagesEl.scrollHeight;
    }

    function escapeHTML(str) {
      return str.replace(/[&<>"']/g, c => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;'
      }[c]));
    }

    toggleBtn.addEventListener('click', () => {
      chatBox.classList.toggle('open');
      if (chatBox.classList.contains('open')) {
        renderMessages();
        input.focus();
      }
    });

    closeBtn.addEventListener('click', () => {
      chatBox.classList.remove('open');
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const text = input.value.trim();
      if (!text) return;

      const list = getMessages();
      list.push({
        sender: 'user',
        text: escapeHTML(text),
        time: getCurrentTime()
      });
      saveMessages(list);
      input.value = '';
      renderMessages();
    });

    renderMessages();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initChatbox);
  } else {
    initChatbox();
  }
})();
