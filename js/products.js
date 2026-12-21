// touchwt.peace - Product, Post & User Data Management
// Data is stored in localStorage for admin control

const CATEGORY_NAMES = {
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

const DEFAULT_PRODUCTS = [];
// ========== KẾT NỐI GOOGLE SHEETS ==========
const SHEET_ID = '1B6NqoWE_2KxHWzzloduOZlwkj6CFMoPyYFZeEJK38Bg';
const SHEET_TAB = 'Trang tính1';

async function loadProductsFromSheet() {
  try {
    const url = `https://opensheet.elk.sh/${SHEET_ID}/${encodeURIComponent(SHEET_TAB)}`;
    const res = await fetch(url);
    if (!res.ok) throw new Error('Không tải được dữ liệu từ Sheet');
    const rows = await res.json();

    const products = rows
      .filter(r => r.name && r.price)
      .map((r, index) => ({
        id: parseInt(r.id) || (index + 1),
        name: r.name.trim(),
        sku: r.sku || `TW-${index + 1}`,
        category: (r.category || 'do-ngu-nu').trim(),
        categoryName: (r.categoryName || CATEGORY_NAMES[r.category] || 'Đồ ngủ nữ').trim(),
        price: parseInt(String(r.price).replace(/\D/g, '')) || 0,
        comparePrice: r.comparePrice ? parseInt(String(r.comparePrice).replace(/\D/g, '')) : null,
        description: r.description || '',
        material: r.material || '',
        care: r.care || '',
        images: r.images ? r.images.split(',').map(s => s.trim()).filter(Boolean) : [],
      colors: r.colors
          ? r.colors.split(',').map((c, i, arr) => {
              const name = c.trim();
              const imgs = r.images ? r.images.split(',').map(s => s.trim()).filter(Boolean) : [];
              const offset = imgs.length > arr.length ? 1 : 0;
              const colorMap = {
                'Trắng': '#FFFFFF',
                'Đen': '#222222',
                'Be': '#E8DFD0',
                'Kem': '#F5F0E1',
                'Tím': '#B39DDB',
                'Hồng': '#F48FB1',
                'Xanh': '#64B5F6',
                'Xanh lá': '#81C784',
                'Đỏ': '#E57373',
                'Vàng': '#FFF176',
                'Xám': '#9E9E9E',
                'Nâu': '#8D6E63',
                'Hồng Nhạt': '#F8C8DC',
                'Hồng Đậm': '#E75480'
              };
              return {
                name,
                code: colorMap[name] || '#E8DFD0',
                image: imgs[i + offset] || imgs[0] || '',
                stock: { S: 10, M: 10, L: 10, XL: 10 }
              };
            })
          : [{ name: 'Mặc định', code: '#E8DFD0', image: '', stock: { S: 10, M: 10, L: 10, XL: 10 } }],
        sizes: r.sizes ? r.sizes.split(',').map(s => s.trim()).filter(Boolean) : ['S', 'M', 'L', 'XL'],
        badge: r.badge ? r.badge.trim() : null,
        featured: String(r.featured).toLowerCase() === 'true',
        bestseller: String(r.bestseller).toLowerCase() === 'true',
        newArrival: String(r.newArrival).toLowerCase() === 'true'
      }));

   if (products.length > 0) {
      const oldData = localStorage.getItem('touchwt_products_v2');
      const newData = JSON.stringify(products);
      localStorage.setItem('touchwt_products_v2', newData);
      if (!oldData || oldData === '[]') {
        location.reload();
      }
      return products;
    }
  } catch (err) {
    console.error('Lỗi tải Google Sheet:', err);
  }
  return null;
}

loadProductsFromSheet();
const DEFAULT_POSTS = [
  {
    id: 1,
    title: "Gợi ý set đồ ngủ Noel 2026 ấm áp và tinh tế",
    date: "19/12/2026",
    image: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=600&h=400&fit=crop",
    excerpt: "Khám phá những mẫu đồ ngủ đôi và set quà tặng Giáng sinh mang phong cách Hàn Quốc tối giản.",
    link: "shop.html?category=do-ngu-doi"
  }
];

const DEFAULT_USERS = [
  {
    id: 1,
    name: "Admin Chính",
    username: "admin",
    password: "123",
    role: "admin"
  }
];

// ========== PRODUCTS ==========
function getProducts() {
  const stored = localStorage.getItem('touchwt_products_v2');
  if (stored) {
    try {
      return JSON.parse(stored);
    } catch (e) {
      return DEFAULT_PRODUCTS;
    }
  }
  localStorage.setItem('touchwt_products_v2', JSON.stringify(DEFAULT_PRODUCTS));
  return DEFAULT_PRODUCTS;
}

function saveProducts(products) {
  localStorage.setItem('touchwt_products_v2', JSON.stringify(products));
}

function getProductById(id) {
  return getProducts().find(p => p.id === parseInt(id));
}

// ========== BLOG POSTS ==========
function getPosts() {
  const stored = localStorage.getItem('touchwt_posts');
  if (stored) {
    try {
      return JSON.parse(stored);
    } catch (e) {
      return DEFAULT_POSTS;
    }
  }
  localStorage.setItem('touchwt_posts', JSON.stringify(DEFAULT_POSTS));
  return DEFAULT_POSTS;
}

function savePosts(posts) {
  localStorage.setItem('touchwt_posts', JSON.stringify(posts));
}

// ========== ADMIN USERS ==========
function getUsers() {
  const stored = localStorage.getItem('touchwt_users');
  if (stored) {
    try {
      return JSON.parse(stored);
    } catch (e) {
      return DEFAULT_USERS;
    }
  }
  localStorage.setItem('touchwt_users', JSON.stringify(DEFAULT_USERS));
  return DEFAULT_USERS;
}

function saveUsers(users) {
  localStorage.setItem('touchwt_users', JSON.stringify(users));
}

// ========== UTILS ==========
function formatPrice(price) {
  return new Intl.NumberFormat('vi-VN').format(price) + '₫';
}

// Cart management
function getCart() {
  const cart = localStorage.getItem('danang_cart');
  return cart ? JSON.parse(cart) : [];
}

function saveCart(cart) {
  localStorage.setItem('danang_cart', JSON.stringify(cart));
  updateCartCount();
}

function addToCart(productId, color, size, quantity = 1) {
  const product = getProductById(productId);
  if (!product) return false;

  const cart = getCart();
  const existing = cart.find(item =>
    item.productId === productId && item.color === color && item.size === size
  );

  if (existing) {
    existing.quantity += quantity;
  } else {
    cart.push({
      productId,
      name: product.name,
      price: product.price,
      image: product.images[0],
      color,
      size,
      quantity,
      sku: product.sku
    });
  }

  saveCart(cart);
  showToast('Đã thêm vào giỏ hàng!');
  return true;
}

function updateCartItem(index, quantity) {
  const cart = getCart();
  if (quantity <= 0) {
    cart.splice(index, 1);
  } else {
    cart[index].quantity = quantity;
  }
  saveCart(cart);
}

function removeFromCart(index) {
  const cart = getCart();
  cart.splice(index, 1);
  saveCart(cart);
}

function getCartTotal() {
  return getCart().reduce((sum, item) => sum + item.price * item.quantity, 0);
}

function updateCartCount() {
  const count = getCart().reduce((sum, item) => sum + item.quantity, 0);
  document.querySelectorAll('.cart-count').forEach(el => {
    el.textContent = count;
    el.style.display = count > 0 ? 'inline-flex' : 'none';
  });
}

function showToast(message) {
  let toast = document.querySelector('.toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.className = 'toast';
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2500);
}

// Promo codes
const PROMO_CODES = {
  'DANANG10': { type: 'percent', value: 10, minOrder: 0 },
  'GIAM50K': { type: 'fixed', value: 50000, minOrder: 500000 },
  'FREESHIP': { type: 'shipping', value: 0, minOrder: 699000 }
};

function applyPromo(code, subtotal) {
  const promo = PROMO_CODES[code.toUpperCase()];
  if (!promo) return { valid: false, message: 'Mã không hợp lệ' };
  if (subtotal < promo.minOrder) {
    return { valid: false, message: `Đơn hàng tối thiểu ${formatPrice(promo.minOrder)}` };
  }
  let discount = 0;
  if (promo.type === 'percent') discount = Math.round(subtotal * promo.value / 100);
  else if (promo.type === 'fixed') discount = promo.value;
  return { valid: true, discount, type: promo.type, message: 'Áp dụng thành công!' };
}
