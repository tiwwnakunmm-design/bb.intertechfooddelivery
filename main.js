// ========== Initialize ==========
document.addEventListener('DOMContentLoaded', function() {
  checkAuth();
  initHeader();
  initFooter();
  initMobileMenu();
  updateCartCount();
});

// ========== Authentication Check ==========
function checkAuth() {
  const publicPages = ['login.html', 'register.html', 'index.html'];
  const currentPage = window.location.pathname.split('/').pop();
  
  if (!publicPages.includes(currentPage) && !isLoggedIn()) {
    alert('กรุณาเข้าสู่ระบบก่อนใช้งาน');
    window.location.href = 'register.html'; // เปลี่ยนไปหน้าสมัครสมาชิก
  }
}

// ========== Header & Footer ==========
function initHeader() {
  const user = getCurrentUser();
  const isUserLoggedIn = isLoggedIn();
  
  const headerHTML = `
    <div class="header-container">
      <div class="header-content">
        <a href="index.html" class="logo">
          <div class="logo-icon">🍜</div>
          <span class="logo-text">FoodDelivery</span>
        </a>

        <nav class="nav-menu" id="nav-menu">
          <a href="index.html" class="nav-link">หน้าแรก</a>
          ${isUserLoggedIn ? `
            <a href="menu.html" class="nav-link">เมนูอาหาร</a>
            <a href="orders.html" class="nav-link">รายการสั่งซื้อ</a>
            <a href="profile.html" class="nav-link">โปรไฟล์</a>
          ` : ''}
        </nav>

        <div class="header-actions">
          ${isUserLoggedIn ? `
            <a href="cart.html" class="cart-btn">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M9 2L7.17 4H3a1 1 0 00-1 1v14a1 1 0 001 1h18a1 1 0 001-1V5a1 1 0 00-1-1h-4.17L15 2H9z"/>
                <circle cx="12" cy="13" r="3"/>
              </svg>
              <span class="cart-count" id="cart-count">0</span>
            </a>
            <button onclick="logoutUser()" class="btn btn-outline" style="color:#fff; border-color:#fff; padding:8px 16px; font-size:0.9rem; display:none;">ออกจากระบบ</button>
          ` : `
            <a href="login.html" class="btn btn-outline" style="color:#fff; border-color:#fff; padding:8px 16px; font-size:0.9rem; display:none;">เข้าสู่ระบบ</a>
            <a href="register.html" class="btn btn-primary" style="padding:8px 16px; font-size:0.9rem; display:none;">สมัครสมาชิก</a>
          `}
          <button class="mobile-menu-btn" id="mobile-menu-btn">
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </div>
    </div>
    <div class="menu-overlay" id="menu-overlay"></div>
  `;
  
  const header = document.getElementById('main-header');
  if (header) {
    header.innerHTML = headerHTML;
  }

  // แสดงปุ่มบน desktop
  if (window.innerWidth >= 768) {
    const btns = header.querySelectorAll('.btn');
    btns.forEach(btn => btn.style.display = 'inline-flex');
  }
}

function initFooter() {
  const footerHTML = `
    <div class="footer-container">
      <div class="footer-content">
        <div class="footer-section">
          <div class="footer-logo">
            <div class="logo-icon">🍜</div>
            <span>FoodDelivery</span>
          </div>
          <p class="footer-desc">บริการสั่งอาหารออนไลน์ที่รวดเร็วและน่าเชื่อถือ</p>
        </div>

        <div class="footer-section">
          <h4 class="footer-title">เมนูด่วน</h4>
          <ul class="footer-links">
            <li><a href="index.html">หน้าแรก</a></li>
            <li><a href="menu.html">เมนูอาหาร</a></li>
            <li><a href="orders.html">รายการสั่งซื้อ</a></li>
            <li><a href="tracking.html">ติดตามออเดอร์</a></li>
          </ul>
        </div>

        <div class="footer-section">
          <h4 class="footer-title">ช่วยเหลือ</h4>
          <ul class="footer-links">
            <li><a href="#">ศูนย์ช่วยเหลือ</a></li>
            <li><a href="#">นโยบายความเป็นส่วนตัว</a></li>
            <li><a href="#">เงื่อนไขการใช้งาน</a></li>
            <li><a href="#">ติดต่อเรา</a></li>
          </ul>
        </div>

        <div class="footer-section">
          <h4 class="footer-title">ติดต่อเรา</h4>
          <ul class="footer-contact">
            <li>📞 065-921-9022</li>
            <li>📧 eprrequiem@gmail.com</li>
          </ul>
        </div>
      </div>

      <div class="footer-bottom">
        <p>&copy; 2026 FoodDelivery. All rights reserved.</p>
      </div>
    </div>
  `;
  
  const footer = document.getElementById('main-footer');
  if (footer) {
    footer.innerHTML = footerHTML;
  }
}

