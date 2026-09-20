/* QuickBite — shared localStorage data layer */

const DB_KEYS = {
  canteens: 'qb_canteens',
  menu: 'qb_menu',
  orders: 'qb_orders',
  cart: 'qb_cart',
  myOrders: 'qb_my_orders'
};

/* Local images — each file name matches the dish */
const IMG = {
  samosa:     'images/samosa.jpg',
  vada_pav:   'images/vada_pav.jpg',
  puff:       'images/puff.jpg',
  sandwich:   'images/sandwich.jpg',
  burger:     'images/burger.jpg',
  fries:      'images/fries.jpg',
  momos:      'images/momos.jpg',
  roll:       'images/roll.jpg',
  omelette:   'images/omelette.jpg',
  pizza:      'images/pizza.jpg',
  dosa:       'images/dosa.jpg',
  thali:      'images/thali.jpg',
  biryani:    'images/biryani.jpg',
  curry:      'images/curry.jpg',
  noodles:    'images/noodles.jpg',
  rice:       'images/rice.jpg',
  pasta:      'images/pasta.jpg',
  salad:      'images/salad.jpg',
  coffee:     'images/coffee.jpg',
  lassi:      'images/lassi.jpg',
  soda:       'images/soda.jpg',
  bubbletea:  'images/bubbletea.jpg',
  milk:       'images/milk.jpg',
  donut:      'images/donut.jpg',
  muffin:     'images/muffin.jpg',
  ice_cream:  'images/ice_cream.jpg',
  fruit:      'images/fruit.jpg',
  canteen1:   'images/canteen1.jpg',
  canteen2:   'images/canteen2.jpg',
  canteen3:   'images/canteen3.jpg',
  canteen4:   'images/canteen4.jpg',
  canteen5:   'images/canteen5.jpg',
  canteen6:   'images/canteen6.jpg',
  default:    'images/default.jpg'
};

/* Choices for Add Canteen / Menu photo picker */
const ICONS = [
  IMG.burger, IMG.fries, IMG.sandwich, IMG.pizza,
  IMG.noodles, IMG.soda, IMG.curry, IMG.bubbletea,
  IMG.donut, IMG.momos, IMG.salad, IMG.roll,
  IMG.pasta, IMG.muffin, IMG.coffee, IMG.dosa
];

const PREP_MINUTES_PER_ORDER = 3;
const BASE_PREP_MINUTES = 4;
const BUSY_THRESHOLD = 3;

function qb_read(key, fallback) {
  const raw = localStorage.getItem(key);
  if (!raw) return fallback;
  try {
    const parsed = JSON.parse(raw);
    return parsed === null || parsed === undefined ? fallback : parsed;
  } catch {
    return fallback;
  }
}
function qb_write(key, val) { localStorage.setItem(key, JSON.stringify(val)); }

