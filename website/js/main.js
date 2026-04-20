// ========================================
// LUMIÈRE — Perfume Store JavaScript
// ========================================

const products = [
  {
    id: 1, name: "Midnight Rose", category: "floral",
    price: 189, oldPrice: null, badge: "New",
    emoji: "🌹", notes: ["Rose", "Jasmine", "Musk", "Amber"],
    description: "An intoxicating evening floral, Midnight Rose opens with the lush petals of Bulgarian rose, blooming into a heart of jasmine and white peony. The base settles into a warm embrace of amber and sandalwood.",
    bg: "linear-gradient(135deg, #2d1020, #1a0a14)",
    sizes: ["30ml", "50ml", "100ml"],
    wishlist: false
  },
  {
    id: 2, name: "Golden Oud", category: "oriental",
    price: 245, oldPrice: 290, badge: "Sale",
    emoji: "✨", notes: ["Oud", "Amber", "Vanilla", "Saffron"],
    description: "Inspired by the souks of the Middle East, Golden Oud is a rich and luxurious oriental fragrance. Rare agarwood smoke meets golden amber and sweet vanilla, creating a scent that lingers beautifully.",
    bg: "linear-gradient(135deg, #2d1e00, #1a1000)",
    sizes: ["50ml", "100ml"],
    wishlist: false
  },
  {
    id: 3, name: "Cedar & Storm", category: "woody",
    price: 155, oldPrice: null, badge: null,
    emoji: "🌿", notes: ["Cedar", "Vetiver", "Bergamot", "Grey Musk"],
    description: "Raw and refined. Cedar & Storm opens with crisp bergamot before transitioning to a strong cedar heart. The deep vetiver base gives this fragrance an almost meditative quality.",
    bg: "linear-gradient(135deg, #0e1a08, #0a1205)",
    sizes: ["30ml", "50ml", "100ml"],
    wishlist: false
  },
  {
    id: 4, name: "Aqua Lumière", category: "fresh",
    price: 135, oldPrice: null, badge: "Bestseller",
    emoji: "💧", notes: ["Citrus", "Sea Salt", "White Tea", "Driftwood"],
    description: "A breath of ocean air distilled into a bottle. Aqua Lumière captures the feeling of standing at the edge of the sea — crisp citrus and sea salt above a base of pale driftwood and white tea.",
    bg: "linear-gradient(135deg, #081520, #030e18)",
    sizes: ["30ml", "50ml", "100ml"],
    wishlist: false
  },
  {
    id: 5, name: "Peony Blanche", category: "floral",
    price: 168, oldPrice: null, badge: null,
    emoji: "🌸", notes: ["Peony", "White Rose", "Lily", "Sandalwood"],
    description: "Delicate and feminine, Peony Blanche is a soft white floral that blooms throughout the day. Layers of peony, white rose and lily over a warm sandalwood base make this an everyday luxury.",
    bg: "linear-gradient(135deg, #20101a, #150b12)",
    sizes: ["30ml", "50ml", "100ml"],
    wishlist: false
  },
  {
    id: 6, name: "Ambre Noir", category: "oriental",
    price: 198, oldPrice: 220, badge: "Sale",
    emoji: "🔮", notes: ["Amber", "Black Pepper", "Patchouli", "Labdanum"],
    description: "Dark, smoky and deeply sensual. Ambre Noir opens with a sharp black pepper before revealing a rich patchouli heart. The deep labdanum and amber base make this a scent for the bold and fearless.",
    bg: "linear-gradient(135deg, #12050f, #0d0309)",
    sizes: ["50ml", "100ml"],
    wishlist: false
  },
  {
    id: 7, name: "Sandalwood Mist", category: "woody",
    price: 175, oldPrice: null, badge: null,
    emoji: "🌙", notes: ["Sandalwood", "Cedarwood", "Iris", "Cashmere"],
    description: "Warm, creamy and utterly serene. Sandalwood Mist wraps you in layers of smooth Indian sandalwood and rich cedarwood, lifted by a delicate iris note and finished with soft cashmere skin.",
    bg: "linear-gradient(135deg, #1a1005, #100a03)",
    sizes: ["30ml", "50ml", "100ml"],
    wishlist: false
  },
  {
    id: 8, name: "Citrus Bloom", category: "fresh",
    price: 120, oldPrice: null, badge: "New",
    emoji: "🍋", notes: ["Lemon", "Grapefruit", "Neroli", "Green Tea"],
    description: "Pure sunshine in a bottle. Citrus Bloom bursts with Italian lemon and pink grapefruit, softened by the delicate sweetness of neroli. A refreshing green tea base keeps it grounded and wearable.",
    bg: "linear-gradient(135deg, #1a1800, #0d0f00)",
    sizes: ["30ml", "50ml", "100ml"],
    wishlist: false
  }
];