// ========== Mobile Menu ==========
function initMobileMenu() {
  const menuBtn = document.getElementById('mobile-menu-btn');
  const navMenu = document.getElementById('nav-menu');
  const overlay = document.getElementById('menu-overlay');
  
  if (menuBtn && navMenu) {
    menuBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      toggleMenu();
    });

    // ปิดเมนูเมื่อคลิก overlay
    if (overlay) {
      overlay.addEventListener('click', () => {
        closeMenu();
      });
    }

    // ปิดเมนูเมื่อคลิกลิงก์
    const navLinks = navMenu.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        if (window.innerWidth < 768) {
          closeMenu();
        }
      });
    });

    // ปิดเมนูเมื่อ resize เป็น desktop
    window.addEventListener('resize', () => {
      if (window.innerWidth >= 768) {
        closeMenu();
        // แสดงปุ่มบน desktop
        const btns = document.querySelectorAll('.header-actions .btn');
        btns.forEach(btn => btn.style.display = 'inline-flex');
      } else {
        // ซ่อนปุ่มบนมือถือ
        const btns = document.querySelectorAll('.header-actions .btn');
        btns.forEach(btn => btn.style.display = 'none');
      }
    });
  }
}

function toggleMenu() {
  const menuBtn = document.getElementById('mobile-menu-btn');
  const navMenu = document.getElementById('nav-menu');
  const overlay = document.getElementById('menu-overlay');
  
  menuBtn.classList.toggle('active');
  navMenu.classList.toggle('active');
  overlay.classList.toggle('active');
  
  // ป้องกันการ scroll ของ body เมื่อเมนูเปิด
  if (navMenu.classList.contains('active')) {
    document.body.style.overflow = 'hidden';
  } else {
    document.body.style.overflow = '';
  }
}

function closeMenu() {
  const menuBtn = document.getElementById('mobile-menu-btn');
  const navMenu = document.getElementById('nav-menu');
  const overlay = document.getElementById('menu-overlay');
  
  if (menuBtn) menuBtn.classList.remove('active');
  if (navMenu) navMenu.classList.remove('active');
  if (overlay) overlay.classList.remove('active');
  document.body.style.overflow = '';
}

// ========== Cart Management ==========
function getCart() {
  return JSON.parse(localStorage.getItem('cart')) || [];
}

function saveCart(cart) {
  localStorage.setItem('cart', JSON.stringify(cart));
  updateCartCount();
}

function addToCart(item) {
  const cart = getCart();
  const existingItem = cart.find(i => i.id === item.id);
  
  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({ ...item, quantity: 1 });
  }
  
  saveCart(cart);
  showNotification('เพิ่มสินค้าลงตะกร้าแล้ว', 'success');
}

function removeFromCart(itemId) {
  const cart = getCart().filter(item => item.id !== itemId);
  saveCart(cart);
}

function updateCartQuantity(itemId, quantity) {
  const cart = getCart();
  const item = cart.find(i => i.id === itemId);
  
  if (item) {
    if (quantity <= 0) {
      removeFromCart(itemId);
    } else {
      item.quantity = quantity;
      saveCart(cart);
    }
  }
}

function getCartTotal() {
  return getCart().reduce((total, item) => total + (item.price * item.quantity), 0);
}

function updateCartCount() {
  const cart = getCart();
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const countElement = document.getElementById('cart-count');
  
  if (countElement) {
    countElement.textContent = totalItems;
  }
}

// ========== Order Management ==========
function getOrders() {
  return JSON.parse(localStorage.getItem('orders')) || [];
}

function saveOrder(order) {
  const orders = getOrders();
  orders.unshift(order);
  localStorage.setItem('orders', JSON.stringify(orders));
}

function createOrder(orderData) {
  const order = {
    id: 'ORD' + Date.now(),
    ...orderData,
    date: new Date().toISOString(),
    status: 'pending'
  };
  
  saveOrder(order);
  return order;
}

