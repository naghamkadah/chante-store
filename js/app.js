import { PRODUCTS, CURRENCY_RATES } from './data.js';

const STORAGE_KEYS = {
  bag: 'nea_bag_v1',
  wishlist: 'nea_wishlist_v1',
  currency: 'nea_currency_v1'
};

const state = {
  category: 'all',
  sort: 'featured',
  search: '',
  currency: localStorage.getItem(STORAGE_KEYS.currency) || 'USD',
  bag: JSON.parse(localStorage.getItem(STORAGE_KEYS.bag) || '[]'),
  wishlist: JSON.parse(localStorage.getItem(STORAGE_KEYS.wishlist) || '[]'),
  promoApplied: false,
  activeModalProduct: null,
  modalColor: '',
  modalSize: 'M'
};

const FREE_SHIPPING_THRESHOLD_USD = 120;

const el = {
  productGrid: document.getElementById('productGrid'),
  itemCount: document.getElementById('itemCount'),
  emptyState: document.getElementById('emptyState'),
  sortSelect: document.getElementById('sortSelect'),
  currencySelect: document.getElementById('currencySelect'),
  searchToggleBtn: document.getElementById('searchToggleBtn'),
  searchDrawer: document.getElementById('searchDrawer'),
  searchInput: document.getElementById('searchInput'),
  searchCloseBtn: document.getElementById('searchCloseBtn'),
  bagBtn: document.getElementById('bagBtn'),
  bagCount: document.getElementById('bagCount'),
  bagDrawerCount: document.getElementById('bagDrawerCount'),
  bagDrawer: document.getElementById('bagDrawer'),
  bagBackdrop: document.getElementById('bagBackdrop'),
  bagCloseBtn: document.getElementById('bagCloseBtn'),
  bagItemsContainer: document.getElementById('bagItemsContainer'),
  bagFooter: document.getElementById('bagFooter'),
  bagSubtotal: document.getElementById('bagSubtotal'),
  bagDiscount: document.getElementById('bagDiscount'),
  discountRow: document.getElementById('discountRow'),
  bagTotal: document.getElementById('bagTotal'),
  shippingText: document.getElementById('shippingText'),
  shippingBarFill: document.getElementById('shippingBarFill'),
  promoInput: document.getElementById('promoInput'),
  applyPromoBtn: document.getElementById('applyPromoBtn'),
  promoFeedback: document.getElementById('promoFeedback'),
  checkoutBtn: document.getElementById('checkoutBtn'),
  wishlistCount: document.getElementById('wishlistCount'),
  wishlistBtn: document.getElementById('wishlistBtn'),
  mobileMenuBtn: document.getElementById('mobileMenuBtn'),
  mobileMenuBackdrop: document.getElementById('mobileMenuBackdrop'),
  mobileDrawer: document.getElementById('mobileDrawer'),
  mobileMenuClose: document.getElementById('mobileMenuClose'),
  productModalBackdrop: document.getElementById('productModalBackdrop'),
  productModal: document.getElementById('productModal'),
  modalCloseBtn: document.getElementById('modalCloseBtn'),
  modalImage: document.getElementById('modalImage'),
  modalCategory: document.getElementById('modalCategory'),
  modalTitle: document.getElementById('modalTitle'),
  modalPrice: document.getElementById('modalPrice'),
  modalDesc: document.getElementById('modalDesc'),
  modalColorName: document.getElementById('modalColorName'),
  modalSwatches: document.getElementById('modalSwatches'),
  modalSizes: document.getElementById('modalSizes'),
  modalFabric: document.getElementById('modalFabric'),
  modalCare: document.getElementById('modalCare'),
  modalAddToBagBtn: document.getElementById('modalAddToBagBtn'),
  toggleSizeChartBtn: document.getElementById('toggleSizeChartBtn'),
  sizeChartBox: document.getElementById('sizeChartBox'),
  checkoutModalBackdrop: document.getElementById('checkoutModalBackdrop'),
  checkoutModal: document.getElementById('checkoutModal'),
  checkoutCloseBtn: document.getElementById('checkoutCloseBtn'),
  checkoutDoneBtn: document.getElementById('checkoutDoneBtn'),
  checkoutSummary: document.getElementById('checkoutSummary'),
  newsletterForm: document.getElementById('newsletterForm'),
  newsletterEmail: document.getElementById('newsletterEmail'),
  newsletterMsg: document.getElementById('newsletterMsg'),
  resetFiltersBtn: document.getElementById('resetFiltersBtn'),
  toast: document.getElementById('toast')
};