let cart = [];

// ========================================
// NAVBAR SCROLL
// ========================================
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
});

// ========================================
// HAMBURGER MENU
// ========================================
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');
hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
  hamburger.classList.toggle('open');
});
navLinks.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => navLinks.classList.remove('open'));
});

// ========================================
// SEARCH
// ========================================
const searchBtn = document.getElementById('searchBtn');
const searchClose = document.getElementById('searchClose');
const searchBar = document.getElementById('searchBar');
const searchInput = document.getElementById('searchInput');
const searchResults = document.getElementById('searchResults');

searchBtn.addEventListener('click', () => {
  searchBar.classList.add('open');
  searchInput.focus();
});
searchClose.addEventListener('click', () => {
  searchBar.classList.remove('open');
  searchInput.value = '';
  searchResults.innerHTML = '';
});
searchInput.addEventListener('input', () => {
  const q = searchInput.value.toLowerCase().trim();
  searchResults.innerHTML = '';
  if (!q) return;
  const matches = products.filter(p =>
    p.name.toLowerCase().includes(q) ||
    p.category.toLowerCase().includes(q) ||
    p.notes.some(n => n.toLowerCase().includes(q))
  );
  matches.forEach(p => {
    const el = document.createElement('div');
    el.className = 'search-result-item';
    el.textContent = `${p.emoji} ${p.name} — $${p.price}`;
    el.addEventListener('click', () => {
      searchBar.classList.remove('open');
      searchInput.value = '';
      searchResults.innerHTML = '';
      openModal(p);
    });
    searchResults.appendChild(el);
  });
  if (!matches.length) {
    searchResults.innerHTML = '<div class="search-result-item" style="opacity:0.5;cursor:default">No results found</div>';
  }
});

// ========================================
// RENDER PRODUCTS
// ========================================
function renderProducts(filter = 'all') {
  const grid = document.getElementById('productsGrid');
  const filtered = filter === 'all' ? products : products.filter(p => p.category === filter);
  grid.innerHTML = '';
  filtered.forEach((p, i) => {
    const card = document.createElement('div');
    card.className = 'product-card reveal';
    card.style.transitionDelay = `${i * 0.07}s`;
    card.innerHTML = `
      <div class="product-img">
        <div class="product-img-bg" style="background:${p.bg}"></div>
        ${p.badge ? `<span class="product-badge">${p.badge}</span>` : ''}
        <button class="product-wishlist ${p.wishlist ? 'active' : ''}" data-id="${p.id}" aria-label="Wishlist">♥</button>
        <span class="product-emoji">${p.emoji}</span>
      </div>
      <div class="product-info">
        <div class="product-category">${p.category}</div>
        <div class="product-name">${p.name}</div>
        <div class="product-notes">${p.notes.slice(0,3).join(' · ')}</div>
        <div class="product-footer">
          <div class="product-price">
            $${p.price}
            ${p.oldPrice ? `<span class="old-price">$${p.oldPrice}</span>` : ''}
          </div>
          <button class="add-to-cart" data-id="${p.id}" aria-label="Add to cart">+</button>
        </div>
      </div>
    `;
    card.addEventListener('click', (e) => {
      if (e.target.closest('.add-to-cart') || e.target.closest('.product-wishlist')) return;
      openModal(p);
    });
    card.querySelector('.add-to-cart').addEventListener('click', (e) => {
      e.stopPropagation();
      addToCart(p);
    });
    card.querySelector('.product-wishlist').addEventListener('click', (e) => {
      e.stopPropagation();
      toggleWishlist(p.id, e.currentTarget);
    });
    grid.appendChild(card);
  });
  observeReveal();
}

