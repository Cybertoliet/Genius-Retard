/**
     * Central Storefront State
     * Strictly scoped to the sole flagship product: THOUSAND THINGS OVERSIZED TEE.
     * Cart details stay local; all pricing and fulfillment identifiers are confirmed server-side.
     */
    const state = {
      productName: 'THOUSAND THINGS OVERSIZED TEE',
      brandName: 'GENIUS RETARD',
      unitPrice: 48,
      shippingCents: 695,
      freeShippingThresholdCents: 12000,
      availableSizes: ['S', 'M', 'L', 'XL', '2XL'],
      checkoutReady: false,
      checkoutMode: 'test',
      fulfillmentEnabled: false,
      consentVerificationReady: false,
      selectedColor: 'Black (Primary)',
      selectedSize: 'L',
      quantity: 1,
      cart: [],
      measurementUnit: 'in',
      fitStyle: 'standard',
      inspectArtwork: 'back',
      loupeEnabled: true,
      checkoutInProgress: false
    };
    const CART_STORAGE_KEY = 'genius-retard-cart-v1';

    // Oversized Tee measurement table (Inches base, converted to CM dynamically)
    const SIZE_CHART_IN = [
      { size: 'S',   chest: 22.0, length: 28.0, shoulder: 20.5 },
      { size: 'M',   chest: 23.5, length: 29.5, shoulder: 21.8 },
      { size: 'L',   chest: 25.0, length: 31.0, shoulder: 23.0 },
      { size: 'XL',  chest: 26.8, length: 32.2, shoulder: 24.4 },
      { size: '2XL', chest: 28.5, length: 33.5, shoulder: 25.8 }
    ];

    // Mind Stream signal copy for "THE STORY" section
    const MIND_STREAMS = {
      chest: {
        code: 'SIGNAL 01 // CHEST PLACEMENT',
        title: '"YOU THINK ABOUT A THOUSAND THINGS EVERYDAY / MAKE SURE THIS IS ONE OF \'EM"',
        desc: 'Centered across the front chest in distressed antique-gold serif lettering anchored by an ornamental filigree divider. Direct, confrontational, and impossible to skim past.'
      },
      back: {
        code: 'SIGNAL 02 // FULL BACK PLACEMENT',
        title: 'BAROQUE FRAME & A QUESTION ABOUT POWER',
        desc: 'An ornate portrait-style composition asks who gets to write the rules and who lives with the consequences. Its firearm and portrait-like imagery are not an endorsement of violence or a claim about any real person; rights and platform review are required before launch.'
      },
      fit: {
        code: 'SIGNAL 03 // GARMENT SILHOUETTE',
        title: 'OVERSIZED STREETWEAR CUT ON BLACK',
        desc: 'Designed with an oversized cut and DTG print placement across the front and full back so the artwork reads clearly whether worn solo or layered.'
      }
    };

    // Inspection artwork metadata
    const INSPECT_ASSETS = {
      back: {
        src: 'assets/shirt_back_print_ready.png',
        alt: 'Print-ready 4500 by 5400 pixel full-back artwork of a gold-brocade figure before classical frescoes',
        caption: 'BACK PRINT FILE // 4500 × 5400 PX PNG'
      },
      front: {
        src: 'assets/shirt_front_print_ready.png',
        alt: 'Print-ready 4500 by 5400 pixel front typography and filigree artwork',
        caption: 'FRONT PRINT FILE // 4500 × 5400 PX PNG'
      },
      mockup: {
        src: 'assets/black-oversized-tee-mockup.png',
        alt: 'Black oversized tee mockup worn front and back, showing both print placements',
        caption: 'APPAREL MOCKUP // FRONT + BACK'
      }
    };

    /* -----------------------------------------------------------------------
       Fallback SVG / Canvas Helpers (Prevent broken icons if local image fails)
       ----------------------------------------------------------------------- */
    function makeSvgDataUrl(title, subtitle, accent = '#d4af37') {
      const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="800" viewBox="0 0 800 800">
        <rect width="800" height="800" fill="#09090c"/>
        <rect x="36" y="36" width="728" height="728" rx="20" fill="none" stroke="${accent}" stroke-opacity="0.35" stroke-width="2"/>
        <text x="400" y="365" text-anchor="middle" fill="${accent}" font-family="monospace" font-size="22" letter-spacing="5">${title}</text>
        <text x="400" y="412" text-anchor="middle" fill="#e5e7eb" font-family="sans-serif" font-size="18">${subtitle}</text>
        <text x="400" y="452" text-anchor="middle" fill="#9ca3af" font-family="monospace" font-size="14">GENIUS RETARD // THOUSAND THINGS OVERSIZED TEE</text>
      </svg>`;
      return 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(svg);
    }

    function renderFrontFallback(img) {
      if (img.dataset.fallbackApplied) return;
      img.dataset.fallbackApplied = '1';
      img.src = makeSvgDataUrl('FRONT PRINT ARTWORK', 'YOU THINK ABOUT A THOUSAND THINGS EVERYDAY');
    }

    function renderBackFallback(img) {
      if (img.dataset.fallbackApplied) return;
      img.dataset.fallbackApplied = '1';
      img.src = makeSvgDataUrl('FULL BACK PRINT ARTWORK', 'BAROQUE FIGURE • BROCADE • RIFLE • FRESCO');
    }

    function renderDualFallback(img) {
      if (img.dataset.fallbackApplied) return;
      img.dataset.fallbackApplied = '1';
      img.src = makeSvgDataUrl('BLACK OVERSIZED TEE', 'FIT: OVERSIZED • PRINT: DTG • FRONT & FULL BACK');
    }

    function handleInspectImageError(img) {
      if (state.inspectArtwork === 'front') renderFrontFallback(img);
      else if (state.inspectArtwork === 'mockup') renderDualFallback(img);
      else renderBackFallback(img);
      syncLoupeBackground();
    }

    /* -----------------------------------------------------------------------
       Server-owned product configuration and price display
       ----------------------------------------------------------------------- */
    function formatUnitPrice() {
      return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(state.unitPrice);
    }

    function formatShortPrice() {
      return formatUnitPrice();
    }

    function formatMoney(cents) {
      return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(cents / 100);
    }

    function syncSizeAvailability() {
      document.querySelectorAll('.size-btn').forEach((btn) => {
        const available = state.availableSizes.includes(btn.dataset.size);
        btn.disabled = !available;
        btn.setAttribute('aria-disabled', String(!available));
        btn.title = available ? `Select size ${btn.dataset.size}` : 'This size is not configured for checkout yet.';
        btn.classList.toggle('opacity-40', !available);
        btn.classList.toggle('cursor-not-allowed', !available);
      });
    }

    async function loadStoreConfig() {
      const pill = document.getElementById('price-status-pill');
      const modeNote = document.getElementById('checkout-mode-note');
      try {
        const response = await fetch('/api/config', { cache: 'no-store' });
        const config = await response.json();
        if (!response.ok) throw new Error(config.error || 'Store configuration is unavailable.');
        state.unitPrice = config.priceCents / 100;
        state.shippingCents = config.shippingCents;
        state.freeShippingThresholdCents = config.freeShippingThresholdCents;
        state.availableSizes = config.availableSizes;
        state.checkoutMode = config.checkoutMode;
        state.fulfillmentEnabled = config.fulfillmentEnabled;
        state.consentVerificationReady = config.consentVerificationReady;
        const consentNote = document.getElementById('checkout-consent-note');
        if (consentNote) {
          consentNote.textContent = state.consentVerificationReady
            ? 'A one-time link will be emailed. You are subscribed only after confirming that link.'
            : 'Email verification is not configured; checkout still works, but this request will not subscribe you.';
        }
        state.checkoutReady = config.checkoutReady && state.availableSizes.length > 0;
        if (modeNote) {
          modeNote.textContent = state.checkoutMode === 'test'
            ? 'Stripe test checkout records test orders for CRM verification only; it never creates Printful orders.'
            : state.fulfillmentEnabled
              ? 'Live orders are sent to Printful only after a signed webhook confirms a paid live Stripe session.'
              : 'Live checkout is disabled until Stripe, Printful, database, and product settings are complete.';
        }
        if (pill) {
          pill.textContent = !state.checkoutReady
            ? 'CHECKOUT SETUP REQUIRED'
            : state.checkoutMode === 'test' ? 'STRIPE TEST MODE' : 'LIVE CHECKOUT READY';
          pill.className = state.checkoutReady
            ? 'rounded bg-emerald-500/15 px-2 py-0.5 font-mono text-[10px] text-emerald-300'
            : 'rounded bg-amber-500/15 px-2 py-0.5 font-mono text-[10px] text-amber-300';
        }
      } catch (error) {
        state.checkoutReady = false;
        state.consentVerificationReady = false;
        const consentNote = document.getElementById('checkout-consent-note');
        if (consentNote) consentNote.textContent = 'Email verification status is unavailable; this request will not subscribe you unless you confirm a verification email.';
        if (modeNote) modeNote.textContent = 'Checkout is disabled until the server has valid mode-matched Stripe settings and product variants.';
        if (pill) {
          pill.textContent = 'STORE STATUS UNAVAILABLE';
          pill.className = 'rounded bg-red-500/15 px-2 py-0.5 font-mono text-[10px] text-red-300';
        }
      }
      syncSizeAvailability();
      if (state.availableSizes.length && !state.availableSizes.includes(state.selectedSize)) {
        selectSize(state.availableSizes[0]);
      }
      renderSizeGuideTable();
      syncPriceDisplays();
    }

    function syncPriceDisplays() {
      const heroPrice = document.getElementById('hero-price-display');
      const purchaseUnitPrice = document.getElementById('purchase-unit-price');
      const mobilePrice = document.getElementById('mobile-bar-price');
      const pill = document.getElementById('price-status-pill');

      if (heroPrice) heroPrice.textContent = formatUnitPrice();
      if (purchaseUnitPrice) purchaseUnitPrice.textContent = formatShortPrice();
      if (mobilePrice) mobilePrice.textContent = formatShortPrice();

      if (pill) {
        pill.textContent = !state.checkoutReady
          ? 'CHECKOUT SETUP REQUIRED'
          : state.checkoutMode === 'test' ? 'STRIPE TEST MODE' : 'LIVE CHECKOUT READY';
        pill.className = state.checkoutReady
          ? 'rounded bg-emerald-500/15 px-2 py-0.5 font-mono text-[10px] text-emerald-300'
          : 'rounded bg-amber-500/15 px-2 py-0.5 font-mono text-[10px] text-amber-300';
      }
      renderCartDrawer();
    }

    /* -----------------------------------------------------------------------
       Hero View Switcher & Mind Stream Tabs
       ----------------------------------------------------------------------- */
    function setHeroViewMode(mode) {
      const views = {
        dual: document.getElementById('hero-view-dual'),
        front: document.getElementById('hero-view-front'),
        back: document.getElementById('hero-view-back')
      };
      const labels = {
        dual: 'DUAL FRONT & BACK',
        front: 'FRONT CHEST ARTWORK',
        back: 'FULL BACK ARTWORK'
      };

      Object.keys(views).forEach((key) => {
        if (views[key]) views[key].classList.toggle('hidden', key !== mode);
      });

      document.querySelectorAll('.hero-mode-btn').forEach((btn) => {
        const active = btn.dataset.heroMode === mode;
        btn.className = active
          ? 'hero-mode-btn rounded-md bg-gold px-2.5 py-1 font-semibold text-obsidian transition'
          : 'hero-mode-btn rounded-md px-2.5 py-1 text-stone-300 transition hover:text-white';
      });

      const labelEl = document.getElementById('hero-active-view-label');
      if (labelEl) labelEl.textContent = labels[mode] || 'DUAL FRONT & BACK';
    }

    function setMindStream(streamKey) {
      const data = MIND_STREAMS[streamKey];
      if (!data) return;

      document.querySelectorAll('.mind-stream-btn').forEach((btn) => {
        const isSelected = btn.dataset.stream === streamKey;
        btn.className = isSelected
          ? 'mind-stream-btn rounded-xl border border-gold bg-gold/15 p-3 text-left transition'
          : 'mind-stream-btn rounded-xl border border-white/10 bg-surface p-3 text-left transition hover:border-gold/40';
      });

      document.getElementById('stream-code').textContent = data.code;
      document.getElementById('stream-title').textContent = data.title;
      document.getElementById('stream-desc').textContent = data.desc;
    }

    /* -----------------------------------------------------------------------
       Close-Up Magnifier Loupe
       ----------------------------------------------------------------------- */
    function setInspectArtwork(key) {
      const asset = INSPECT_ASSETS[key];
      if (!asset) return;
      state.inspectArtwork = key;

      const img = document.getElementById('inspect-image');
      delete img.dataset.fallbackApplied;
      img.src = asset.src;
      img.alt = asset.alt;
      document.getElementById('inspect-caption').textContent = asset.caption;

      ['back', 'front', 'mockup'].forEach((k) => {
        const btn = document.getElementById('inspect-btn-' + k);
        if (!btn) return;
        btn.className = k === key
          ? 'rounded-lg border border-gold bg-gold/15 px-3 py-1.5 font-semibold text-goldLight transition'
          : 'rounded-lg border border-white/15 bg-surface px-3 py-1.5 text-stone-300 transition hover:border-gold/50 hover:text-white';
      });

      syncLoupeBackground();
    }

    function toggleLoupe() {
      state.loupeEnabled = !state.loupeEnabled;
      const lens = document.getElementById('loupe-lens');
      const statusText = document.getElementById('loupe-status-text');
      const btn = document.getElementById('loupe-toggle-btn');

      statusText.textContent = state.loupeEnabled ? 'ON' : 'OFF';
      btn.setAttribute('aria-pressed', String(state.loupeEnabled));
      if (!state.loupeEnabled) {
        lens.style.display = 'none';
      } else {
        syncLoupeBackground();
      }
    }

    function syncLoupeBackground() {
      const img = document.getElementById('inspect-image');
      const lens = document.getElementById('loupe-lens');
      if (!img || !lens) return;
      lens.style.backgroundImage = `url("${img.currentSrc || img.src}")`;
    }

    function handleLoupeEnter() {
      if (!state.loupeEnabled) return;
      syncLoupeBackground();
      document.getElementById('loupe-lens').style.display = 'block';
    }

    function handleLoupeLeave() {
      document.getElementById('loupe-lens').style.display = 'none';
    }

    function updateLoupePosition(clientX, clientY) {
      if (!state.loupeEnabled) return;
      const container = document.getElementById('loupe-container');
      const lens = document.getElementById('loupe-lens');
      const rect = container.getBoundingClientRect();

      const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
      const y = Math.max(0, Math.min(clientY - rect.top, rect.height));

      const zoom = 2.2;
      const bgW = rect.width * zoom;
      const bgH = rect.height * zoom;
      const bgX = -(x * zoom - lens.offsetWidth / 2);
      const bgY = -(y * zoom - lens.offsetHeight / 2);

      lens.style.display = 'block';
      lens.style.left = x + 'px';
      lens.style.top = y + 'px';
      lens.style.backgroundSize = `${bgW}px ${bgH}px`;
      lens.style.backgroundPosition = `${bgX}px ${bgY}px`;
    }

    function handleLoupeMove(e) {
      updateLoupePosition(e.clientX, e.clientY);
    }

    function handleLoupeTouch(e) {
      if (!state.loupeEnabled || !e.touches || !e.touches.length) return;
      updateLoupePosition(e.touches[0].clientX, e.touches[0].clientY);
    }

    /* -----------------------------------------------------------------------
       Purchase Selection, Persistent Cart & Stripe Checkout
       ----------------------------------------------------------------------- */
    function scrollToPurchase() {
      const el = document.getElementById('purchase');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }

    function selectColor(btn) {
      state.selectedColor = btn.dataset.color;
      document.getElementById('selected-color-label').textContent = state.selectedColor;

      document.querySelectorAll('.color-btn').forEach((b) => {
        const active = b === btn;
        b.className = active
          ? 'color-btn flex items-center gap-3 rounded-xl border-2 border-gold bg-surface px-4 py-3 text-left transition'
          : 'color-btn flex items-center gap-3 rounded-xl border border-white/15 bg-surface/60 px-4 py-3 text-left transition hover:border-gold/50';
      });
      syncSelectionLabels();
    }

    function selectSize(size) {
      if (!state.availableSizes.includes(size)) return;
      state.selectedSize = size;
      document.querySelectorAll('.size-btn').forEach((btn) => {
        const active = btn.dataset.size === size;
        btn.className = active
          ? 'size-btn rounded-xl border-2 border-gold bg-gold/15 py-3 font-mono text-xs font-bold text-goldLight transition'
          : 'size-btn rounded-xl border border-white/15 bg-surface py-3 font-mono text-xs font-semibold text-stone-200 transition hover:border-gold/60';
      });
      syncSelectionLabels();
    }

    function adjustQuantity(delta) {
      state.quantity = Math.max(1, Math.min(10, state.quantity + delta));
      document.getElementById('quantity-value').textContent = String(state.quantity);
    }

    function syncSelectionLabels() {
      const shortColor = state.selectedColor.startsWith('Black') ? 'BLACK' : 'EXTRA VARIANT';
      document.getElementById('active-variant-summary').textContent = `${shortColor} • SIZE ${state.selectedSize}`;
      const mobileVar = document.getElementById('mobile-bar-variant');
      if (mobileVar) mobileVar.textContent = `${shortColor} / ${state.selectedSize}`;
    }

    function showPurchaseFeedback(msg) {
      const box = document.getElementById('purchase-feedback');
      box.textContent = msg;
      box.classList.remove('hidden');
    }

    function persistCart() {
      try {
        localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(state.cart.map(({ size, qty }) => ({ size, qty }))));
      } catch {
        showPurchaseFeedback('Your bag is available for this visit, but this browser cannot save it for later.');
      }
    }

    function restoreCart() {
      try {
        const saved = JSON.parse(localStorage.getItem(CART_STORAGE_KEY) || '[]');
        if (!Array.isArray(saved)) throw new Error('Invalid saved bag.');
        const quantities = new Map();
        saved.forEach((item) => {
          if (!item || !['S', 'M', 'L', 'XL', '2XL'].includes(item.size) || !Number.isInteger(item.qty) || item.qty < 1) return;
          quantities.set(item.size, Math.min(10, (quantities.get(item.size) || 0) + item.qty));
        });
        state.cart = Array.from(quantities, ([size, qty]) => ({
          id: size,
          name: state.productName,
          color: 'Black',
          size,
          qty
        }));
      } catch {
        try { localStorage.removeItem(CART_STORAGE_KEY); } catch { /* Storage may be disabled by the browser. */ }
        state.cart = [];
      }
    }

    function addCurrentSelectionToCart(openCheckoutImmediately) {
      const existingIndex = state.cart.findIndex((item) => item.size === state.selectedSize);
      if (existingIndex > -1) {
        if (state.cart[existingIndex].qty + state.quantity > 10) {
          showPurchaseFeedback('Maximum quantity is 10 per size.');
          return;
        }
        state.cart[existingIndex].qty += state.quantity;
      } else {
        if (state.cart.length >= 5) {
          showPurchaseFeedback('Your bag already contains every available size.');
          return;
        }
        state.cart.push({
          id: state.selectedSize,
          name: state.productName,
          color: 'Black',
          size: state.selectedSize,
          qty: state.quantity
        });
      }

      persistCart();
      renderCartDrawer();
      showPurchaseFeedback(`Added ${state.quantity} × ${state.productName} (Black, Size ${state.selectedSize}) to bag.`);

      if (openCheckoutImmediately) openStripeCheckoutModal();
      else toggleCartDrawer(true);
    }

    function updateCartItemQty(index, delta) {
      if (!state.cart[index]) return;
      const nextQty = state.cart[index].qty + delta;
      if (nextQty <= 0) state.cart.splice(index, 1);
      else state.cart[index].qty = Math.min(10, nextQty);
      persistCart();
      renderCartDrawer();
    }

    function cartSubtotalCents() {
      return state.cart.reduce((sum, item) => sum + Math.round(state.unitPrice * 100) * item.qty, 0);
    }

    function cartShippingCents() {
      const subtotal = cartSubtotalCents();
      return subtotal > 0 && subtotal < state.freeShippingThresholdCents ? state.shippingCents : 0;
    }

    function renderCartDrawer() {
      const container = document.getElementById('cart-items-container');
      const badge = document.getElementById('cart-count-badge');
      const subtotalEl = document.getElementById('cart-subtotal');
      const shippingEl = document.getElementById('cart-shipping');
      const totalEl = document.getElementById('cart-total');
      const checkoutButton = document.getElementById('cart-checkout-button');
      const totalCount = state.cart.reduce((sum, item) => sum + item.qty, 0);
      badge.textContent = String(totalCount);
      checkoutButton.disabled = totalCount === 0;

      if (state.cart.length === 0) {
        container.innerHTML = `
          <div class="rounded-xl border border-dashed border-white/15 bg-obsidian p-6 text-center">
            <div class="font-mono text-xs text-stone-400">YOUR BAG IS EMPTY</div>
            <p class="mt-1.5 text-xs text-stone-500">Choose a size to begin your acquisition.</p>
          </div>
        `;
        subtotalEl.textContent = formatMoney(0);
        shippingEl.textContent = formatMoney(0);
        totalEl.textContent = formatMoney(0);
        return;
      }

      container.innerHTML = state.cart.map((item, idx) => `
        <div class="rounded-xl border border-white/10 bg-obsidian p-3.5">
          <div class="flex items-start justify-between gap-2">
            <div>
              <div class="font-display text-xs font-bold text-white">${state.productName}</div>
              <div class="mt-0.5 font-mono text-[11px] text-gold">BLACK • SIZE ${item.size}</div>
            </div>
            <div class="font-mono text-xs font-bold text-goldLight">${formatMoney(Math.round(state.unitPrice * 100) * item.qty)}</div>
          </div>
          <div class="mt-3 flex items-center justify-between">
            <span class="font-mono text-[10px] text-stone-400">QUANTITY</span>
            <div class="inline-flex items-center rounded-lg border border-white/15 bg-surface">
              <button type="button" aria-label="Remove one ${item.size} tee" data-action="cart-item-quantity" data-index="${idx}" data-delta="-1" class="px-2.5 py-1 font-mono text-xs text-white hover:text-gold">−</button>
              <span class="px-2 font-mono text-xs font-bold text-goldLight">${item.qty}</span>
              <button type="button" aria-label="Add one ${item.size} tee" ${item.qty >= 10 ? 'disabled' : ''} data-action="cart-item-quantity" data-index="${idx}" data-delta="1" class="px-2.5 py-1 font-mono text-xs text-white hover:text-gold disabled:cursor-not-allowed disabled:opacity-40">+</button>
            </div>
          </div>
        </div>
      `).join('');
      subtotalEl.textContent = formatMoney(cartSubtotalCents());
      const shipping = cartShippingCents();
      shippingEl.textContent = shipping ? formatMoney(shipping) : 'FREE';
      totalEl.textContent = formatMoney(cartSubtotalCents() + shipping);
    }

    function toggleCartDrawer(open) {
      const drawer = document.getElementById('cart-drawer');
      const backdrop = document.getElementById('cart-drawer-backdrop');
      if (open) {
        backdrop.classList.remove('hidden');
        drawer.classList.remove('translate-x-full');
      } else {
        drawer.classList.add('translate-x-full');
        backdrop.classList.add('hidden');
      }
    }

    function openStripeCheckoutModal() {
      // Include the selected tee when Buy Now is used from the product section.
      if (state.cart.length === 0) {
        state.cart.push({
          id: state.selectedSize,
          name: state.productName,
          color: 'Black',
          size: state.selectedSize,
          qty: state.quantity
        });
        persistCart();
        renderCartDrawer();
      }

      toggleCartDrawer(false);
      const totalCount = state.cart.reduce((sum, item) => sum + item.qty, 0);
      document.getElementById('checkout-item-count').textContent = `${totalCount} × ${state.productName}`;
      document.getElementById('checkout-total-display').textContent = formatMoney(cartSubtotalCents() + cartShippingCents());
      document.getElementById('checkout-error').classList.add('hidden');
      document.getElementById('stripe-checkout-form').classList.remove('hidden');
      document.getElementById('stripe-checkout-form').reset();
      const submit = document.querySelector('#stripe-checkout-form button[type="submit"]');
      submit.disabled = false;
      submit.textContent = state.checkoutMode === 'test'
        ? 'CONTINUE TO STRIPE TEST CHECKOUT'
        : 'CONTINUE TO SECURE STRIPE CHECKOUT';
      const modal = document.getElementById('stripe-modal-backdrop');
      modal.classList.remove('hidden');
      modal.classList.add('flex');
    }

    function closeStripeCheckoutModal() {
      const modal = document.getElementById('stripe-modal-backdrop');
      modal.classList.add('hidden');
      modal.classList.remove('flex');
    }

    async function handleStripeCheckout(e) {
      e.preventDefault();
      if (state.checkoutInProgress) return;
      const errorBox = document.getElementById('checkout-error');
      const submit = document.querySelector('#stripe-checkout-form button[type="submit"]');
      if (!state.checkoutReady) {
        errorBox.textContent = 'Secure checkout is unavailable until the Stripe mode, webhook secret, product variant map, and server settings are configured.';
        errorBox.classList.remove('hidden');
        return;
      }

      state.checkoutInProgress = true;
      submit.disabled = true;
      submit.textContent = 'CONNECTING TO STRIPE…';
      errorBox.classList.add('hidden');
      try {
        const response = await fetch('/api/checkout', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            items: state.cart.map((item) => ({ size: item.size, quantity: item.qty })),
            name: document.getElementById('checkout-name').value.trim(),
            email: document.getElementById('checkout-email').value.trim(),
            phone: document.getElementById('checkout-phone').value.trim(),
            marketingConsent: document.getElementById('checkout-marketing-consent').checked
          })
        });
        const result = await response.json();
        if (!response.ok) throw new Error(result.error || 'Checkout could not be started.');
        if (document.getElementById('checkout-marketing-consent').checked) {
          const notice = result.consentVerification === 'sent'
            ? 'A confirmation email was sent. You are not subscribed until you confirm it.'
            : 'Your order can proceed, but no announcement subscription was created because email verification could not be completed.';
          try { sessionStorage.setItem('checkout-consent-notice', notice); } catch { /* Storage may be disabled by the browser. */ }
        }
        const checkoutUrl = new URL(result.url);
        if (checkoutUrl.protocol !== 'https:' || checkoutUrl.hostname !== 'checkout.stripe.com') {
          throw new Error('Stripe returned an unexpected checkout destination.');
        }
        window.location.assign(checkoutUrl.href);
      } catch (error) {
        errorBox.textContent = error.message || 'Secure checkout could not be started. Please try again.';
        errorBox.classList.remove('hidden');
        state.checkoutInProgress = false;
        submit.disabled = false;
        submit.textContent = state.checkoutMode === 'test'
          ? 'CONTINUE TO STRIPE TEST CHECKOUT'
          : 'CONTINUE TO SECURE STRIPE CHECKOUT';
      }
    }

    /* -----------------------------------------------------------------------
       Size Guide & Fit Preference Helper
       ----------------------------------------------------------------------- */
    function setMeasurementUnit(unit) {
      state.measurementUnit = unit;
      const btnIn = document.getElementById('unit-btn-in');
      const btnCm = document.getElementById('unit-btn-cm');

      if (unit === 'in') {
        btnIn.className = 'rounded-lg bg-gold px-4 py-2 font-bold text-obsidian transition';
        btnCm.className = 'rounded-lg px-4 py-2 font-semibold text-stone-300 transition hover:text-white';
      } else {
        btnCm.className = 'rounded-lg bg-gold px-4 py-2 font-bold text-obsidian transition';
        btnIn.className = 'rounded-lg px-4 py-2 font-semibold text-stone-300 transition hover:text-white';
      }

      document.querySelectorAll('.unit-label').forEach((el) => {
        el.textContent = unit.toUpperCase();
      });
      renderSizeGuideTable();
    }

    function formatMeasure(valInInches) {
      if (state.measurementUnit === 'cm') {
        return (valInInches * 2.54).toFixed(1);
      }
      return valInInches.toFixed(1);
    }

    function renderSizeGuideTable() {
      const tbody = document.getElementById('size-guide-tbody');
      tbody.innerHTML = SIZE_CHART_IN.map((row) => `
        <tr class="hover:bg-surface/60">
          <td class="px-4 py-3 font-bold text-white">${row.size}</td>
          <td class="px-4 py-3">${formatMeasure(row.chest)}</td>
          <td class="px-4 py-3">${formatMeasure(row.length)}</td>
          <td class="px-4 py-3">${formatMeasure(row.shoulder)}</td>
          <td class="px-4 py-3">
            <button
              type="button"
              ${state.availableSizes.includes(row.size) ? '' : 'disabled aria-disabled="true"'}
              data-action="pick-guide-size" data-size="${row.size}"
              class="rounded border border-gold/40 px-2.5 py-1 font-mono text-[11px] text-gold transition hover:bg-gold hover:text-obsidian disabled:cursor-not-allowed disabled:opacity-40"
            >
              ${state.availableSizes.includes(row.size) ? `PICK ${row.size}` : 'UNAVAILABLE'}
            </button>
          </td>
        </tr>
      `).join('');
    }

    function setFitStyle(style) {
      state.fitStyle = style;
      const stdBtn = document.getElementById('fit-style-standard');
      const boxyBtn = document.getElementById('fit-style-boxy');

      if (style === 'standard') {
        stdBtn.className = 'rounded-xl border border-gold bg-gold/15 px-3 py-2.5 font-semibold text-goldLight transition';
        boxyBtn.className = 'rounded-xl border border-white/15 bg-obsidian px-3 py-2.5 text-stone-300 transition hover:border-gold/50';
      } else {
        boxyBtn.className = 'rounded-xl border border-gold bg-gold/15 px-3 py-2.5 font-semibold text-goldLight transition';
        stdBtn.className = 'rounded-xl border border-white/15 bg-obsidian px-3 py-2.5 text-stone-300 transition hover:border-gold/50';
      }
      updateFitRecommendation();
    }

    function getRecommendedSizeKey() {
      const height = document.getElementById('fit-height-select').value;
      const map = {
        compact: { standard: 'M', boxy: 'L' },
        mid: { standard: 'L', boxy: 'XL' },
        tall: { standard: 'XL', boxy: '2XL' }
      };
      return (map[height] && map[height][state.fitStyle]) || 'L';
    }

    function updateFitRecommendation() {
      const rec = getRecommendedSizeKey();
      document.getElementById('fit-rec-size').textContent = `SIZE ${rec}`;
      document.getElementById('fit-rec-note').textContent =
        state.fitStyle === 'boxy'
          ? 'Leans into a wider, extra-roomy boxy drop across the chest and shoulders.'
          : 'Delivers a balanced oversized drape with clean room across the torso and sleeves.';
    }

    function applySuggestedSize() {
      const rec = getRecommendedSizeKey();
      selectSize(rec);
      scrollToPurchase();
    }

    /* -----------------------------------------------------------------------
       Drop List Signup Form
       ----------------------------------------------------------------------- */
    async function handleDropSignup(e) {
      e.preventDefault();
      const form = e.currentTarget;
      const conf = document.getElementById('drop-list-confirmation');
      const emailInput = document.getElementById('drop-email');
      const nameInput = document.getElementById('drop-name');
      const consent = document.getElementById('drop-consent');
      const button = e.currentTarget.querySelector('button[type="submit"]');
      if (!consent.checked) return;
      button.disabled = true;
      button.textContent = 'REGISTERING…';
      conf.classList.remove('hidden');
      conf.textContent = 'Sending a confirmation link…';
      try {
        const response = await fetch('/api/newsletter', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email: emailInput.value.trim(), name: nameInput.value.trim(), consent: consent.checked })
        });
        const result = await response.json();
        if (!response.ok) throw new Error(result.error || 'Signup could not be saved.');
        conf.textContent = 'EMAIL SENT // You are not subscribed until you confirm the link in your inbox.';
        form.reset();
      } catch (error) {
        conf.textContent = error.message || 'Signup could not be saved. Please try again.';
      } finally {
        button.disabled = false;
        button.textContent = 'JOIN LIST';
      }
    }

    /* -----------------------------------------------------------------------
       Scroll Telemetry & Escape Key Handler
       ----------------------------------------------------------------------- */
    window.addEventListener('scroll', () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100)) : 0;
      const bar = document.getElementById('scroll-progress');
      if (bar) bar.style.width = progress + '%';
    });

    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        toggleCartDrawer(false);
        closeStripeCheckoutModal();
      }
    });

    // Initial Render
    document.addEventListener('DOMContentLoaded', () => {
      document.addEventListener('click', (event) => {
        const trigger = event.target.closest('[data-action]');
        if (!trigger) return;
        const { action, size, delta, openCheckout, unit, style, view, stream, artwork, index } = trigger.dataset;
        switch (action) {
          case 'scroll-to-purchase':
            scrollToPurchase();
            break;
          case 'open-cart':
            toggleCartDrawer(true);
            break;
          case 'close-cart':
            toggleCartDrawer(false);
            break;
          case 'hero-view':
            setHeroViewMode(view);
            break;
          case 'mind-stream':
            setMindStream(stream);
            break;
          case 'inspect-artwork':
            setInspectArtwork(artwork);
            break;
          case 'toggle-loupe':
            toggleLoupe();
            break;
          case 'select-color':
            selectColor(trigger);
            break;
          case 'select-size':
            selectSize(size);
            break;
          case 'adjust-quantity':
            adjustQuantity(Number(delta));
            break;
          case 'add-selection':
            addCurrentSelectionToCart(openCheckout === 'true');
            break;
          case 'measurement-unit':
            setMeasurementUnit(unit);
            break;
          case 'fit-style':
            setFitStyle(style);
            break;
          case 'suggested-size':
            applySuggestedSize();
            break;
          case 'open-checkout':
            openStripeCheckoutModal();
            break;
          case 'close-checkout':
            closeStripeCheckoutModal();
            break;
          case 'cart-item-quantity':
            updateCartItemQty(Number(index), Number(delta));
            break;
          case 'pick-guide-size':
            selectSize(size);
            scrollToPurchase();
            break;
          default:
            break;
        }
      });
      document.addEventListener('change', (event) => {
        if (event.target.dataset.changeAction === 'fit-recommendation') updateFitRecommendation();
      });
      document.addEventListener('error', (event) => {
        const image = event.target;
        if (!(image instanceof HTMLImageElement)) return;
        if (image.dataset.imageFallback === 'dual') renderDualFallback(image);
        else if (image.dataset.imageFallback === 'front') renderFrontFallback(image);
        else if (image.dataset.imageFallback === 'back') renderBackFallback(image);
        else if (image.dataset.imageFallback === 'inspect') handleInspectImageError(image);
      }, true);
      const loupeContainer = document.getElementById('loupe-container');
      loupeContainer.addEventListener('mousemove', handleLoupeMove);
      loupeContainer.addEventListener('mouseenter', handleLoupeEnter);
      loupeContainer.addEventListener('mouseleave', handleLoupeLeave);
      loupeContainer.addEventListener('touchmove', handleLoupeTouch, { passive: true });
      loupeContainer.addEventListener('touchstart', handleLoupeTouch, { passive: true });
      loupeContainer.addEventListener('touchend', handleLoupeLeave);
      document.getElementById('drop-list-form').addEventListener('submit', handleDropSignup);
      document.getElementById('stripe-checkout-form').addEventListener('submit', handleStripeCheckout);
      restoreCart();
      syncPriceDisplays();
      syncSelectionLabels();
      renderSizeGuideTable();
      updateFitRecommendation();
      renderCartDrawer();
      syncLoupeBackground();
      loadStoreConfig();
      if (new URLSearchParams(window.location.search).get('checkout') === 'cancelled') {
        showPurchaseFeedback('CHECKOUT CANCELED // Your bag is still here if you want to try again.');
        scrollToPurchase();
      }
    });