function formatPrice(usdAmount) {
  const cfg = CURRENCY_RATES[state.currency] || CURRENCY_RATES.USD;
  const converted = usdAmount * cfg.rate;
  return `${cfg.symbol}${converted.toFixed(2)}`;
}

let toastTimer;
function showToast(message) {
  el.toast.textContent = message;
  el.toast.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    el.toast.hidden = true;
  }, 2400);
}

function saveState() {
  localStorage.setItem(STORAGE_KEYS.bag, JSON.stringify(state.bag));
  localStorage.setItem(STORAGE_KEYS.wishlist, JSON.stringify(state.wishlist));
  localStorage.setItem(STORAGE_KEYS.currency, state.currency);
}

function getFilteredProducts() {
  const q = state.search.trim().toLowerCase();
  let list = PRODUCTS.filter((p) => {
    const matchCategory = state.category === 'all' || p.category === state.category;
    const matchSearch =
      !q ||
      p.name.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q) ||
      p.categoryLabel.toLowerCase().includes(q);
    return matchCategory && matchSearch;
  });

  if (state.sort === 'price-asc') {
    list = [...list].sort((a, b) => a.priceUSD - b.priceUSD);
  } else if (state.sort === 'price-desc') {
    list = [...list].sort((a, b) => b.priceUSD - a.priceUSD);
  } else if (state.sort === 'newest') {
    list = [...list].sort((a, b) => Number(b.isNew) - Number(a.isNew));
  }
  return list;
}

function renderProducts() {
  const items = getFilteredProducts();
  el.itemCount.textContent = `${items.length} ${items.length === 1 ? 'PIECE' : 'PIECES'}`;

  if (items.length === 0) {
    el.productGrid.innerHTML = '';
    el.emptyState.hidden = false;
    return;
  }

  el.emptyState.hidden = true;
  el.productGrid.innerHTML = items
    .map((p) => {
      const isSaved = state.wishlist.includes(p.id);
      const swatches = p.colors
        .map((c) => `<span class="swatch-dot" style="background:${c.hex}" title="${c.name}"></span>`)
        .join('');
      const quickSizes = p.sizes
        .map((s) => `<button type="button" class="quick-size-btn" data-quick-add="${p.id}" data-size="${s}">${s}</button>`)
        .join('');

      return `
        <article class="product-card" data-product-id="${p.id}">
          <div class="product-media" data-open-modal="${p.id}">
            <img src="${p.image}" alt="${p.name}" loading="lazy" />
            ${p.badge ? `<span class="product-badge">${p.badge}</span>` : ''}
            <button
              type="button"
              class="wishlist-card-btn ${isSaved ? 'active' : ''}"
              data-toggle-wishlist="${p.id}"
              aria-label="Save ${p.name} to wishlist"
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                <path d="M12 21s-7.5-4.8-9.5-9C1 8.5 3.3 5 6.8 5c2 0 3.7 1.1 5.2 2.9C13.5 6.1 15.2 5 17.2 5 20.7 5 23 8.5 21.5 12c-2 4.2-9.5 9-9.5 9z" />
              </svg>
            </button>
            <div class="quick-add-bar" onclick="event.stopPropagation()">
              <span class="quick-add-label">QUICK ADD</span>
              <div class="quick-size-list">${quickSizes}</div>
            </div>
          </div>
          <div class="product-info">
            <div class="product-title-row">
              <h3 class="product-name" data-open-modal="${p.id}">${p.name}</h3>
              <span class="product-price">${formatPrice(p.priceUSD)}</span>
            </div>
            <div class="product-swatches">${swatches}</div>
          </div>
        </article>
      `;
    })
    .join('');
}