// ========================================
// FILTER TABS
// ========================================
document.querySelectorAll('.filter-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.filter-tab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    renderProducts(tab.dataset.cat);
  });
});

// ========================================
// CATEGORY CARDS FILTER
// ========================================
document.querySelectorAll('.category-card').forEach(card => {
  card.addEventListener('click', () => {
    const filter = card.dataset.filter;
    document.querySelector('#bestsellers').scrollIntoView({ behavior: 'smooth' });
    setTimeout(() => {
      document.querySelectorAll('.filter-tab').forEach(t => t.classList.remove('active'));
      document.querySelector(`[data-cat="${filter}"]`).classList.add('active');
      renderProducts(filter);
    }, 500);
  });
});

// ========================================
// WISHLIST
// ========================================
function toggleWishlist(id, btn) {
  const p = products.find(p => p.id === id);
  p.wishlist = !p.wishlist;
  btn.classList.toggle('active', p.wishlist);
  showToast(p.wishlist ? `${p.name} added to wishlist` : `${p.name} removed from wishlist`);
}

// ========================================
// MODAL
// ========================================
const modalOverlay = document.getElementById('modalOverlay');
const productModal = document.getElementById('productModal');
const modalContent = document.getElementById('modalContent');
const modalClose = document.getElementById('modalClose');

function openModal(p) {
  let selectedSize = p.sizes[1] || p.sizes[0];
  function render() {
    modalContent.innerHTML = `
      <div class="modal-body">
        <div class="modal-img" style="background:${p.bg}">
          <span style="font-size:6rem;filter:drop-shadow(0 10px 30px rgba(0,0,0,0.5))">${p.emoji}</span>
        </div>
        <div class="modal-details">
          <div class="product-category">${p.category}</div>
          <h2>${p.name}</h2>
          <div class="modal-price">$${p.price}${p.oldPrice ? ` <span style="font-size:1rem;color:var(--text-muted);text-decoration:line-through">$${p.oldPrice}</span>` : ''}</div>
          <p class="modal-description">${p.description}</p>
          <div class="modal-notes-label">Fragrance Notes</div>
          <div class="modal-notes">
            ${p.notes.map(n => `<span class="note-chip">${n}</span>`).join('')}
          </div>
          <div class="modal-notes-label">Select Size</div>
          <div class="modal-sizes">
            ${p.sizes.map(s => `<button class="size-btn ${s === selectedSize ? 'active' : ''}" data-size="${s}">${s}</button>`).join('')}
          </div>
          <div class="modal-cta">
            <button class="btn btn-gold btn-full modal-add-cart" data-id="${p.id}">Add to Cart — $${p.price}</button>
          </div>
        </div>
      </div>
    `;
    modalContent.querySelectorAll('.size-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        selectedSize = btn.dataset.size;
        render();
      });
    });
    modalContent.querySelector('.modal-add-cart').addEventListener('click', () => {
      addToCart(p, selectedSize);
      closeModal();
    });
  }
  render();
  modalOverlay.classList.add('open');
  productModal.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  modalOverlay.classList.remove('open');
  productModal.classList.remove('open');
  document.body.style.overflow = '';
}

modalClose.addEventListener('click', closeModal);
modalOverlay.addEventListener('click', closeModal);