function imgTag(src, alt, cls) {
  const url = src || IMG.default;
  const safeAlt = (alt || 'Food').replace(/"/g, '&quot;');
  return '<img src="' + url + '" alt="' + safeAlt + '" class="' + (cls || '') + '" loading="lazy" onerror="this.onerror=null;this.src=\'' + IMG.default + '\'">';
}

const SEED_VERSION = 'v5-local-images';

function seedIfEmpty() {
  const currentVersion = localStorage.getItem('qb_seed_version');
  if (localStorage.getItem(DB_KEYS.canteens) && currentVersion === SEED_VERSION) return;

  const canteens = [
    { id: 'c1', name: 'Main Block Canteen', college: 'SJCEM, University of Mumbai', icon: IMG.canteen1 },
    { id: 'c2', name: 'Hostel Mess Corner', college: 'SJCEM, University of Mumbai', icon: IMG.canteen2 },
    { id: 'c3', name: 'Tech Park Cafeteria', college: 'VJTI, Mumbai', icon: IMG.canteen3 },
    { id: 'c4', name: 'Green Leaf Canteen', college: 'K.J. Somaiya College of Engineering', icon: IMG.canteen4 },
    { id: 'c5', name: 'Central Cafe', college: 'D.J. Sanghvi College of Engineering', icon: IMG.canteen5 },
    { id: 'c6', name: 'Riverside Canteen', college: 'Fr. Conceicao Rodrigues College of Engineering', icon: IMG.canteen6 }
  ];

  const menu = [
    // c1
    { id: 'm1', canteenId: 'c1', name: 'Veg Puff', price: 20, category: 'Snacks', veg: true, icon: IMG.puff, available: true, popular: false },
    { id: 'm2', canteenId: 'c1', name: 'Chicken Sandwich', price: 60, category: 'Snacks', veg: false, icon: IMG.sandwich, available: true, popular: false },
    { id: 'm3', canteenId: 'c1', name: 'Veg Thali', price: 80, category: 'Meals', veg: true, icon: IMG.thali, available: true, popular: true },
    { id: 'm4', canteenId: 'c1', name: 'Masala Dosa', price: 50, category: 'Meals', veg: true, icon: IMG.dosa, available: true, popular: true },
    { id: 'm5', canteenId: 'c1', name: 'Cold Coffee', price: 40, category: 'Beverages', veg: true, icon: IMG.bubbletea, available: true, popular: false },
    { id: 'm6', canteenId: 'c1', name: 'Chicken Roll', price: 70, category: 'Snacks', veg: false, icon: IMG.roll, available: true, popular: false },
    { id: 'm7', canteenId: 'c1', name: 'Masala Chai', price: 15, category: 'Beverages', veg: true, icon: IMG.coffee, available: true, popular: false },
    { id: 'm8', canteenId: 'c1', name: 'Veg Fried Rice', price: 65, category: 'Meals', veg: true, icon: IMG.rice, available: true, popular: false },
    { id: 'm9', canteenId: 'c1', name: 'Samosa (2 pc)', price: 20, category: 'Snacks', veg: true, icon: IMG.samosa, available: false, popular: false },
    { id: 'm10', canteenId: 'c1', name: 'Chicken Biryani', price: 100, category: 'Meals', veg: false, icon: IMG.biryani, available: true, popular: false },
    { id: 'm11', canteenId: 'c1', name: 'Pav Bhaji', price: 55, category: 'Meals', veg: true, icon: IMG.curry, available: true, popular: false },
    { id: 'm12', canteenId: 'c1', name: 'Vada Pav', price: 15, category: 'Snacks', veg: true, icon: IMG.vada_pav, available: true, popular: true },
    { id: 'm13', canteenId: 'c1', name: 'Gulab Jamun (2 pc)', price: 30, category: 'Desserts', veg: true, icon: IMG.donut, available: true, popular: false },
    { id: 'm14', canteenId: 'c1', name: 'Sweet Lassi', price: 35, category: 'Beverages', veg: true, icon: IMG.lassi, available: true, popular: false },
    // c2
    { id: 'm15', canteenId: 'c2', name: 'Paneer Roll', price: 55, category: 'Snacks', veg: true, icon: IMG.roll, available: true, popular: true },
    { id: 'm16', canteenId: 'c2', name: 'Egg Biryani', price: 90, category: 'Meals', veg: false, icon: IMG.biryani, available: true, popular: false },
    { id: 'm17', canteenId: 'c2', name: 'Lassi', price: 35, category: 'Beverages', veg: true, icon: IMG.lassi, available: true, popular: false },
    { id: 'm18', canteenId: 'c2', name: 'Veg Hakka Noodles', price: 60, category: 'Meals', veg: true, icon: IMG.noodles, available: true, popular: false },
    { id: 'm19', canteenId: 'c2', name: 'Chicken Momos (6 pc)', price: 70, category: 'Snacks', veg: false, icon: IMG.momos, available: true, popular: true },
    { id: 'm20', canteenId: 'c2', name: 'Paneer Butter Masala + Roti', price: 85, category: 'Meals', veg: true, icon: IMG.curry, available: true, popular: false },
    { id: 'm21', canteenId: 'c2', name: 'Bread Omelette', price: 40, category: 'Snacks', veg: false, icon: IMG.omelette, available: true, popular: false },
    { id: 'm22', canteenId: 'c2', name: 'Filter Coffee', price: 20, category: 'Beverages', veg: true, icon: IMG.coffee, available: true, popular: false },
    { id: 'm23', canteenId: 'c2', name: 'Chocolate Brownie', price: 45, category: 'Desserts', veg: true, icon: IMG.muffin, available: false, popular: false },
    // c3
    { id: 'm24', canteenId: 'c3', name: 'Margherita Pizza Slice', price: 50, category: 'Snacks', veg: true, icon: IMG.pizza, available: true, popular: true },
    { id: 'm25', canteenId: 'c3', name: 'Chicken Burger', price: 75, category: 'Snacks', veg: false, icon: IMG.burger, available: true, popular: true },
    { id: 'm26', canteenId: 'c3', name: 'Veg Burger', price: 55, category: 'Snacks', veg: true, icon: IMG.burger, available: true, popular: false },
    { id: 'm27', canteenId: 'c3', name: 'French Fries', price: 45, category: 'Snacks', veg: true, icon: IMG.fries, available: true, popular: false },
    { id: 'm28', canteenId: 'c3', name: 'Chole Bhature', price: 70, category: 'Meals', veg: true, icon: IMG.curry, available: true, popular: false },
    { id: 'm29', canteenId: 'c3', name: 'Cheese Maggi', price: 40, category: 'Snacks', veg: true, icon: IMG.noodles, available: true, popular: false },
    { id: 'm30', canteenId: 'c3', name: 'Iced Tea', price: 30, category: 'Beverages', veg: true, icon: IMG.soda, available: true, popular: false },
    { id: 'm31', canteenId: 'c3', name: 'Espresso Shot', price: 25, category: 'Beverages', veg: true, icon: IMG.coffee, available: true, popular: false },
    { id: 'm32', canteenId: 'c3', name: 'Chicken Shawarma Roll', price: 80, category: 'Meals', veg: false, icon: IMG.roll, available: true, popular: false },
    // c4
    { id: 'm33', canteenId: 'c4', name: 'Sprouts Salad', price: 40, category: 'Snacks', veg: true, icon: IMG.salad, available: true, popular: false },
    { id: 'm34', canteenId: 'c4', name: 'Veg Wrap', price: 50, category: 'Snacks', veg: true, icon: IMG.roll, available: true, popular: true },
    { id: 'm35', canteenId: 'c4', name: 'Idli Sambar (4 pc)', price: 45, category: 'Meals', veg: true, icon: IMG.rice, available: true, popular: false },
    { id: 'm36', canteenId: 'c4', name: 'Rajma Chawal', price: 65, category: 'Meals', veg: true, icon: IMG.curry, available: true, popular: true },
    { id: 'm37', canteenId: 'c4', name: 'Fresh Lime Soda', price: 25, category: 'Beverages', veg: true, icon: IMG.soda, available: true, popular: false },
    { id: 'm38', canteenId: 'c4', name: 'Buttermilk', price: 20, category: 'Beverages', veg: true, icon: IMG.milk, available: true, popular: false },
    { id: 'm39', canteenId: 'c4', name: 'Fruit Bowl', price: 35, category: 'Desserts', veg: true, icon: IMG.fruit, available: true, popular: false },
    { id: 'm40', canteenId: 'c4', name: 'Multigrain Sandwich', price: 45, category: 'Snacks', veg: true, icon: IMG.sandwich, available: true, popular: false },
    // c5
    { id: 'm41', canteenId: 'c5', name: 'Cappuccino', price: 45, category: 'Beverages', veg: true, icon: IMG.coffee, available: true, popular: true },
    { id: 'm42', canteenId: 'c5', name: 'Cold Brew', price: 55, category: 'Beverages', veg: true, icon: IMG.bubbletea, available: true, popular: false },
    { id: 'm43', canteenId: 'c5', name: 'Club Sandwich', price: 70, category: 'Snacks', veg: true, icon: IMG.sandwich, available: true, popular: false },
    { id: 'm44', canteenId: 'c5', name: 'Chicken Panini', price: 85, category: 'Snacks', veg: false, icon: IMG.sandwich, available: true, popular: false },
    { id: 'm45', canteenId: 'c5', name: 'Pasta Alfredo', price: 90, category: 'Meals', veg: true, icon: IMG.pasta, available: true, popular: true },
    { id: 'm46', canteenId: 'c5', name: 'Blueberry Muffin', price: 40, category: 'Desserts', veg: true, icon: IMG.muffin, available: true, popular: false },
    { id: 'm47', canteenId: 'c5', name: 'Donut', price: 35, category: 'Desserts', veg: true, icon: IMG.donut, available: true, popular: false },
    // c6
    { id: 'm48', canteenId: 'c6', name: 'Chicken Hakka Noodles', price: 70, category: 'Meals', veg: false, icon: IMG.noodles, available: true, popular: true },
    { id: 'm49', canteenId: 'c6', name: 'Veg Manchurian', price: 60, category: 'Meals', veg: true, icon: IMG.curry, available: true, popular: false },
    { id: 'm50', canteenId: 'c6', name: 'Prawn Roll', price: 90, category: 'Snacks', veg: false, icon: IMG.roll, available: true, popular: false },
    { id: 'm51', canteenId: 'c6', name: 'Veg Spring Rolls (4 pc)', price: 50, category: 'Snacks', veg: true, icon: IMG.momos, available: true, popular: false },
    { id: 'm52', canteenId: 'c6', name: 'Thums Up', price: 25, category: 'Beverages', veg: true, icon: IMG.soda, available: true, popular: false },
    { id: 'm53', canteenId: 'c6', name: 'Ice Cream Cup', price: 30, category: 'Desserts', veg: true, icon: IMG.ice_cream, available: true, popular: false }
  ];

  qb_write(DB_KEYS.canteens, canteens);
  qb_write(DB_KEYS.menu, menu);
  if (!localStorage.getItem(DB_KEYS.orders)) qb_write(DB_KEYS.orders, []);
  if (!localStorage.getItem(DB_KEYS.myOrders)) qb_write(DB_KEYS.myOrders, []);
  localStorage.setItem('qb_seed_version', SEED_VERSION);
}
seedIfEmpty();

const Store = {
  getCanteens: () => qb_read(DB_KEYS.canteens, []),
  addCanteen(c) {
    const list = this.getCanteens();
    list.push(c);
    qb_write(DB_KEYS.canteens, list);
  },
  getCanteen(id) { return this.getCanteens().find(c => c.id === id) || null; },

  getMenu: () => qb_read(DB_KEYS.menu, []),
  getMenuByCanteen(canteenId) { return this.getMenu().filter(m => m.canteenId === canteenId); },
  getMenuItem(id) { return this.getMenu().find(m => m.id === id) || null; },
  addMenuItem(item) {
    const list = this.getMenu();
    list.push(Object.assign({ available: true, popular: false }, item));
    qb_write(DB_KEYS.menu, list);
  },
  setItemAvailability(itemId, available) {
    const list = this.getMenu();
    const item = list.find(m => m.id === itemId);
    if (!item) return false;
    item.available = !!available;
    qb_write(DB_KEYS.menu, list);
    return true;
  },
  isAvailable(itemId) {
    const item = this.getMenuItem(itemId);
    return !!item && item.available !== false;
  },

  getCart: () => qb_read(DB_KEYS.cart, { canteenId: null, items: {} }),
  saveCart(cart) { qb_write(DB_KEYS.cart, cart); },
  clearCart() { qb_write(DB_KEYS.cart, { canteenId: null, items: {} }); },

  sanitizeCart() {
    const cart = this.getCart();
    cart.items = cart.items || {};
    const removedNames = [];
    Object.keys(cart.items).forEach(id => {
      const item = this.getMenuItem(id);
      if (!item || item.canteenId !== cart.canteenId || item.available === false) {
        if (item) removedNames.push(item.name);
        delete cart.items[id];
      }
    });
    if (Object.keys(cart.items).length === 0) cart.canteenId = null;
    this.saveCart(cart);
    return { cart, removedNames };
  },

  getOrders: () => qb_read(DB_KEYS.orders, []),
  getOrdersByCanteen(canteenId) { return this.getOrders().filter(o => o.canteenId === canteenId); },
  getOrder(id) { return this.getOrders().find(o => o.id === id) || null; },
  saveOrder(order) {
    const list = this.getOrders();
    list.push(order);
    qb_write(DB_KEYS.orders, list);
  },
  updateOrderStatus(id, status) {
    const list = this.getOrders();
    const o = list.find(o => o.id === id);
    if (o) { o.status = status; qb_write(DB_KEYS.orders, list); }
  },
  rateOrder(id, rating) {
    const list = this.getOrders();
    const o = list.find(o => o.id === id);
    if (o && rating >= 1 && rating <= 5) { o.rating = rating; qb_write(DB_KEYS.orders, list); return true; }
    return false;
  },

  getMyOrderIds: () => qb_read(DB_KEYS.myOrders, []),
  addMyOrderId(id) {
    const list = this.getMyOrderIds();
    if (!list.includes(id)) { list.unshift(id); qb_write(DB_KEYS.myOrders, list); }
  },
  getMyOrders() {
    return this.getMyOrderIds().map(id => this.getOrder(id)).filter(Boolean);
  },

  getQueueDepth(canteenId) {
    return this.getOrdersByCanteen(canteenId).filter(o => o.status === 'preparing').length;
  },
  getActiveOrderCount(canteenId) {
    return this.getOrdersByCanteen(canteenId).filter(o => o.status === 'preparing' || o.status === 'ready').length;
  },
  estimateWaitMinutes(canteenId) {
    const depth = this.getQueueDepth(canteenId);
    return BASE_PREP_MINUTES + depth * PREP_MINUTES_PER_ORDER;
  },
  isBusy(canteenId) {
    return this.getActiveOrderCount(canteenId) >= BUSY_THRESHOLD;
  },

  getCanteenAnalytics(canteenId) {
    const orders = this.getOrdersByCanteen(canteenId);
    const totalOrders = orders.length;
    const revenue = orders.reduce((sum, o) => sum + (o.total || 0), 0);
    const counts = {};
    orders.forEach(o => (o.items || []).forEach(it => {
      counts[it.name] = (counts[it.name] || 0) + it.qty;
    }));
    let topItem = null, topQty = 0;
    Object.keys(counts).forEach(name => {
      if (counts[name] > topQty) { topQty = counts[name]; topItem = name; }
    });
    const ratings = orders.map(o => o.rating).filter(r => typeof r === 'number');
    const avgRating = ratings.length ? (ratings.reduce((a, b) => a + b, 0) / ratings.length) : null;
    return { totalOrders, revenue, topItem, topQty, avgRating, pending: orders.filter(o => o.status === 'preparing').length };
  }
};

function cartCount() {
  const cart = Store.getCart();
  return Object.values(cart.items || {}).reduce((a, b) => a + b, 0);
}

function renderNavCartCount() {
  const el = document.getElementById('navCartCount');
  if (el) el.textContent = cartCount();
}

function generateOrderId() {
  return 'QB' + Date.now().toString(36).toUpperCase().slice(-6);
}

function onCrossTabChange(cb) {
  window.addEventListener('storage', (e) => {
    if (e.key && e.key.startsWith('qb_')) cb();
  });
}

renderNavCartCount();