function addToBag(productId, size, colorName) {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product) return;
  const chosenColor = colorName || product.colors[0].name;
  const existing = state.bag.find(
    (item) => item.id === productId && item.size === size && item.color === chosenColor
  );
  if (existing) {
    existing.qty += 1;
  } else {
    state.bag.push({
      id: product.id,
      name: product.name,
      priceUSD: product.priceUSD,
      image: product.image,
      size,
      color: chosenColor,
      qty: 1
    });
  }
  saveState();
  renderBag();
  showToast(`Added ${product.name} (${size}) to bag`);
}

function renderBag() {
  const totalQty = state.bag.reduce((sum, item) => sum + item.qty, 0);
  el.bagCount.textContent = totalQty;
  el.bagDrawerCount.textContent = totalQty;
  el.wishlistCount.textContent = state.wishlist.length;

  const subtotalUSD = state.bag.reduce((sum, item) => sum + item.priceUSD * item.qty, 0);
  const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD_USD - subtotalUSD);
  const progress = Math.min(100, (subtotalUSD / FREE_SHIPPING_THRESHOLD_USD) * 100);
  el.shippingBarFill.style.width = `${progress}%`;
  el.shippingText.textContent =
    remaining === 0
      ? 'You unlocked complimentary express shipping'
      : `Add ${formatPrice(remaining)} more for complimentary express shipping`;

  if (state.bag.length === 0) {
    el.bagItemsContainer.innerHTML = `
      <div class="bag-empty">
        <p>Your shopping bag is currently empty.</p>
      </div>
    `;
    el.bagFooter.hidden = true;
    return;
  }

  el.bagFooter.hidden = false;
  el.bagItemsContainer.innerHTML = state.bag
    .map(
      (item, index) => `
      <div class="bag-item">
        <img src="${item.image}" alt="${item.name}" />
        <div class="bag-item-info">
          <div>
            <div class="bag-item-top">
              <span class="bag-item-title">${item.name}</span>
              <span>${formatPrice(item.priceUSD * item.qty)}</span>
            </div>
            <p class="bag-item-meta">${item.color} · Size ${item.size}</p>
          </div>
          <div class="bag-item-bottom">
            <div class="qty-control">
              <button type="button" data-qty-delta="-1" data-bag-index="${index}" aria-label="Decrease quantity">-</button>
              <span>${item.qty}</span>
              <button type="button" data-qty-delta="1" data-bag-index="${index}" aria-label="Increase quantity">+</button>
            </div>
            <button type="button" class="remove-item-btn" data-remove-index="${index}">REMOVE</button>
          </div>
        </div>
      </div>
    `
    )
    .join('');

  const discountUSD = state.promoApplied ? subtotalUSD * 0.1 : 0;
  const totalUSD = subtotalUSD - discountUSD;
  el.bagSubtotal.textContent = formatPrice(subtotalUSD);
  el.discountRow.hidden = !state.promoApplied;
  el.bagDiscount.textContent = `-${formatPrice(discountUSD)}`;
  el.bagTotal.textContent = formatPrice(totalUSD);
}

function openBag() {
  el.bagDrawer.hidden = false;
  el.bagBackdrop.hidden = false;
}

function closeBag() {
  el.bagDrawer.hidden = true;
  el.bagBackdrop.hidden = true;
}

function openProductModal(productId) {
  const p = PRODUCTS.find((item) => item.id === productId);
  if (!p) return;
  state.activeModalProduct = p;
  state.modalColor = p.colors[0].name;
  state.modalSize = 'M';

  el.modalImage.src = p.image;
  el.modalImage.alt = p.name;
  el.modalCategory.textContent = p.categoryLabel;
  el.modalTitle.textContent = p.name;
  el.modalPrice.textContent = formatPrice(p.priceUSD);
  el.modalDesc.textContent = p.description;
  el.modalFabric.textContent = p.fabric;
  el.modalCare.textContent = p.care;
  el.modalColorName.textContent = state.modalColor;
  el.sizeChartBox.hidden = true;

  el.modalSwatches.innerHTML = p.colors
    .map(
      (c, i) => `
      <button
        type="button"
        class="modal-swatch ${i === 0 ? 'active' : ''}"
        style="background:${c.hex}"
        data-modal-color="${c.name}"
        aria-label="${c.name}"
      ></button>
    `
    )
    .join('');

  el.modalSizes.innerHTML = p.sizes
    .map(
      (s) => `
      <button type="button" class="size-btn ${s === state.modalSize ? 'active' : ''}" data-modal-size="${s}">${s}</button>
    `
    )
    .join('');

  el.productModal.hidden = false;
  el.productModalBackdrop.hidden = false;
}

