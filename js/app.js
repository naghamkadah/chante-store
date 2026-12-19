import { PRODUCTS, CURRENCY_RATES, STORE_CONFIG } from './data.js?v=3';
import { LANGUAGES, TRANSLATIONS } from './i18n.js?v=3';

const STORAGE_KEYS = {
  bag: 'chante_bag_v1',
  wishlist: 'chante_wishlist_v1',
  currency: 'chante_currency_v1',
  lang: 'chante_lang_v1'
};

const state = {
  category: 'all',
  sort: 'featured',
  search: '',
  lang: localStorage.getItem(STORAGE_KEYS.lang) || 'en',
  currency: localStorage.getItem(STORAGE_KEYS.currency) || 'USD',
  bag: JSON.parse(localStorage.getItem(STORAGE_KEYS.bag) || '[]'),
  wishlist: JSON.parse(localStorage.getItem(STORAGE_KEYS.wishlist) || '[]'),
  promoApplied: false,
  activeModalProduct: null,
  modalColorIdx: 0,
  modalSize: 'M'
};

const FREE_SHIPPING_THRESHOLD_USD = 120;

const el = {
  productGrid: document.getElementById('productGrid'),
  itemCount: document.getElementById('itemCount'),
  emptyState: document.getElementById('emptyState'),
  sortSelect: document.getElementById('sortSelect'),
  langSelect: document.getElementById('langSelect'),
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
  checkoutFormView: document.getElementById('checkoutFormView'),
  checkoutSuccessView: document.getElementById('checkoutSuccessView'),
  checkoutForm: document.getElementById('checkoutForm'),
  checkoutSummary: document.getElementById('checkoutSummary'),
  checkoutSuccessSummary: document.getElementById('checkoutSuccessSummary'),
  waFallbackLink: document.getElementById('waFallbackLink'),
  cardPayFallbackLink: document.getElementById('cardPayFallbackLink'),
  checkoutDoneBtn: document.getElementById('checkoutDoneBtn'),
  custName: document.getElementById('custName'),
  custPhone: document.getElementById('custPhone'),
  custCity: document.getElementById('custCity'),
  custAddress: document.getElementById('custAddress'),
  custPayment: document.getElementById('custPayment'),
  newsletterForm: document.getElementById('newsletterForm'),
  newsletterEmail: document.getElementById('newsletterEmail'),
  newsletterMsg: document.getElementById('newsletterMsg'),
  resetFiltersBtn: document.getElementById('resetFiltersBtn'),
  toast: document.getElementById('toast')
};

function t(key, vars = {}) {
  const dict = TRANSLATIONS[state.lang] || TRANSLATIONS.en;
  let text = dict[key] || TRANSLATIONS.en[key] || key;
  for (const [k, v] of Object.entries(vars)) {
    text = text.replace(`{${k}}`, v);
  }
  return text;
}

function localizeField(fieldObj) {
  if (!fieldObj) return '';
  if (typeof fieldObj === 'string') return fieldObj;
  return fieldObj[state.lang] || fieldObj.en || '';
}

function formatPrice(usdAmount) {
  const cfg = CURRENCY_RATES[state.currency] || CURRENCY_RATES.USD;
  const converted = usdAmount * cfg.rate;
  return `${cfg.symbol}${converted.toFixed(2)}`;
}

function numericPrice(usdAmount) {
  const cfg = CURRENCY_RATES[state.currency] || CURRENCY_RATES.USD;
  return Number((usdAmount * cfg.rate).toFixed(2));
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
  localStorage.setItem(STORAGE_KEYS.lang, state.lang);
}

function applyLanguage(lang) {
  state.lang = LANGUAGES[lang] ? lang : 'en';
  const cfg = LANGUAGES[state.lang];
  document.documentElement.lang = cfg.code;
  document.documentElement.dir = cfg.dir;
  el.langSelect.value = state.lang;

  document.querySelectorAll('[data-i18n]').forEach((node) => {
    node.textContent = t(node.dataset.i18n);
  });

  document.querySelectorAll('[data-i18n-placeholder]').forEach((node) => {
    node.placeholder = t(node.dataset.i18nPlaceholder);
  });

  saveState();
  renderProducts();
  renderBag();

  if (!el.productModal.hidden && state.activeModalProduct) {
    openProductModal(state.activeModalProduct.id);
  }
}