// ========================================
// CART
// ========================================
const cartOverlay = document.getElementById('cartOverlay');
const cartSidebar = document.getElementById('cartSidebar');
const cartBtn = document.getElementById('cartBtn');
const cartClose = document.getElementById('cartClose');
const cartCount = document.getElementById('cartCount');
const cartItems = document.getElementById('cartItems');
const cartEmpty = document.getElementById('cartEmpty');
const cartFooter = document.getElementById('cartFooter');
const cartTotal = document.getElementById('cartTotal');

function openCart() {
  cartOverlay.classList.add('open');
  cartSidebar.classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeCart() {
  cartOverlay.classList.remove('open');
  cartSidebar.classList.remove('open');
  document.body.style.overflow = '';
}

cartBtn.addEventListener('click', openCart);
cartClose.addEventListener('click', closeCart);
cartOverlay.addEventListener('click', closeCart);

function addToCart(product, size = '50ml') {
  const existing = cart.find(i => i.id === product.id && i.size === size);
  if (existing) {
    existing.qty++;
  } else {
    cart.push({ ...product, size, qty: 1 });
  }
  updateCart();
  showToast(`${product.emoji} ${product.name} added to cart`);
  openCart();
}

function removeFromCart(id, size) {
  cart = cart.filter(i => !(i.id === id && i.size === size));
  updateCart();
}

function changeQty(id, size, delta) {
  const item = cart.find(i => i.id === id && i.size === size);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) removeFromCart(id, size);
  else updateCart();
}

function updateCart() {
  const total = cart.reduce((sum, i) => sum + i.price * i.qty, 0);
  const count = cart.reduce((sum, i) => sum + i.qty, 0);

  cartCount.textContent = count;
  cartCount.style.display = count > 0 ? 'flex' : 'none';
  cartTotal.textContent = `$${total.toFixed(2)}`;

  cartEmpty.style.display = cart.length === 0 ? 'flex' : 'none';
  cartFooter.style.display = cart.length > 0 ? 'block' : 'none';

  cartItems.innerHTML = '';
  cart.forEach(item => {
    const el = document.createElement('div');
    el.className = 'cart-item';
    el.innerHTML = `
      <div class="cart-item-img" style="background:${item.bg}">${item.emoji}</div>
      <div class="cart-item-info">
        <div class="cart-item-name">${item.name}</div>
        <div class="cart-item-price">$${item.price} · ${item.size}</div>
      </div>
      <div class="cart-item-qty">
        <button class="qty-btn" data-id="${item.id}" data-size="${item.size}" data-delta="-1">−</button>
        <span class="qty-num">${item.qty}</span>
        <button class="qty-btn" data-id="${item.id}" data-size="${item.size}" data-delta="1">+</button>
      </div>
    `;
    cartItems.appendChild(el);
  });

  cartItems.querySelectorAll('.qty-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      changeQty(parseInt(btn.dataset.id), btn.dataset.size, parseInt(btn.dataset.delta));
    });
  });
}

// ========================================
// NEWSLETTER
// ========================================
document.getElementById('newsletterForm').addEventListener('submit', (e) => {
  e.preventDefault();
  e.target.querySelector('input').value = '';
  showToast('✓ Welcome to LUMIÈRE! You\'re subscribed.');
});

// ========================================
// TOAST
// ========================================
const toast = document.getElementById('toast');
let toastTimeout;
function showToast(message) {
  clearTimeout(toastTimeout);
  toast.textContent = message;
  toast.classList.add('show');
  toastTimeout = setTimeout(() => toast.classList.remove('show'), 3000);
}

// ========================================
// SCROLL REVEAL
// ========================================
function observeReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        observer.unobserve(e.target);
      }
    });
  }, { threshold: 0.1 });
  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}

// Add reveal class to sections
function initReveal() {
  document.querySelectorAll('.category-card, .testimonial-card, .about-text, .about-visual, .section-header, .banner-content, .newsletter-inner > div').forEach(el => {
    el.classList.add('reveal');
  });
  observeReveal();
}

// ========================================
// INIT
// ========================================
renderProducts();
initReveal();
updateCart();