function closeProductModal() {
  el.productModal.hidden = true;
  el.productModalBackdrop.hidden = true;
}

function setActiveCategory(category) {
  state.category = category;
  document.querySelectorAll('.cat-tab').forEach((tab) => {
    const active = tab.dataset.category === category;
    tab.classList.toggle('active', active);
    tab.setAttribute('aria-selected', String(active));
  });
  renderProducts();
}

function bindEvents() {
  el.currencySelect.value = state.currency;
  el.currencySelect.addEventListener('change', (e) => {
    state.currency = e.target.value;
    saveState();
    renderProducts();
    renderBag();
    if (!el.productModal.hidden && state.activeModalProduct) {
      el.modalPrice.textContent = formatPrice(state.activeModalProduct.priceUSD);
    }
  });

  document.querySelectorAll('.cat-tab').forEach((tab) => {
    tab.addEventListener('click', () => setActiveCategory(tab.dataset.category));
  });

  document.querySelectorAll('[data-filter], [data-filter-trigger]').forEach((link) => {
    link.addEventListener('click', () => {
      const cat = link.dataset.filter || link.dataset.filterTrigger;
      if (cat) setActiveCategory(cat);
      el.mobileDrawer.hidden = true;
      el.mobileMenuBackdrop.hidden = true;
    });
  });

  el.sortSelect.addEventListener('change', (e) => {
    state.sort = e.target.value;
    renderProducts();
  });

  el.searchToggleBtn.addEventListener('click', () => {
    el.searchDrawer.hidden = !el.searchDrawer.hidden;
    if (!el.searchDrawer.hidden) el.searchInput.focus();
  });

  el.searchCloseBtn.addEventListener('click', () => {
    el.searchDrawer.hidden = true;
    state.search = '';
    el.searchInput.value = '';
    renderProducts();
  });

  el.searchInput.addEventListener('input', (e) => {
    state.search = e.target.value;
    renderProducts();
  });

  el.resetFiltersBtn.addEventListener('click', () => {
    state.search = '';
    el.searchInput.value = '';
    setActiveCategory('all');
  });

  el.productGrid.addEventListener('click', (e) => {
    const quickBtn = e.target.closest('[data-quick-add]');
    if (quickBtn) {
      addToBag(quickBtn.dataset.quickAdd, quickBtn.dataset.size);
      openBag();
      return;
    }

    const wishBtn = e.target.closest('[data-toggle-wishlist]');
    if (wishBtn) {
      e.stopPropagation();
      const id = wishBtn.dataset.toggleWishlist;
      const idx = state.wishlist.indexOf(id);
      if (idx >= 0) {
        state.wishlist.splice(idx, 1);
        showToast('Removed from wishlist');
      } else {
        state.wishlist.push(id);
        showToast('Saved to wishlist');
      }
      saveState();
      renderProducts();
      renderBag();
      return;
    }

    const modalTrigger = e.target.closest('[data-open-modal]');
    if (modalTrigger) {
      openProductModal(modalTrigger.dataset.openModal);
    }
  });

  el.wishlistBtn.addEventListener('click', () => {
    showToast(`Wishlist: ${state.wishlist.length} saved ${state.wishlist.length === 1 ? 'piece' : 'pieces'}`);
  });

  el.bagBtn.addEventListener('click', openBag);
  el.bagCloseBtn.addEventListener('click', closeBag);
  el.bagBackdrop.addEventListener('click', closeBag);

  el.bagItemsContainer.addEventListener('click', (e) => {
    const qtyBtn = e.target.closest('[data-qty-delta]');
    if (qtyBtn) {
      const idx = Number(qtyBtn.dataset.bagIndex);
      const delta = Number(qtyBtn.dataset.qtyDelta);
      state.bag[idx].qty += delta;
      if (state.bag[idx].qty <= 0) state.bag.splice(idx, 1);
      saveState();
      renderBag();
      return;
    }
    const remBtn = e.target.closest('[data-remove-index]');
    if (remBtn) {
      state.bag.splice(Number(remBtn.dataset.removeIndex), 1);
      saveState();
      renderBag();
    }
  });

  el.applyPromoBtn.addEventListener('click', () => {
    const code = el.promoInput.value.trim().toUpperCase();
    el.promoFeedback.hidden = false;
    if (code === 'WELCOME10') {
      state.promoApplied = true;
      el.promoFeedback.textContent = '10% welcome discount applied.';
      renderBag();
    } else {
      state.promoApplied = false;
      el.promoFeedback.textContent = 'Invalid code. Try WELCOME10.';
      renderBag();
    }
  });

  el.checkoutBtn.addEventListener('click', () => {
    const itemLines = state.bag
      .map((i) => `<div>${i.qty}× ${i.name} (${i.size}, ${i.color}) — ${formatPrice(i.priceUSD * i.qty)}</div>`)
      .join('');
    el.checkoutSummary.innerHTML = `${itemLines}<hr style="margin:10px 0;border:none;border-top:1px solid #e5e4e0" /><strong>Total: ${el.bagTotal.textContent}</strong>`;
    closeBag();
    el.checkoutModal.hidden = false;
    el.checkoutModalBackdrop.hidden = false;
  });

  const closeCheckout = () => {
    el.checkoutModal.hidden = true;
    el.checkoutModalBackdrop.hidden = true;
  };
  el.checkoutCloseBtn.addEventListener('click', closeCheckout);
  el.checkoutModalBackdrop.addEventListener('click', closeCheckout);
  el.checkoutDoneBtn.addEventListener('click', () => {
    state.bag = [];
    state.promoApplied = false;
    saveState();
    renderBag();
    closeCheckout();
  });

  el.modalCloseBtn.addEventListener('click', closeProductModal);
  el.productModalBackdrop.addEventListener('click', closeProductModal);

  el.modalSwatches.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-modal-color]');
    if (!btn) return;
    state.modalColor = btn.dataset.modalColor;
    el.modalColorName.textContent = state.modalColor;
    el.modalSwatches.querySelectorAll('.modal-swatch').forEach((s) => s.classList.toggle('active', s === btn));
  });

  el.modalSizes.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-modal-size]');
    if (!btn) return;
    state.modalSize = btn.dataset.modalSize;
    el.modalSizes.querySelectorAll('.size-btn').forEach((s) => s.classList.toggle('active', s === btn));
  });

  el.toggleSizeChartBtn.addEventListener('click', () => {
    el.sizeChartBox.hidden = !el.sizeChartBox.hidden;
  });

  el.modalAddToBagBtn.addEventListener('click', () => {
    if (!state.activeModalProduct) return;
    addToBag(state.activeModalProduct.id, state.modalSize, state.modalColor);
    closeProductModal();
    openBag();
  });

  el.mobileMenuBtn.addEventListener('click', () => {
    el.mobileDrawer.hidden = false;
    el.mobileMenuBackdrop.hidden = false;
  });
  const closeMobile = () => {
    el.mobileDrawer.hidden = true;
    el.mobileMenuBackdrop.hidden = true;
  };
  el.mobileMenuClose.addEventListener('click', closeMobile);
  el.mobileMenuBackdrop.addEventListener('click', closeMobile);

  el.newsletterForm.addEventListener('submit', (e) => {
    e.preventDefault();
    el.newsletterMsg.hidden = false;
    el.newsletterMsg.textContent = `Thank you — ${el.newsletterEmail.value} is on the CHANTÉ list.`;
    el.newsletterEmail.value = '';
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeProductModal();
      closeBag();
      closeMobile();
      closeCheckout();
      el.searchDrawer.hidden = true;
    }
  });
}

bindEvents();
renderProducts();
renderBag();