function updateOrderStatus(orderId, status) {
  const orders = getOrders();
  const order = orders.find(o => o.id === orderId);
  
  if (order) {
    order.status = status;
    localStorage.setItem('orders', JSON.stringify(orders));
  }
}

// ========== User Management ==========
function isLoggedIn() {
  return localStorage.getItem('user') !== null;
}

function getCurrentUser() {
  return JSON.parse(localStorage.getItem('user'));
}

function loginUser(userData) {
  localStorage.setItem('user', JSON.stringify(userData));
}

function logoutUser() {
  localStorage.removeItem('user');
  window.location.href = 'login.html';
}

// ========== Notifications ==========
function showNotification(message, type = 'info') {
  const notification = document.createElement('div');
  notification.className = `notification notification-${type}`;
  
  // กำหนดไอคอนและสีตามประเภท
  const config = {
    success: { icon: '✓', color: '#10B981', bg: '#ECFDF5', iconBg: '#10B981' },
    error: { icon: '✕', color: '#E63946', bg: '#FEF2F2', iconBg: '#E63946' },
    info: { icon: 'ℹ', color: '#3B82F6', bg: '#EFF6FF', iconBg: '#3B82F6' },
    warning: { icon: '⚠', color: '#F59E0B', bg: '#FFFBEB', iconBg: '#F59E0B' }
  };
  
  const { icon, color, bg, iconBg } = config[type] || config.info;
  
  notification.innerHTML = `
    <div style="display: flex; align-items: center; gap: 12px;">
      <div style="
        width: 32px;
        height: 32px;
        background: ${iconBg};
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        color: white;
        font-weight: 700;
        font-size: 16px;
        flex-shrink: 0;
      ">${icon}</div>
      <div style="
        flex: 1;
        font-weight: 500;
        color: #1A1A1A;
        font-size: 0.95rem;
        line-height: 1.4;
      ">${message}</div>
      <button onclick="this.closest('.notification').remove()" style="
        width: 24px;
        height: 24px;
        border-radius: 50%;
        background: rgba(0,0,0,0.05);
        border: none;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        color: #666;
        font-size: 18px;
        flex-shrink: 0;
        transition: all 0.2s;
      " onmouseover="this.style.background='rgba(0,0,0,0.1)'" onmouseout="this.style.background='rgba(0,0,0,0.05)'">×</button>
    </div>
  `;
  
  notification.style.cssText = `
    position: fixed;
    top: ${window.innerWidth < 768 ? '80px' : '100px'};
    right: ${window.innerWidth < 768 ? '10px' : '20px'};
    left: ${window.innerWidth < 768 ? '10px' : 'auto'};
    min-width: ${window.innerWidth < 768 ? 'auto' : '320px'};
    max-width: ${window.innerWidth < 768 ? 'calc(100% - 20px)' : '420px'};
    padding: 16px;
    background: ${bg};
    border-radius: 12px;
    box-shadow: 0 10px 40px rgba(0,0,0,0.1), 0 2px 8px rgba(0,0,0,0.06);
    transform: translateX(${window.innerWidth < 768 ? '0' : '450px'});
    opacity: 0;
    transition: all 0.4s cubic-bezier(0.68, -0.55, 0.265, 1.55);
    z-index: 9999;
    border: 1px solid ${color}20;
  `;
  
  document.body.appendChild(notification);
  
  // Animation เข้า
  requestAnimationFrame(() => {
    notification.style.transform = 'translateX(0)';
    notification.style.opacity = '1';
  });
  
  // Auto remove หลัง 4 วินาที
  setTimeout(() => {
    notification.style.transform = window.innerWidth < 768 ? 'translateY(-120%)' : 'translateX(450px)';
    notification.style.opacity = '0';
    setTimeout(() => notification.remove(), 400);
  }, 4000);
}

// ========== Format Helpers ==========
function formatPrice(price) {
  return new Intl.NumberFormat('th-TH', {
    style: 'currency',
    currency: 'THB'
  }).format(price);
}

function formatDate(dateString) {
  const date = new Date(dateString);
  return new Intl.DateTimeFormat('th-TH', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  }).format(date);
}

// ========== Prevent Double Tap Zoom ==========
let lastTouchEnd = 0;
document.addEventListener('touchend', function (event) {
  const now = (new Date()).getTime();
  if (now - lastTouchEnd <= 300) {
    event.preventDefault();
  }
  lastTouchEnd = now;
}, false);