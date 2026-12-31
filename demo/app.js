(() => {
  "use strict";

  const STORAGE_PREFIX = "portfolio_demo_v1_";
  const TAB_IDS = ["shop", "book", "loyalty", "chat", "admin"];

  /* ========================================================================
     SAFE STORAGE (localStorage with graceful in-memory fallback)
     ======================================================================== */
  const memoryFallback = new Map();

  const Storage = {
    get(key) {
      try {
        const raw = window.localStorage.getItem(key);
        return raw ? JSON.parse(raw) : null;
      } catch {
        return memoryFallback.has(key) ? memoryFallback.get(key) : null;
      }
    },
    set(key, value) {
      try {
        window.localStorage.setItem(key, JSON.stringify(value));
      } catch {
        memoryFallback.set(key, value);
      }
    },
    remove(key) {
      try {
        window.localStorage.removeItem(key);
      } catch {
        memoryFallback.delete(key);
      }
    }
  };

  /* ========================================================================
     BESPOKE INLINE SVG BRAND MARKS & CHECK ICON
     ======================================================================== */
  function createSvgElement(viewBox, paths) {
    const NS = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(NS, "svg");
    svg.setAttribute("viewBox", viewBox);
    svg.setAttribute("aria-hidden", "true");
    paths.forEach((def) => {
      const el = document.createElementNS(NS, def.tag || "path");
      Object.entries(def.attrs).forEach(([k, v]) => el.setAttribute(k, v));
      svg.appendChild(el);
    });
    return svg;
  }

  function createBrandMarkSvg(iconKey) {
    switch (iconKey) {
      case "boba":
        return createSvgElement("0 0 24 24", [
          { tag: "path", attrs: { d: "M7 8h10l-1.2 11a2 2 0 0 1-2 1.8h-3.6a2 2 0 0 1-2-1.8L7 8Z", fill: "none", stroke: "currentColor", "stroke-width": "1.8", "stroke-linejoin": "round" } },
          { tag: "path", attrs: { d: "M5.5 8h13M13.5 3l-1.5 5", fill: "none", stroke: "currentColor", "stroke-width": "1.8", "stroke-linecap": "round" } },
          { tag: "circle", attrs: { cx: "10", cy: "17", r: "1.1", fill: "currentColor" } },
          { tag: "circle", attrs: { cx: "14", cy: "17", r: "1.1", fill: "currentColor" } },
          { tag: "circle", attrs: { cx: "12", cy: "14.5", r: "1.1", fill: "currentColor" } }
        ]);
      case "roller":
        return createSvgElement("0 0 24 24", [
          { tag: "rect", attrs: { x: "4", y: "4", width: "14", height: "5.5", rx: "1.8", fill: "none", stroke: "currentColor", "stroke-width": "1.8" } },
          { tag: "path", attrs: { d: "M18 6.8h1.5a1.5 1.5 0 0 1 1.5 1.5v2.2a1.5 1.5 0 0 1-1.5 1.5H12v2.5", fill: "none", stroke: "currentColor", "stroke-width": "1.8", "stroke-linecap": "round", "stroke-linejoin": "round" } },
          { tag: "rect", attrs: { x: "10.2", y: "14.5", width: "3.6", height: "6", rx: "1.4", fill: "none", stroke: "currentColor", "stroke-width": "1.8" } }
        ]);
      case "cocktail":
        return createSvgElement("0 0 24 24", [
          { tag: "path", attrs: { d: "M5 5h14l-7 8.2L5 5Z", fill: "none", stroke: "currentColor", "stroke-width": "1.8", "stroke-linejoin": "round" } },
          { tag: "path", attrs: { d: "M12 13.2V20M8.5 20h7M14.5 8.5l2.5-3", fill: "none", stroke: "currentColor", "stroke-width": "1.8", "stroke-linecap": "round" } }
        ]);
      case "sparkle":
      default:
        return createSvgElement("0 0 24 24", [
          { tag: "path", attrs: { d: "M12 3.5 14 9.5 20 11.5 14 13.5 12 19.5 10 13.5 4 11.5 10 9.5 12 3.5Z", fill: "none", stroke: "currentColor", "stroke-width": "1.8", "stroke-linejoin": "round" } },
          { tag: "path", attrs: { d: "M18.5 4v3M17 5.5h3", fill: "none", stroke: "currentColor", "stroke-width": "1.8", "stroke-linecap": "round" } }
        ]);
    }
  }

  function createCheckSvg() {
    return createSvgElement("0 0 24 24", [
      { tag: "path", attrs: { d: "m5.5 12.5 4.2 4.2L18.5 8", fill: "none", stroke: "currentColor", "stroke-width": "2.4", "stroke-linecap": "round", "stroke-linejoin": "round" } }
    ]);
  }

  /* ========================================================================
     FORMATTING & HELPERS
     ======================================================================== */
  const currencyFmt = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD"
  });

  function formatMoney(amount) {
    return currencyFmt.format(Number(amount) || 0);
  }

  function formatTimeNow() {
    return new Date().toLocaleTimeString([], {
      hour: "numeric",
      minute: "2-digit"
    });
  }

  function uid(prefix) {
    return `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
  }

  function getBrandById(id) {
    if (!id) return null;
    const normalized = String(id).trim().toLowerCase();
    return BRANDS.find((b) => b.id.toLowerCase() === normalized) || null;
  }

  function getInitialBrand() {
    const params = new URLSearchParams(window.location.search);
    const requested = params.get("brand");
    return (
      getBrandById(requested) ||
      getBrandById(PORTFOLIO_CONFIG.defaultBrandId) ||
      BRANDS[0]
    );
  }

  function buildBrandShareUrl(brandId) {
    try {
      const url = new URL(window.location.href);
      url.searchParams.set("brand", brandId);
      return url.toString();
    } catch {
      return `?brand=${encodeURIComponent(brandId)}`;
    }
  }

  async function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand("copy");
    ta.remove();
    return ok;
  }

  /* ========================================================================
     PER-BRAND STATE MANAGEMENT
     ======================================================================== */
  function createFreshState(brand) {
    const now = formatTimeNow();
    return {
      cart: {},
      orders: [],
      bookings: [],
      stamps: 0,
      redeemedCount: 0,
      unreadChat: 0,
      verificationStatus: "verified",
      orderSeq: 101,
      bookingSeq: 201,
      stats: {
        orders: 0,
        sales: 0,
        customers: 0
      },
      chat: [
        {
          id: uid("msg"),
          sender: "bot",
          label: brand.chat.botName,
          text: brand.chat.welcomeMessage,
          timestamp: now
        }
      ],
      feed: [
        {
          id: uid("evt"),
          type: "system",
          badge: "System",
          title: "Private tracking group ready",
          detail: brand.admin.seedMessage,
          timestamp: now
        }
      ]
    };
  }

  function loadBrandState(brand) {
    const saved = Storage.get(STORAGE_PREFIX + brand.id);
    if (!saved || typeof saved !== "object" || !saved.stats || !Array.isArray(saved.chat)) {
      const fresh = createFreshState(brand);
      Storage.set(STORAGE_PREFIX + brand.id, fresh);
      return fresh;
    }
    // Ensure required fields exist even if older data was stored
    saved.cart = saved.cart && typeof saved.cart === "object" ? saved.cart : {};
    saved.orders = Array.isArray(saved.orders) ? saved.orders : [];
    saved.bookings = Array.isArray(saved.bookings) ? saved.bookings : [];
    saved.feed = Array.isArray(saved.feed) ? saved.feed : [];
    saved.stamps = Math.max(0, Math.min(brand.loyalty.stampTarget, Number(saved.stamps) || 0));
    saved.redeemedCount = Number(saved.redeemedCount) || 0;
    saved.unreadChat = Math.max(0, Number(saved.unreadChat) || 0);
    saved.verificationStatus = saved.verificationStatus === "muted" ? "muted" : "verified";
    saved.orderSeq = Number(saved.orderSeq) || 101;
    saved.bookingSeq = Number(saved.bookingSeq) || 201;
    return saved;
  }

  function saveBrandState(brand, state) {
    Storage.set(STORAGE_PREFIX + brand.id, state);
  }

  /* ========================================================================
     DOM REFERENCES
     ======================================================================== */
  const el = {
    metaThemeColor: document.getElementById("meta-theme-color"),
    srAnnouncer: document.getElementById("sr-announcer"),
    toastRegion: document.getElementById("toast-region"),

    brandPickerList: document.getElementById("brand-picker-list"),
    switchBrandPill: document.getElementById("switch-brand-pill"),
    resetDemoBtn: document.getElementById("reset-demo-btn"),

    brandMark: document.getElementById("brand-mark"),
    brandNiche: document.getElementById("brand-niche"),
    brandName: document.getElementById("brand-name"),
    brandTagline: document.getElementById("brand-tagline"),
    brandHours: document.getElementById("brand-hours"),
    brandLocation: document.getElementById("brand-location"),

    tabButtons: Array.from(document.querySelectorAll('[role="tab"]')),
    tabPanels: Array.from(document.querySelectorAll('[role="tabpanel"]')),
    chatUnreadBadge: document.getElementById("chat-unread-badge"),
    loyaltyTabBadge: document.getElementById("loyalty-tab-badge"),

    // Shop
    shopHeading: document.getElementById("shop-heading"),
    shopSubheading: document.getElementById("shop-subheading"),
    shopCatalog: document.getElementById("shop-catalog"),
    cartItemCount: document.getElementById("cart-item-count"),
    cartTotal: document.getElementById("cart-total"),
    placeOrderBtn: document.getElementById("place-order-btn"),
    shopFulfillmentNote: document.getElementById("shop-fulfillment-note"),

    // Book
    bookHeading: document.getElementById("book-heading"),
    bookSubheading: document.getElementById("book-subheading"),
    bookingForm: document.getElementById("booking-form"),
    bookingServiceLabel: document.getElementById("booking-service-label"),
    bookingService: document.getElementById("booking-service"),
    bookingName: document.getElementById("booking-name"),
    bookingSlotLegend: document.getElementById("booking-slot-legend"),
    bookingSlots: document.getElementById("booking-slots"),
    confirmBookingBtn: document.getElementById("confirm-booking-btn"),
    recentBookingsWrap: document.getElementById("recent-bookings-wrap"),
    recentBookingsCount: document.getElementById("recent-bookings-count"),
    recentBookingsList: document.getElementById("recent-bookings-list"),

    // Loyalty
    loyaltyBrandName: document.getElementById("loyalty-brand-name"),
    loyaltyCardTitle: document.getElementById("loyalty-card-title"),
    loyaltyCardSubtitle: document.getElementById("loyalty-card-subtitle"),
    loyaltyProgressBadge: document.getElementById("loyalty-progress-badge"),
    loyaltyStamps: document.getElementById("loyalty-stamps"),
    loyaltyStatusText: document.getElementById("loyalty-status-text"),
    loyaltyRedeemedCount: document.getElementById("loyalty-redeemed-count"),
    rewardUnlockCard: document.getElementById("reward-unlock-card"),
    rewardTitle: document.getElementById("reward-title"),
    rewardDescription: document.getElementById("reward-description"),
    rewardCode: document.getElementById("reward-code"),
    copyRewardCodeBtn: document.getElementById("copy-reward-code-btn"),
    redeemRewardBtn: document.getElementById("redeem-reward-btn"),
    simulateStampBtn: document.getElementById("simulate-stamp-btn"),
    loyaltyActionCopy: document.getElementById("loyalty-action-copy"),

    // Chat
    chatBotAvatar: document.getElementById("chat-bot-avatar"),
    chatBotName: document.getElementById("chat-bot-name"),
    chatBotRole: document.getElementById("chat-bot-role"),
    chatVerifyPill: document.getElementById("chat-verify-pill"),
    chatFeed: document.getElementById("chat-feed"),
    quickReplyBtns: Array.from(document.querySelectorAll("[data-quick-reply]")),

    // Admin
    adminGroupName: document.getElementById("admin-group-name"),
    adminGroupSubtitle: document.getElementById("admin-group-subtitle"),
    kpiOrders: document.getElementById("kpi-orders"),
    kpiSales: document.getElementById("kpi-sales"),
    kpiCustomers: document.getElementById("kpi-customers"),
    adminFeedCount: document.getElementById("admin-feed-count"),
    adminFeed: document.getElementById("admin-feed"),

    // Footer
    portfolioCtaPrompt: document.getElementById("portfolio-cta-prompt"),
    portfolioCtaLink: document.getElementById("portfolio-cta-link"),

    // Switch Brand Dialog
    brandSheetDialog: document.getElementById("brand-sheet-dialog"),
    closeBrandSheetBtn: document.getElementById("close-brand-sheet-btn"),
    sheetBrandList: document.getElementById("sheet-brand-list")
  };

  /* ========================================================================
     APP RUNTIME STATE
     ======================================================================== */
  let activeBrand = getInitialBrand();
  let activeState = loadBrandState(activeBrand);
  let activeTab = "shop";
  let lastStampedIndex = -1;

  /* ========================================================================
     ACCESSIBLE ANNOUNCER & MANUAL POPOVER TOASTS
     ======================================================================== */
  const supportsPopover = Object.hasOwn(HTMLElement.prototype, "popover");
  const activeToasts = [];
  let srTimer = null;

  function announce(message) {
    if (typeof document.ariaNotify === "function") {
      try {
        document.ariaNotify(message);
        return;
      } catch {
        // Fall through to polite live region
      }
    }
    clearTimeout(srTimer);
    el.srAnnouncer.textContent = "";
    srTimer = setTimeout(() => {
      el.srAnnouncer.textContent = message;
    }, 60);
  }

  function updateToastOffsets() {
    let offset = 0;
    for (let i = activeToasts.length - 1; i >= 0; i--) {
      const toast = activeToasts[i];
      toast.node.style.setProperty("--toast-offset", `${offset}px`);
      offset += (toast.node.offsetHeight || 52) + 8;
    }
  }

  function dismissToast(toast, userInitiated = false) {
    const idx = activeToasts.indexOf(toast);
    if (idx === -1) return;
    clearTimeout(toast.timer);
    activeToasts.splice(idx, 1);

    const wasFocused = toast.node.contains(document.activeElement);

    if (supportsPopover && toast.node.matches(":popover-open")) {
      try {
        toast.node.hidePopover();
      } catch {
        // Ignore if already closed
      }
    } else {
      toast.node.classList.remove(":popover-open");
    }

    toast.node.remove();
    updateToastOffsets();

    if (userInitiated && wasFocused) {
      const nextToast = activeToasts[activeToasts.length - 1];
      if (nextToast) {
        nextToast.closeBtn.focus();
      } else if (toast.triggerEl && toast.triggerEl.isConnected) {
        toast.triggerEl.focus();
      }
    }
  }

  function showToast(message) {
    // Do not display background toasts while a modal dialog is open
    if (el.brandSheetDialog.open) {
      announce(message);
      return;
    }

    // Keep at most 1 active toast visible so mobile UI remains uncluttered
    while (activeToasts.length >= 1) {
      dismissToast(activeToasts[0], false);
    }

    const toastId = uid("toast");
    const node = document.createElement("div");
    node.id = toastId;
    node.className = "toast-item";
    node.setAttribute("popover", "manual");

    const textSpan = document.createElement("span");
    textSpan.className = "toast-message";
    textSpan.textContent = message;

    const closeBtn = document.createElement("button");
    closeBtn.type = "button";
    closeBtn.className = "toast-close";
    closeBtn.setAttribute("aria-label", "Close notification");
    closeBtn.setAttribute("popovertarget", toastId);
    closeBtn.setAttribute("popovertargetaction", "hide");
    closeBtn.textContent = "×";

    node.append(textSpan, closeBtn);
    el.toastRegion.appendChild(node);

    const toastObj = {
      node,
      closeBtn,
      timer: null,
      triggerEl: document.activeElement instanceof HTMLElement ? document.activeElement : null
    };

    const scheduleDismiss = (ms = 4200) => {
      clearTimeout(toastObj.timer);
      toastObj.timer = setTimeout(() => {
        if (node.contains(document.activeElement) || node.matches(":hover")) {
          return;
        }
        dismissToast(toastObj, false);
      }, ms);
    };

    closeBtn.addEventListener("click", (e) => {
      e.preventDefault();
      dismissToast(toastObj, true);
    });

    node.addEventListener("focusin", () => clearTimeout(toastObj.timer));
    node.addEventListener("focusout", () => scheduleDismiss(2200));
    node.addEventListener("pointerenter", () => clearTimeout(toastObj.timer));
    node.addEventListener("pointerleave", () => scheduleDismiss(2200));

    activeToasts.push(toastObj);

    if (supportsPopover) {
      try {
        node.showPopover();
      } catch {
        node.classList.add(":popover-open");
      }
    } else {
      node.classList.add(":popover-open");
    }

    updateToastOffsets();
    announce(message);
    scheduleDismiss(4200);
  }

  /* ========================================================================
     THEME APPLICATION & URL DEEP-LINKING
     ======================================================================== */
  function applyBrandTheme(brand) {
    const root = document.documentElement;
    const t = brand.theme;

    root.dataset.brand = brand.id;
    root.style.setProperty("--accent", t.accent);
    root.style.setProperty("--accent-hover", t.accentHover);
    root.style.setProperty("--accent-soft", t.accentSoft);
    root.style.setProperty("--accent-text", t.accentText);
    root.style.setProperty("--banner-bg", t.bannerBg);
    root.style.setProperty("--banner-text", t.bannerText);
    root.style.setProperty("--banner-muted", t.bannerMuted);
    root.style.setProperty("--banner-border", t.bannerBorder);
    root.style.setProperty("--bg", t.bg);
    root.style.setProperty("--surface", t.surface);
    root.style.setProperty("--surface-subtle", t.surfaceSubtle);
    root.style.setProperty("--text", t.text);
    root.style.setProperty("--text-muted", t.textMuted);
    root.style.setProperty("--border", t.border);
    root.style.setProperty("--page-bg", t.pageBg);
    root.style.setProperty("--radius-card", t.radiusCard);
    root.style.setProperty("--color-scheme", t.colorScheme);

    if (el.metaThemeColor) {
      el.metaThemeColor.setAttribute("content", t.bg);
    }
    document.title = `${brand.name} — Interactive Brand App Demo`;
  }

  function syncUrlBrandParam(brandId) {
    try {
      const url = new URL(window.location.href);
      if (url.searchParams.get("brand") !== brandId) {
        url.searchParams.set("brand", brandId);
        window.history.replaceState({ brand: brandId }, "", url.toString());
      }
    } catch {
      // Ignore on opaque origins like file://
    }
  }

  /* ========================================================================
     RENDERING FUNCTIONS
     ======================================================================== */
  function renderFooter() {
    el.portfolioCtaPrompt.textContent = PORTFOLIO_CONFIG.ctaPrompt;
    el.portfolioCtaLink.textContent = PORTFOLIO_CONFIG.ctaLinkText;
    el.portfolioCtaLink.href = PORTFOLIO_CONFIG.contactUrl;
  }

  function renderBrandPicker() {
    el.brandPickerList.replaceChildren();
    BRANDS.forEach((brand) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "brand-chip";
      btn.dataset.brandId = brand.id;
      btn.setAttribute("aria-pressed", brand.id === activeBrand.id ? "true" : "false");

      const dot = document.createElement("span");
      dot.className = "brand-swatch";
      dot.style.backgroundColor = brand.theme.swatch;
      dot.setAttribute("aria-hidden", "true");

      const label = document.createElement("span");
      label.textContent = brand.shortName;

      btn.append(dot, label);
      btn.addEventListener("click", () => selectBrand(brand.id, { announceSwitch: true }));
      el.brandPickerList.appendChild(btn);
    });
  }

  function renderBrandSheet() {
    el.sheetBrandList.replaceChildren();
    BRANDS.forEach((brand) => {
      const row = document.createElement("div");
      row.className = "sheet-brand-row" + (brand.id === activeBrand.id ? " is-active" : "");

      const selectBtn = document.createElement("button");
      selectBtn.type = "button";
      selectBtn.className = "sheet-select-btn";

      const swatch = document.createElement("span");
      swatch.className = "sheet-swatch";
      swatch.style.backgroundColor = brand.theme.swatch;
      swatch.setAttribute("aria-hidden", "true");

      const textWrap = document.createElement("span");
      textWrap.className = "sheet-brand-text";

      const nameSpan = document.createElement("span");
      nameSpan.className = "sheet-brand-name";
      nameSpan.textContent = brand.name;

      const metaSpan = document.createElement("span");
      metaSpan.className = "sheet-brand-meta";
      metaSpan.textContent = `${brand.niche} · ?brand=${brand.id}`;

      textWrap.append(nameSpan, metaSpan);
      selectBtn.append(swatch, textWrap);

      selectBtn.addEventListener("click", () => {
        el.brandSheetDialog.close("selected");
        selectBrand(brand.id, { announceSwitch: true });
      });

      const copyBtn = document.createElement("button");
      copyBtn.type = "button";
      copyBtn.className = "sheet-copy-btn";
      copyBtn.textContent = "Copy Link";
      copyBtn.setAttribute("aria-label", `Copy direct link for ${brand.name}`);
      copyBtn.addEventListener("click", async () => {
        const link = buildBrandShareUrl(brand.id);
        try {
          await copyText(link);
          copyBtn.textContent = "Copied!";
          announce(`Direct link copied for ${brand.name}`);
          setTimeout(() => {
            if (copyBtn.isConnected) copyBtn.textContent = "Copy Link";
          }, 1800);
        } catch {
          copyBtn.textContent = `?brand=${brand.id}`;
        }
      });

      row.append(selectBtn, copyBtn);
      el.sheetBrandList.appendChild(row);
    });
  }

  function renderBanner() {
    el.brandMark.replaceChildren(createBrandMarkSvg(activeBrand.iconKey));
    el.brandNiche.textContent = activeBrand.niche;
    el.brandName.textContent = activeBrand.name;
    el.brandTagline.textContent = activeBrand.tagline;
    el.brandHours.textContent = activeBrand.hours;
    el.brandLocation.textContent = activeBrand.location;
  }

  function renderTabBadges() {
    const unread = activeState.unreadChat;
    if (unread > 0) {
      el.chatUnreadBadge.hidden = false;
      el.chatUnreadBadge.textContent = unread > 9 ? "9+" : String(unread);
      el.chatUnreadBadge.setAttribute("aria-label", `${unread} unread messages`);
    } else {
      el.chatUnreadBadge.hidden = true;
      el.chatUnreadBadge.textContent = "0";
      el.chatUnreadBadge.removeAttribute("aria-label");
    }

    if (activeState.stamps >= activeBrand.loyalty.stampTarget) {
      el.loyaltyTabBadge.hidden = false;
      el.loyaltyTabBadge.textContent = "!";
      el.loyaltyTabBadge.setAttribute("aria-label", "Reward unlocked");
    } else {
      el.loyaltyTabBadge.hidden = true;
      el.loyaltyTabBadge.textContent = "";
      el.loyaltyTabBadge.removeAttribute("aria-label");
    }
  }

  /* ---------- TAB 1: SHOP RENDER ---------- */
  function calculateCartSummary() {
    let count = 0;
    let total = 0;
    const lines = [];
    activeBrand.shop.items.forEach((item) => {
      const qty = Number(activeState.cart[item.id]) || 0;
      if (qty > 0) {
        count += qty;
        total += qty * item.price;
        lines.push({ item, qty });
      }
    });
    return { count, total, lines };
  }

  function renderShop() {
    el.shopHeading.textContent = activeBrand.shop.heading;
    el.shopSubheading.textContent = activeBrand.shop.subheading;
    el.shopFulfillmentNote.textContent = activeBrand.shop.fulfillmentNote;
    el.placeOrderBtn.textContent = activeBrand.shop.ctaLabel;

    el.shopCatalog.replaceChildren();
    activeBrand.shop.items.forEach((item) => {
      const qty = Number(activeState.cart[item.id]) || 0;

      const li = document.createElement("li");
      li.className = "catalog-item" + (qty > 0 ? " in-cart" : "");

      const top = document.createElement("div");
      top.className = "catalog-item-top";

      const info = document.createElement("div");

      const metaRow = document.createElement("div");
      metaRow.className = "catalog-meta-row";

      if (item.tag) {
        const tag = document.createElement("span");
        tag.className = "item-tag";
        tag.textContent = item.tag;
        metaRow.appendChild(tag);
      }

      if (item.meta) {
        const spec = document.createElement("span");
        spec.className = "item-spec";
        spec.textContent = item.meta;
        metaRow.appendChild(spec);
      }

      const title = document.createElement("h3");
      title.className = "item-name";
      title.textContent = item.name;

      const desc = document.createElement("p");
      desc.className = "item-desc";
      desc.textContent = item.desc;

      info.append(metaRow, title, desc);
      top.appendChild(info);

      const foot = document.createElement("div");
      foot.className = "catalog-item-foot";

      const price = document.createElement("span");
      price.className = "item-price";
      price.textContent = formatMoney(item.price);

      const stepper = document.createElement("div");
      stepper.className = "qty-stepper";
      stepper.setAttribute("role", "group");
      stepper.setAttribute("aria-label", `Quantity for ${item.name}`);

      const minusBtn = document.createElement("button");
      minusBtn.type = "button";
      minusBtn.className = "qty-btn";
      minusBtn.textContent = "−";
      minusBtn.disabled = qty === 0;
      minusBtn.setAttribute("aria-label", `Decrease quantity of ${item.name}`);
      minusBtn.addEventListener("click", () => updateCartQty(item.id, -1));

      const qtyVal = document.createElement("span");
      qtyVal.className = "qty-value";
      qtyVal.textContent = String(qty);
      qtyVal.setAttribute("aria-live", "polite");

      const plusBtn = document.createElement("button");
      plusBtn.type = "button";
      plusBtn.className = "qty-btn qty-plus";
      plusBtn.textContent = "+";
      plusBtn.setAttribute("aria-label", `Increase quantity of ${item.name}`);
      plusBtn.addEventListener("click", () => updateCartQty(item.id, 1));

      stepper.append(minusBtn, qtyVal, plusBtn);
      foot.append(price, stepper);

      li.append(top, foot);
      el.shopCatalog.appendChild(li);
    });

    const { count, total } = calculateCartSummary();
    el.cartItemCount.textContent =
      count === 0
        ? "Select items above to start"
        : `${count} item${count === 1 ? "" : "s"} in demo cart`;
    el.cartTotal.textContent = formatMoney(total);
    el.placeOrderBtn.disabled = count === 0;
  }

  function updateCartQty(itemId, delta) {
    const current = Number(activeState.cart[itemId]) || 0;
    const next = Math.max(0, Math.min(20, current + delta));
    if (next === 0) {
      delete activeState.cart[itemId];
    } else {
      activeState.cart[itemId] = next;
    }
    saveBrandState(activeBrand, activeState);
    renderShop();
  }

  function placeDemoOrder() {
    const { count, total, lines } = calculateCartSummary();
    if (count === 0) return;

    const orderNum = `#${activeBrand.orderPrefix}-${activeState.orderSeq++}`;
    const now = formatTimeNow();
    const summaryText = lines.map((l) => `${l.qty}× ${l.item.name}`).join(", ");
    const target = activeBrand.loyalty.stampTarget;

    let stampNote;
    if (activeState.stamps < target) {
      activeState.stamps += 1;
      lastStampedIndex = activeState.stamps - 1;
      stampNote =
        activeState.stamps === target
          ? `Loyalty Card FULL (${target}/${target}) — Reward ${activeBrand.loyalty.rewardCode} unlocked!`
          : `Loyalty Card updated: ${activeState.stamps}/${target} ${activeBrand.loyalty.stampUnit}.`;
    } else {
      stampNote = `Loyalty Card is full (${target}/${target}) — redeem ${activeBrand.loyalty.rewardCode} on the Loyalty tab!`;
    }

    activeState.orders.unshift({
      id: orderNum,
      summary: summaryText,
      total,
      timestamp: now
    });

    activeState.stats.orders += 1;
    activeState.stats.sales = Number((activeState.stats.sales + total).toFixed(2));
    activeState.stats.customers += 1;
    activeState.cart = {};

    // Automated receipt in Bot Chat
    const receiptLines = [
      `Automated Receipt · Order ${orderNum}`,
      `Items: ${summaryText}`,
      `Total: ${formatMoney(total)}`,
      `Status: ${activeBrand.shop.fulfillmentNote}`,
      `Rewards: ${stampNote}`
    ].join("\n");

    pushChatMessage({
      sender: "bot",
      label: `${activeBrand.chat.botName} · Receipt`,
      text: receiptLines,
      timestamp: now
    });

    // Real-time update in Admin feed
    pushAdminEvent({
      type: "order",
      badge: "Order",
      title: `${orderNum} · ${formatMoney(total)}`,
      detail: `${summaryText} · ${activeState.stamps}/${target} stamps`,
      timestamp: now
    });

    saveBrandState(activeBrand, activeState);
    renderShop();
    renderLoyalty();
    renderChat();
    renderAdmin();
    renderTabBadges();

    showToast(`Order ${orderNum} (${formatMoney(total)}) placed · +1 stamp & chat receipt sent.`);
  }

  /* ---------- TAB 2: BOOK RENDER & VALIDATION ---------- */
  const dirtyFields = new WeakSet();
  const supportsUserInvalid = CSS.supports("selector(:user-invalid)");

  function linkFieldError(field, shown) {
    const errId = field.dataset.error;
    if (!errId) return;
    const ids = (field.getAttribute("aria-describedby") || "")
      .split(/\s+/)
      .filter((id) => id && id !== errId);
    if (shown) ids.push(errId);
    if (ids.length) {
      field.setAttribute("aria-describedby", ids.join(" "));
    } else {
      field.removeAttribute("aria-describedby");
    }
  }

  function syncFieldValidation(field, forceShow = false) {
    if (!field || !field.matches?.("input, select")) return;
    const trimmedBad =
      field.type === "text" && field.required && field.value.trim().length < (field.minLength > 0 ? field.minLength : 1);
    const isValid = field.validity.valid && !trimmedBad;
    const shouldShowInvalid = forceShow
      ? !isValid
      : supportsUserInvalid
        ? field.matches(":user-invalid") || (dirtyFields.has(field) && !isValid)
        : dirtyFields.has(field) && !isValid;

    field.classList.toggle("user-invalid-fallback", shouldShowInvalid);
    field.classList.toggle("user-valid-fallback", isValid && (dirtyFields.has(field) || forceShow));
    field.setAttribute("aria-invalid", shouldShowInvalid ? "true" : "false");
    linkFieldError(field, shouldShowInvalid);
  }

  function resetBookingValidation() {
    [el.bookingService, el.bookingName].forEach((field) => {
      dirtyFields.delete(field);
      field.classList.remove("user-invalid-fallback", "user-valid-fallback");
      field.setAttribute("aria-invalid", "false");
      linkFieldError(field, false);
    });
  }

  function clearBookingForm({ keepService = false } = {}) {
    const prevService = keepService ? el.bookingService.value : "";
    el.bookingForm.reset();
    if (keepService && prevService) {
      el.bookingService.value = prevService;
    }
    resetBookingValidation();
  }

  function renderBook() {
    const cfg = activeBrand.booking;
    el.bookHeading.textContent = cfg.heading;
    el.bookSubheading.textContent = cfg.subheading;
    el.bookingServiceLabel.textContent = cfg.serviceLabel;
    el.bookingName.placeholder = cfg.customerPlaceholder;
    el.bookingSlotLegend.textContent = cfg.slotLabel;
    el.confirmBookingBtn.textContent = cfg.ctaLabel;

    // Populate services dropdown
    const prevService = el.bookingService.value;
    el.bookingService.replaceChildren();
    cfg.services.forEach((srv) => {
      const opt = document.createElement("option");
      opt.value = srv.label;
      opt.textContent = srv.label;
      el.bookingService.appendChild(opt);
    });
    if (cfg.services.some((s) => s.label === prevService)) {
      el.bookingService.value = prevService;
    }

    // Track already booked slots in this demo session
    const bookedSet = new Set(activeState.bookings.map((b) => b.slot));
    const currentChecked = el.bookingSlots.querySelector('input[name="bookingSlot"]:checked')?.value;
    const defaultSlot =
      (currentChecked && cfg.slots.includes(currentChecked) && currentChecked) ||
      cfg.slots.find((s) => !bookedSet.has(s)) ||
      cfg.slots[0];

    el.bookingSlots.replaceChildren();
    cfg.slots.forEach((slotText, idx) => {
      const label = document.createElement("label");
      label.className = "slot-option";

      const radio = document.createElement("input");
      radio.type = "radio";
      radio.name = "bookingSlot";
      radio.value = slotText;
      radio.id = `slot-${activeBrand.id}-${idx}`;
      radio.checked = slotText === defaultSlot;

      const textSpan = document.createElement("span");
      textSpan.textContent = slotText;

      label.append(radio, textSpan);

      if (bookedSet.has(slotText)) {
        const sub = document.createElement("span");
        sub.className = "slot-booked-tag";
        sub.textContent = "Booked in demo";
        label.appendChild(sub);
      }

      el.bookingSlots.appendChild(label);
    });

    // Recent Demo Bookings list
    if (activeState.bookings.length > 0) {
      el.recentBookingsWrap.hidden = false;
      el.recentBookingsCount.textContent = String(activeState.bookings.length);
      el.recentBookingsList.replaceChildren();
      activeState.bookings.slice(0, 5).forEach((b) => {
        const li = document.createElement("li");
        li.className = "booking-history-item";

        const top = document.createElement("div");
        top.className = "booking-history-top";

        const who = document.createElement("span");
        who.textContent = `${b.customerName} · ${b.slot}`;

        const ref = document.createElement("span");
        ref.className = "item-spec";
        ref.textContent = b.id;

        top.append(who, ref);

        const meta = document.createElement("span");
        meta.className = "booking-history-meta";
        meta.textContent = b.service;

        li.append(top, meta);
        el.recentBookingsList.appendChild(li);
      });
    } else {
      el.recentBookingsWrap.hidden = true;
      el.recentBookingsList.replaceChildren();
    }
  }

  function handleBookingSubmit(event) {
    event.preventDefault();
    const fields = [el.bookingService, el.bookingName];
    fields.forEach((f) => {
      dirtyFields.add(f);
      syncFieldValidation(f, true);
    });

    const nameVal = el.bookingName.value.trim();
    if (!el.bookingService.validity.valid || nameVal.length < 2) {
      const bad = !el.bookingService.validity.valid ? el.bookingService : el.bookingName;
      bad.focus();
      announce("Please enter your name to confirm the demo booking.");
      return;
    }

    const serviceVal = el.bookingService.value;
    const selectedRadio = el.bookingSlots.querySelector('input[name="bookingSlot"]:checked');
    const slotVal = selectedRadio ? selectedRadio.value : activeBrand.booking.slots[0];
    const bookingRef = `#${activeBrand.bookingPrefix}-${activeState.bookingSeq++}`;
    const now = formatTimeNow();

    activeState.bookings.unshift({
      id: bookingRef,
      service: serviceVal,
      customerName: nameVal,
      slot: slotVal,
      timestamp: now
    });

    activeState.stats.customers += 1;

    const confirmMsg = [
      `Booking Confirmed · Ref ${bookingRef}`,
      `Guest: ${nameVal}`,
      `Service: ${serviceVal}`,
      `Time Slot: ${slotVal}`,
      `Location: ${activeBrand.location}`
    ].join("\n");

    pushChatMessage({
      sender: "bot",
      label: `${activeBrand.chat.botName} · Booking`,
      text: confirmMsg,
      timestamp: now
    });

    pushAdminEvent({
      type: "booking",
      badge: "Booking",
      title: `${bookingRef} · ${nameVal}`,
      detail: `${serviceVal} — ${slotVal}`,
      timestamp: now
    });

    saveBrandState(activeBrand, activeState);

    clearBookingForm({ keepService: true });
    renderBook();
    renderChat();
    renderAdmin();
    renderTabBadges();

    showToast(`Booking ${bookingRef} confirmed for ${nameVal} · Sent to Bot Chat & Admin.`);
  }

  /* ---------- TAB 3: LOYALTY RENDER & ACTIONS ---------- */
  function renderLoyalty() {
    const l = activeBrand.loyalty;
    const target = l.stampTarget;
    const count = activeState.stamps;
    const unlocked = count >= target;

    el.loyaltyBrandName.textContent = activeBrand.name;
    el.loyaltyCardTitle.textContent = l.cardTitle;
    el.loyaltyCardSubtitle.textContent = l.cardSubtitle;
    el.loyaltyProgressBadge.textContent = `${count} / ${target}`;

    el.loyaltyStamps.replaceChildren();
    for (let i = 0; i < target; i++) {
      const li = document.createElement("li");
      const filled = i < count;
      li.className =
        "stamp-slot" +
        (filled ? " filled" : "") +
        (filled && i === lastStampedIndex ? " just-stamped" : "");
      li.setAttribute("aria-label", `Stamp ${i + 1} of ${target}: ${filled ? "earned" : "empty"}`);

      if (filled) {
        li.appendChild(createCheckSvg());
      } else {
        li.textContent = String(i + 1);
      }
      el.loyaltyStamps.appendChild(li);
    }
    lastStampedIndex = -1;

    const remaining = target - count;
    el.loyaltyStatusText.textContent = unlocked
      ? "Card complete — reward ready!"
      : `${remaining} more ${remaining === 1 ? "stamp" : "stamps"} to unlock reward`;

    el.loyaltyRedeemedCount.textContent =
      activeState.redeemedCount > 0
        ? `${activeState.redeemedCount} reward${activeState.redeemedCount === 1 ? "" : "s"} redeemed`
        : "No rewards redeemed yet";

    el.rewardUnlockCard.hidden = !unlocked;
    if (unlocked) {
      el.rewardTitle.textContent = l.rewardTitle;
      el.rewardDescription.textContent = l.rewardDescription;
      el.rewardCode.textContent = l.rewardCode;
      el.simulateStampBtn.disabled = true;
      el.simulateStampBtn.textContent = "5/5 Stamps Complete — Redeem Above";
      el.loyaltyActionCopy.textContent =
        "Your 5-stamp card is full. Redeem your unlocked reward above to start a fresh card.";
    } else {
      el.simulateStampBtn.disabled = false;
      el.simulateStampBtn.textContent = l.simulateLabel;
      el.loyaltyActionCopy.textContent =
        "Orders from the Shop tab automatically stamp this card, or simulate an in-store verified scan:";
    }
  }

  function simulateVerifiedStamp() {
    const target = activeBrand.loyalty.stampTarget;
    if (activeState.stamps >= target) return;

    activeState.stamps += 1;
    lastStampedIndex = activeState.stamps - 1;
    const now = formatTimeNow();
    const unlocked = activeState.stamps >= target;

    pushAdminEvent({
      type: "loyalty",
      badge: "Loyalty",
      title: unlocked
        ? `5/5 Reward Unlocked (${activeBrand.loyalty.rewardCode})`
        : `Verified Stamp Added (${activeState.stamps}/${target})`,
      detail: unlocked
        ? `${activeBrand.loyalty.rewardTitle} ready for redemption`
        : `Simulated verified purchase on ${activeBrand.loyalty.cardTitle}`,
      timestamp: now
    });

    saveBrandState(activeBrand, activeState);
    renderLoyalty();
    renderAdmin();
    renderTabBadges();

    if (unlocked) {
      showToast(`5/5 stamps reached! Unlocked reward code ${activeBrand.loyalty.rewardCode}.`);
    } else {
      showToast(`+1 verified stamp added (${activeState.stamps}/${target}).`);
    }
  }

  function redeemLoyaltyReward() {
    const l = activeBrand.loyalty;
    if (activeState.stamps < l.stampTarget) return;

    const now = formatTimeNow();
    activeState.stamps = 0;
    activeState.redeemedCount += 1;

    pushChatMessage({
      sender: "bot",
      label: `${activeBrand.chat.botName} · Rewards`,
      text: [
        `Reward Redeemed · Code ${l.rewardCode}`,
        `Perk: ${l.rewardTitle}`,
        `A fresh 0/${l.stampTarget} loyalty card has started automatically.`
      ].join("\n"),
      timestamp: now
    });

    pushAdminEvent({
      type: "loyalty",
      badge: "Redemption",
      title: `Reward Redeemed · ${l.rewardCode}`,
      detail: `${l.rewardTitle} · Total redeemed: ${activeState.redeemedCount}`,
      timestamp: now
    });

    saveBrandState(activeBrand, activeState);
    renderLoyalty();
    renderChat();
    renderAdmin();
    renderTabBadges();

    showToast(`Redeemed ${l.rewardCode} · New 5-stamp card started!`);
  }

  /* ---------- TAB 4: BOT CHAT SIMULATOR ---------- */
  function pushChatMessage(msg) {
    activeState.chat.push({
      id: uid("msg"),
      ...msg
    });
    if (activeState.chat.length > 50) {
      activeState.chat = activeState.chat.slice(-50);
    }
    if (msg.sender === "bot" && activeTab !== "chat") {
      activeState.unreadChat += 1;
    }
  }

  function renderChatVerifyPill() {
    const isVerified = activeState.verificationStatus === "verified";
    el.chatVerifyPill.dataset.state = isVerified ? "verified" : "muted";
    el.chatVerifyPill.textContent = isVerified ? "✓ Verified" : "⊘ Muted";
  }

  function renderChat(scrollToBottom = false) {
    el.chatBotAvatar.replaceChildren(createBrandMarkSvg(activeBrand.iconKey));
    el.chatBotName.textContent = activeBrand.chat.botName;
    el.chatBotRole.textContent = activeBrand.chat.botRole;
    renderChatVerifyPill();

    el.chatFeed.replaceChildren();
    activeState.chat.forEach((msg) => {
      const bubble = document.createElement("article");
      bubble.className = `chat-msg chat-msg-${msg.sender}`;

      const head = document.createElement("div");
      head.className = "chat-msg-head";
      const senderLabel = document.createElement("span");
      senderLabel.textContent = msg.label || (msg.sender === "user" ? "You" : activeBrand.chat.botName);
      head.appendChild(senderLabel);

      const body = document.createElement("p");
      body.className = "chat-msg-body";
      body.textContent = msg.text;

      bubble.append(head, body);

      // Interactive Anti-Spam Human Check Card
      if (msg.kind === "challenge") {
        const box = document.createElement("div");
        box.className = "challenge-box";

        const stateLine = document.createElement("span");
        const isPassed = msg.challengeState === "verified";
        stateLine.className = `challenge-status-line ${isPassed ? "is-verified" : "is-muted"}`;
        stateLine.textContent = isPassed
          ? "✓ Verified Human — Chat & orders unlocked"
          : msg.challengeState === "muted"
            ? "⊘ Muted — Failed bot check (tap below to verify)"
            : "⊘ Muted — Waiting for 1-tap human check";
        box.appendChild(stateLine);

        if (!isPassed) {
          const actions = document.createElement("div");
          actions.className = "challenge-actions";

          const passBtn = document.createElement("button");
          passBtn.type = "button";
          passBtn.className = "challenge-btn challenge-btn-pass";
          passBtn.textContent =
            msg.challengeState === "muted" ? "Retry & Verify Human ✓" : "Tap to Verify Human ✓";
          passBtn.addEventListener("click", () => resolveAntiSpamChallenge(msg.id, true));

          const failBtn = document.createElement("button");
          failBtn.type = "button";
          failBtn.className = "challenge-btn challenge-btn-fail";
          failBtn.textContent = "Simulate Failed Check";
          failBtn.disabled = msg.challengeState === "muted";
          failBtn.addEventListener("click", () => resolveAntiSpamChallenge(msg.id, false));

          actions.append(passBtn, failBtn);
          box.appendChild(actions);
        }

        bubble.appendChild(box);
      }

      const time = document.createElement("span");
      time.className = "chat-msg-time";
      time.textContent = msg.timestamp;
      bubble.appendChild(time);

      el.chatFeed.appendChild(bubble);
    });

    if (scrollToBottom) {
      el.chatFeed.scrollTop = el.chatFeed.scrollHeight;
    }
  }

  function resolveAntiSpamChallenge(msgId, passed) {
    const targetMsg = activeState.chat.find((m) => m.id === msgId);
    if (!targetMsg) return;

    const now = formatTimeNow();
    targetMsg.challengeState = passed ? "verified" : "muted";
    activeState.verificationStatus = passed ? "verified" : "muted";

    pushChatMessage({
      sender: "bot",
      label: `${activeBrand.chat.botName} · Security`,
      text: passed
        ? activeBrand.chat.antiSpamVerifiedReply
        : activeBrand.chat.antiSpamMutedReply,
      timestamp: now
    });

    pushAdminEvent({
      type: "security",
      badge: "Security",
      title: passed ? "Anti-spam verification passed" : "Unverified guest muted by bot",
      detail: passed
        ? "1-tap human check succeeded · Guest status set to Verified"
        : "Failed human check simulation · Guest restricted to Muted state",
      timestamp: now
    });

    saveBrandState(activeBrand, activeState);
    renderChat(true);
    renderAdmin();
    showToast(passed ? "Anti-spam check passed — status is now Verified." : "Simulated bot check failed — guest is Muted.");
  }

  function handleQuickReply(action) {
    const now = formatTimeNow();

    if (action === "antispam") {
      pushChatMessage({
        sender: "user",
        label: "You",
        text: "Test Anti-Spam Verification",
        timestamp: now
      });

      activeState.verificationStatus = "muted";

      pushChatMessage({
        sender: "bot",
        label: `${activeBrand.chat.botName} · Anti-Spam`,
        text: activeBrand.chat.antiSpamChallengePrompt,
        timestamp: now,
        kind: "challenge",
        challengeState: "pending"
      });

      pushAdminEvent({
        type: "security",
        badge: "Security",
        title: "Anti-spam challenge triggered",
        detail: "Guest placed in Muted state awaiting 1-tap human check",
        timestamp: now
      });
    } else if (action === "loyalty") {
      const l = activeBrand.loyalty;
      const count = activeState.stamps;
      const remaining = Math.max(0, l.stampTarget - count);

      pushChatMessage({
        sender: "user",
        label: "You",
        text: "Check My Loyalty Stamps",
        timestamp: now
      });

      const statusReply =
        count >= l.stampTarget
          ? `${l.cardTitle}: ${count}/${l.stampTarget} stamps — Reward Unlocked!\nReward: ${l.rewardTitle}\nCode: ${l.rewardCode}\nTotal redeemed so far: ${activeState.redeemedCount}`
          : `${l.cardTitle}: You currently have ${count}/${l.stampTarget} ${l.stampUnit}.\nCollect ${remaining} more to unlock: ${l.rewardTitle}.\nTotal redeemed so far: ${activeState.redeemedCount}`;

      pushChatMessage({
        sender: "bot",
        label: `${activeBrand.chat.botName} · Rewards`,
        text: statusReply,
        timestamp: now
      });

      pushAdminEvent({
        type: "bot",
        badge: "Bot",
        title: "Loyalty status lookup",
        detail: `Bot replied with live balance (${count}/${l.stampTarget} ${l.stampUnit})`,
        timestamp: now
      });
    } else if (action === "faq") {
      pushChatMessage({
        sender: "user",
        label: "You",
        text: "Hours & Pricing FAQ",
        timestamp: now
      });

      pushChatMessage({
        sender: "bot",
        label: `${activeBrand.chat.botName} · FAQ`,
        text: activeBrand.chat.faqReply,
        timestamp: now
      });

      pushAdminEvent({
        type: "bot",
        badge: "Bot",
        title: "Automated FAQ served",
        detail: `Sent ${activeBrand.name} hours, pricing & policy summary`,
        timestamp: now
      });
    }

    saveBrandState(activeBrand, activeState);
    renderChat(true);
    renderAdmin();
    renderTabBadges();
  }

  /* ---------- TAB 5: ADMIN / OWNER FEED ---------- */
  function pushAdminEvent(evt) {
    activeState.feed.unshift({
      id: uid("evt"),
      ...evt
    });
    if (activeState.feed.length > 40) {
      activeState.feed = activeState.feed.slice(0, 40);
    }
  }

  function renderAdmin() {
    el.adminGroupName.textContent = activeBrand.admin.groupName;
    el.adminGroupSubtitle.textContent = activeBrand.admin.groupSubtitle;

    el.kpiOrders.textContent = String(activeState.stats.orders);
    el.kpiSales.textContent = formatMoney(activeState.stats.sales);
    el.kpiCustomers.textContent = String(activeState.stats.customers);
    el.adminFeedCount.textContent = String(activeState.feed.length);

    el.adminFeed.replaceChildren();
    activeState.feed.forEach((evt) => {
      const li = document.createElement("li");
      li.className = "activity-item";

      const top = document.createElement("div");
      top.className = "activity-item-top";

      const badge = document.createElement("span");
      badge.className = "activity-badge";
      badge.dataset.type = evt.type || "system";
      badge.textContent = evt.badge || "Event";

      const time = document.createElement("span");
      time.className = "activity-time";
      time.textContent = evt.timestamp;

      top.append(badge, time);

      const title = document.createElement("p");
      title.className = "activity-title";
      title.textContent = evt.title;

      const detail = document.createElement("p");
      detail.className = "activity-detail";
      detail.textContent = evt.detail;

      li.append(top, title, detail);
      el.adminFeed.appendChild(li);
    });
  }

  /* ========================================================================
     TAB SWITCHING & BRAND SWITCHING
     ======================================================================== */
  function activateTab(tabId, { focusTab = false } = {}) {
    if (!TAB_IDS.includes(tabId)) return;
    activeTab = tabId;

    el.tabButtons.forEach((btn) => {
      const isSelected = btn.dataset.tab === tabId;
      btn.setAttribute("aria-selected", isSelected ? "true" : "false");
      btn.tabIndex = isSelected ? 0 : -1;
      if (isSelected && focusTab) {
        btn.focus();
      }
    });

    el.tabPanels.forEach((panel) => {
      panel.hidden = panel.id !== `panel-${tabId}`;
    });

    if (tabId === "chat") {
      if (activeState.unreadChat > 0) {
        activeState.unreadChat = 0;
        saveBrandState(activeBrand, activeState);
        renderTabBadges();
      }
      el.chatFeed.scrollTop = el.chatFeed.scrollHeight;
    }
  }

  function renderAll() {
    applyBrandTheme(activeBrand);
    renderBrandPicker();
    renderBrandSheet();
    renderBanner();
    renderShop();
    renderBook();
    renderLoyalty();
    renderChat(activeTab === "chat");
    renderAdmin();
    renderTabBadges();
  }

  function selectBrand(brandId, { announceSwitch = false } = {}) {
    const nextBrand = getBrandById(brandId);
    if (!nextBrand) return;

    const changed = nextBrand.id !== activeBrand.id;
    activeBrand = nextBrand;
    activeState = loadBrandState(activeBrand);
    lastStampedIndex = -1;

    syncUrlBrandParam(activeBrand.id);
    clearBookingForm();
    renderAll();

    // Ensure active brand pill is visible inside the horizontal picker bar
    const activeChip = el.brandPickerList.querySelector(`[data-brand-id="${activeBrand.id}"]`);
    if (activeChip && typeof activeChip.scrollIntoView === "function") {
      activeChip.scrollIntoView({ behavior: "smooth", inline: "nearest", block: "nearest" });
    }

    if (announceSwitch && changed) {
      showToast(`Switched to ${activeBrand.name} (${activeBrand.niche}).`);
    }
  }

  function resetCurrentBrandDemo() {
    Storage.remove(STORAGE_PREFIX + activeBrand.id);
    activeState = createFreshState(activeBrand);
    saveBrandState(activeBrand, activeState);
    lastStampedIndex = -1;
    clearBookingForm();
    renderAll();
    showToast(`Demo reset for ${activeBrand.name}.`);
  }

  /* ========================================================================
     EVENT WIRING
     ======================================================================== */
  function wireEvents() {
    // Tab click + ARIA keyboard navigation
    el.tabButtons.forEach((btn, index) => {
      btn.addEventListener("click", () => activateTab(btn.dataset.tab));
      btn.addEventListener("keydown", (e) => {
        let nextIndex = null;
        if (e.key === "ArrowRight") nextIndex = (index + 1) % el.tabButtons.length;
        else if (e.key === "ArrowLeft") nextIndex = (index - 1 + el.tabButtons.length) % el.tabButtons.length;
        else if (e.key === "Home") nextIndex = 0;
        else if (e.key === "End") nextIndex = el.tabButtons.length - 1;

        if (nextIndex !== null) {
          e.preventDefault();
          activateTab(el.tabButtons[nextIndex].dataset.tab, { focusTab: true });
        }
      });
    });

    // Header actions
    el.resetDemoBtn.addEventListener("click", resetCurrentBrandDemo);

    el.switchBrandPill.addEventListener("click", () => {
      renderBrandSheet();
      el.brandSheetDialog.showModal();
    });

    el.closeBrandSheetBtn.addEventListener("click", () => {
      el.brandSheetDialog.close("cancel");
    });

    // Backdrop dismiss fallback for browsers lacking HTMLDialogElement closedBy="any"
    if (!("closedBy" in HTMLDialogElement.prototype)) {
      let pressedOutside = false;
      const isOutside = (e) => {
        const rect = el.brandSheetDialog.getBoundingClientRect();
        return e.clientX < rect.left || e.clientX > rect.right || e.clientY < rect.top || e.clientY > rect.bottom;
      };
      el.brandSheetDialog.addEventListener("pointerdown", (e) => {
        pressedOutside = isOutside(e);
      });
      el.brandSheetDialog.addEventListener("pointerup", (e) => {
        if (pressedOutside && isOutside(e)) el.brandSheetDialog.close("backdrop");
      });
    }

    // Shop actions
    el.placeOrderBtn.addEventListener("click", placeDemoOrder);

    // Booking form validation & submit
    resetBookingValidation();
    el.bookingForm.addEventListener("blur", (e) => {
      if (e.target.matches?.("input, select")) {
        dirtyFields.add(e.target);
        syncFieldValidation(e.target);
      }
    }, true);

    el.bookingForm.addEventListener("input", (e) => {
      if (e.target.getAttribute?.("aria-invalid") === "true" || dirtyFields.has(e.target)) {
        syncFieldValidation(e.target);
      }
    });

    el.bookingForm.addEventListener("change", (e) => {
      if (e.target.matches?.("select")) {
        dirtyFields.add(e.target);
        syncFieldValidation(e.target);
      }
    });

    el.bookingForm.addEventListener("submit", handleBookingSubmit);

    // Loyalty actions
    el.simulateStampBtn.addEventListener("click", simulateVerifiedStamp);
    el.redeemRewardBtn.addEventListener("click", redeemLoyaltyReward);
    el.copyRewardCodeBtn.addEventListener("click", async () => {
      const code = activeBrand.loyalty.rewardCode;
      try {
        await copyText(code);
        el.copyRewardCodeBtn.textContent = "Copied!";
        showToast(`Copied reward code ${code}.`);
        setTimeout(() => {
          if (el.copyRewardCodeBtn.isConnected) el.copyRewardCodeBtn.textContent = "Copy Code";
        }, 1800);
      } catch {
        showToast(`Reward code: ${code}`);
      }
    });

    // Chat quick replies
    el.quickReplyBtns.forEach((btn) => {
      btn.addEventListener("click", () => handleQuickReply(btn.dataset.quickReply));
    });

    // Browser history navigation
    window.addEventListener("popstate", () => {
      const fromUrl = getInitialBrand();
      if (fromUrl.id !== activeBrand.id) {
        selectBrand(fromUrl.id, { announceSwitch: false });
      }
    });
  }

  /* ========================================================================
     INIT
     ======================================================================== */
  renderFooter();
  wireEvents();
  syncUrlBrandParam(activeBrand.id);
  renderAll();
  activateTab("shop");
})();