function getFilteredProducts() {
  const q = state.search.trim().toLowerCase();
  let list = PRODUCTS.filter((p) => {
    const matchCategory = state.category === 'all' || p.category === state.category;
    const searchable = [
      p.name.en, p.name.ar, p.name.he,
      p.description.en, p.description.ar, p.description.he,
      p.categoryLabel.en, p.categoryLabel.ar, p.categoryLabel.he
    ].join(' ').toLowerCase();
    const matchSearch = !q || searchable.includes(q);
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
  el.itemCount.textContent = `${items.length} ${items.length === 1 ? t('pieceSingular') : t('piecePlural')}`;

  if (items.length === 0) {
    el.productGrid.innerHTML = '';
    el.emptyState.hidden = false;
    return;
  }

  el.emptyState.hidden = true;
  el.productGrid.innerHTML = items
    .map((p) => {
      const isSaved = state.wishlist.includes(p.id);
      const pName = localizeField(p.name);
      const pBadge = localizeField(p.badge);
      const swatches = p.colors
        .map((c) => `<span class="swatch-dot" style="background:${c.hex}" title="${localizeField(c.name)}"></span>`)
        .join('');
      const quickSizes = p.sizes
        .map((s) => `<button type="button" class="quick-size-btn" data-quick-add="${p.id}" data-size="${s}">${s}</button>`)
        .join('');

      return `
        <article class="product-card" data-product-id="${p.id}">
          <div class="product-media" data-open-modal="${p.id}">
            <img src="${p.image}" alt="${pName}" loading="lazy" />
            ${pBadge ? `<span class="product-badge">${pBadge}</span>` : ''}
            <button
              type="button"
              class="wishlist-card-btn ${isSaved ? 'active' : ''}"
              data-toggle-wishlist="${p.id}"
              aria-label="Wishlist"
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                <path d="M12 21s-7.5-4.8-9.5-9C1 8.5 3.3 5 6.8 5c2 0 3.7 1.1 5.2 2.9C13.5 6.1 15.2 5 17.2 5 20.7 5 23 8.5 21.5 12c-2 4.2-9.5 9-9.5 9z" />
              </svg>
            </button>
            <div class="quick-add-bar" onclick="event.stopPropagation()">
              <span class="quick-add-label">${t('quickAdd')}</span>
              <div class="quick-size-list">${quickSizes}</div>
            </div>
          </div>
          <div class="product-info">
            <div class="product-title-row">
              <h3 class="product-name" data-open-modal="${p.id}">${pName}</h3>
              <span class="product-price">${formatPrice(p.priceUSD)}</span>
            </div>
            <div class="product-swatches">${swatches}</div>
          </div>
        </article>
      `;
    })
    .join('');
}

function addToBag(productId, size, colorIdx = 0) {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product) return;
  const chosenColor = product.colors[colorIdx] || product.colors[0];
  const colorKey = chosenColor.name.en;
  const existing = state.bag.find(
    (item) => item.id === productId && item.size === size && item.colorKey === colorKey
  );
  if (existing) {
    existing.qty += 1;
  } else {
    state.bag.push({
      id: product.id,
      priceUSD: product.priceUSD,
      image: product.image,
      size,
      colorKey,
      colorIdx,
      qty: 1
    });
  }
  saveState();
  renderBag();
  showToast(t('addedToast', { name: localizeField(product.name), size }));
}

function getBagTotals() {
  const subtotalUSD = state.bag.reduce((sum, item) => sum + item.priceUSD * item.qty, 0);
  const discountUSD = state.promoApplied ? subtotalUSD * 0.1 : 0;
  const totalUSD = subtotalUSD - discountUSD;
  return { subtotalUSD, discountUSD, totalUSD };
}

function renderBag() {
  const totalQty = state.bag.reduce((sum, item) => sum + item.qty, 0);
  el.bagCount.textContent = totalQty;
  el.bagDrawerCount.textContent = totalQty;
  el.wishlistCount.textContent = state.wishlist.length;

  const { subtotalUSD, discountUSD, totalUSD } = getBagTotals();
  const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD_USD - subtotalUSD);
  const progress = Math.min(100, (subtotalUSD / FREE_SHIPPING_THRESHOLD_USD) * 100);
  el.shippingBarFill.style.width = `${progress}%`;
  el.shippingText.textContent =
    remaining === 0
      ? t('freeShippingUnlocked')
      : t('freeShippingRemaining', { amount: formatPrice(remaining) });

  if (state.bag.length === 0) {
    el.bagItemsContainer.innerHTML = `<div class="bag-empty"><p>${t('bagEmpty')}</p></div>`;
    el.bagFooter.hidden = true;
    return;
  }

  el.bagFooter.hidden = false;
  el.bagItemsContainer.innerHTML = state.bag
    .map((item, index) => {
      const prod = PRODUCTS.find((p) => p.id === item.id);
      const itemName = prod ? localizeField(prod.name) : item.id;
      const colorObj = prod && prod.colors[item.colorIdx || 0];
      const colorLabel = colorObj ? localizeField(colorObj.name) : item.colorKey;
      return `
        <div class="bag-item">
          <img src="${item.image}" alt="${itemName}" />
          <div class="bag-item-info">
            <div>
              <div class="bag-item-top">
                <span class="bag-item-title">${itemName}</span>
                <span>${formatPrice(item.priceUSD * item.qty)}</span>
              </div>
              <p class="bag-item-meta">${colorLabel} · ${item.size}</p>
            </div>
            <div class="bag-item-bottom">
              <div class="qty-control">
                <button type="button" data-qty-delta="-1" data-bag-index="${index}" aria-label="Decrease quantity">-</button>
                <span>${item.qty}</span>
                <button type="button" data-qty-delta="1" data-bag-index="${index}" aria-label="Increase quantity">+</button>
              </div>
              <button type="button" class="remove-item-btn" data-remove-index="${index}">${t('removeBtn')}</button>
            </div>
          </div>
        </div>
      `;
    })
    .join('');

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
  state.modalColorIdx = 0;
  state.modalSize = 'M';

  el.modalImage.src = p.image;
  el.modalImage.alt = localizeField(p.name);
  el.modalCategory.textContent = localizeField(p.categoryLabel);
  el.modalTitle.textContent = localizeField(p.name);
  el.modalPrice.textContent = formatPrice(p.priceUSD);
  el.modalDesc.textContent = localizeField(p.description);
  el.modalFabric.textContent = localizeField(p.fabric);
  el.modalCare.textContent = localizeField(p.care);
  el.modalColorName.textContent = localizeField(p.colors[0].name);
  el.sizeChartBox.hidden = true;

  el.modalSwatches.innerHTML = p.colors
    .map(
      (c, i) => `
      <button
        type="button"
        class="modal-swatch ${i === 0 ? 'active' : ''}"
        style="background:${c.hex}"
        data-modal-color-idx="${i}"
        aria-label="${localizeField(c.name)}"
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

function buildOrderSummaryHtml() {
  const { totalUSD } = getBagTotals();
  const lines = state.bag.map((item) => {
    const prod = PRODUCTS.find((p) => p.id === item.id);
    const name = prod ? localizeField(prod.name) : item.id;
    const colorObj = prod && prod.colors[item.colorIdx || 0];
    const color = colorObj ? localizeField(colorObj.name) : item.colorKey;
    return `<div>${item.qty}× ${name} (${color}, ${item.size}) — ${formatPrice(item.priceUSD * item.qty)}</div>`;
  });
  return `${lines.join('')}<hr style="margin:10px 0;border:none;border-top:1px solid #e5e4e0" /><strong>${t('estimatedTotal')}: ${formatPrice(totalUSD)}</strong>`;
}

async function logOrderToGoogleSheets(orderPayload) {
  if (!STORE_CONFIG.googleSheetsWebhookUrl) return;
  try {
    await fetch(STORE_CONFIG.googleSheetsWebhookUrl, {
      method: 'POST',
      mode: 'no-cors',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(orderPayload)
    });
  } catch (err) {
    console.warn('Google Sheets webhook error:', err);
  }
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

  el.langSelect.value = state.lang;
  el.langSelect.addEventListener('change', (e) => applyLanguage(e.target.value));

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
      addToBag(quickBtn.dataset.quickAdd, quickBtn.dataset.size, 0);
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
        showToast(t('removedWishlist'));
      } else {
        state.wishlist.push(id);
        showToast(t('savedWishlist'));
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
    showToast(t('wishlistToast', { count: state.wishlist.length }));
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
      el.promoFeedback.textContent = t('promoAppliedMsg');
      renderBag();
    } else {
      state.promoApplied = false;
      el.promoFeedback.textContent = t('promoInvalidMsg');
      renderBag();
    }
  });

  el.checkoutBtn.addEventListener('click', () => {
    el.checkoutFormView.hidden = false;
    el.checkoutSuccessView.hidden = true;
    el.checkoutSummary.innerHTML = buildOrderSummaryHtml();
    closeBag();
    el.checkoutModal.hidden = false;
    el.checkoutModalBackdrop.hidden = false;
  });

  el.checkoutForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const { totalUSD } = getBagTotals();
    const orderId = `CH-${Date.now().toString().slice(-6)}`;
    const totalCount = state.bag.reduce((s, i) => s + i.qty, 0);
    const paymentText = el.custPayment.options[el.custPayment.selectedIndex].textContent;

    const itemTextLines = state.bag.map((item) => {
      const prod = PRODUCTS.find((p) => p.id === item.id);
      const name = prod ? prod.name.en : item.id;
      const color = prod && prod.colors[item.colorIdx || 0] ? prod.colors[item.colorIdx || 0].name.en : item.colorKey;
      return `${item.qty}x ${name} (${color}, ${item.size})`;
    });

    const payload = {
      orderId,
      date: new Date().toISOString(),
      customerName: el.custName.value.trim(),
      phone: el.custPhone.value.trim(),
      city: el.custCity.value.trim(),
      address: el.custAddress.value.trim(),
      paymentMethod: paymentText,
      items: itemTextLines.join(' | '),
      itemsCount: totalCount,
      totalAmount: numericPrice(totalUSD),
      currency: state.currency,
      language: state.lang
    };

    await logOrderToGoogleSheets(payload);

    const waMessage = [
      `*CHANTÉ ATELIER — Order ${orderId}*`,
      `Name: ${payload.customerName}`,
      `Phone: ${payload.phone}`,
      `City: ${payload.city}`,
      `Address: ${payload.address}`,
      `Payment: ${payload.paymentMethod}`,
      '',
      '*Items:*',
      ...itemTextLines.map((line) => `• ${line}`),
      '',
      `*Total:* ${formatPrice(totalUSD)} (${state.currency})`
    ].join('\n');

    const waUrl = `https://wa.me/${STORE_CONFIG.whatsappNumber}?text=${encodeURIComponent(waMessage)}`;
    el.waFallbackLink.href = waUrl;
    el.checkoutSuccessSummary.innerHTML = `<div><strong>Order ID:</strong> ${orderId}</div>${buildOrderSummaryHtml()}`;
    el.checkoutFormView.hidden = true;
    el.checkoutSuccessView.hidden = false;

    if (el.custPayment.value === 'card' && STORE_CONFIG.secureCardPaymentUrl) {
      el.cardPayFallbackLink.href = STORE_CONFIG.secureCardPaymentUrl;
      el.cardPayFallbackLink.hidden = false;
      window.open(STORE_CONFIG.secureCardPaymentUrl, '_blank', 'noopener,noreferrer');
    } else {
      el.cardPayFallbackLink.hidden = true;
      window.open(waUrl, '_blank', 'noopener,noreferrer');
    }

    state.bag = [];
    state.promoApplied = false;
    saveState();
    renderBag();
  });

  const closeCheckout = () => {
    el.checkoutModal.hidden = true;
    el.checkoutModalBackdrop.hidden = true;
  };
  el.checkoutCloseBtn.addEventListener('click', closeCheckout);
  el.checkoutModalBackdrop.addEventListener('click', closeCheckout);
  el.checkoutDoneBtn.addEventListener('click', closeCheckout);

  el.modalCloseBtn.addEventListener('click', closeProductModal);
  el.productModalBackdrop.addEventListener('click', closeProductModal);

  el.modalSwatches.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-modal-color-idx]');
    if (!btn || !state.activeModalProduct) return;
    state.modalColorIdx = Number(btn.dataset.modalColorIdx);
    const chosen = state.activeModalProduct.colors[state.modalColorIdx];
    el.modalColorName.textContent = localizeField(chosen.name);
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
    addToBag(state.activeModalProduct.id, state.modalSize, state.modalColorIdx);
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
    el.newsletterMsg.textContent = t('newsletterThanks', { email: el.newsletterEmail.value });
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
applyLanguage(state.lang);
