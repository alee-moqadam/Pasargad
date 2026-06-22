document.addEventListener("DOMContentLoaded", () => {
  const data = window.TradingMockData || {
    assets: [],
    portfolio: { total: "0 ریال", cash: "0 ریال", buyingPower: "0 ریال", daily: "0 ریال", totalProfit: "0 ریال", holdings: [] },
    banks: [],
    notifications: [],
    support: []
  };
  const params = new URLSearchParams(window.location.search);
  const page = document.body.dataset.page;
  const routeGroups = {
    main: ["home", "search", "watchlist", "portfolio", "market", "orders", "banking", "notifications", "account", "settings"],
    scrollSearch: ["home", "search", "watchlist", "portfolio", "fixed-income", "banking", "notifications", "support"],
    stock: ["stock-detail", "holding-detail", "trade-ticket", "order-review", "order-status"]
  };
  const routeTitles = {
    "public-entry": "بازار",
    login: "ورود",
    signup: "ثبت‌نام",
    kyc: "احراز هویت",
    home: "بازار",
    search: "جستجو",
    watchlist: "دیده‌بان",
    portfolio: "پرتفوی",
    market: "بازار",
    "fixed-income": "صندوق‌های درآمد ثابت",
    orders: "سفارش‌ها",
    "trade-report": "گزارش خرید و فروش",
    "stock-detail": "جزئیات نماد",
    "holding-detail": "جزئیات دارایی",
    "trade-ticket": "ثبت سفارش",
    "order-review": "بررسی سفارش",
    "order-status": "وضعیت سفارش",
    banking: "بانک و وجه نقد",
    deposit: "واریز وجه",
    withdraw: "برداشت وجه",
    account: "حساب کاربری",
    settings: "تنظیمات",
    notifications: "اعلان‌ها",
    support: "مرکز پشتیبانی",
    recovery: "بازیابی و رفع مشکل"
  };
  const routeFallbacks = {
    login: "public-entry.html",
    signup: "public-entry.html",
    kyc: "signup.html",
    "holding-detail": "portfolio.html",
    "trade-ticket": `stock-detail.html?symbol=${encodeURIComponent(params.get("symbol") || "فولاد")}`,
    "order-review": `trade-ticket.html?symbol=${encodeURIComponent(params.get("symbol") || "فولاد")}&side=${params.get("side") === "sell" ? "sell" : "buy"}`,
    "order-status": "portfolio.html",
    deposit: "banking.html",
    withdraw: "banking.html",
    settings: "account.html",
    support: "account.html",
    recovery: "index.html",
    "stock-detail": "search.html"
  };
  const routes = Object.fromEntries(Object.entries(routeTitles).map(([name, title]) => [name, {
    title,
    backFallback: routeFallbacks[name] || "index.html",
    isMain: routeGroups.main.includes(name),
    hasScrollSearch: routeGroups.scrollSearch.includes(name),
    isStock: routeGroups.stock.includes(name)
  }]));
  const currentRoute = routes[page] || { title: "", backFallback: "index.html", isMain: false, hasScrollSearch: false, isStock: false };

  const app = document.getElementById("pageApp");
  if (!app) return;
  const symbol = params.get("symbol") || "فولاد";
  const side = params.get("side") === "sell" ? "sell" : "buy";
  const asset = data.stockDetails?.[symbol] || data.stockDetails?.["فولاد"] || {
    name: symbol, price: 0, lastTrade: 0, changeAmount: 0, changePercent: 0, marketStatus: "نامشخص",
    volume: "—", tradeValue: "—", marketCap: "—", eps: "—", pe: "—", baseVolume: "—",
    priceRange: "—", allowedRange: "—", alert: "بدون هشدار", insight: "داده نمونه در دسترس نیست.", chart: [0, 0]
  };
  const assetTone = asset.changePercent > 0 ? "positive" : asset.changePercent < 0 ? "negative" : "";
  const formatNumber = value => Number(value).toLocaleString("en-US");
  const stockHref = value => `stock-detail.html?symbol=${encodeURIComponent(value)}`;

  function money(value) {
    return `<span class="number">${value}</span>`;
  }

  function badge(text, tone = "") {
    return `<span class="badge ${tone}">${text}</span>`;
  }

  function metric(label, value, tone = "", large = false) {
    return `<div class="metric ${large ? "large" : ""}"><span>${label}</span><strong class="${tone}">${value}</strong></div>`;
  }

  function row(title, subtitle, value = "", href = "#", tone = "") {
    return `<a class="list-row" href="${href}"><div><strong>${title}</strong><small>${subtitle}</small></div><div class="row-value ${tone}">${value}</div></a>`;
  }

  function section(title, action = "") {
    return `<div class="section-title"><h2>${title}</h2>${action}</div>`;
  }

  function button(href, label, kind = "primary-button") {
    return `<a class="${kind}" href="${href}">${label}</a>`;
  }

  function topbar(title, back = true, action = "", extra = "", customRow = "") {
    return `<header class="page-topbar">
      ${customRow || `<div class="page-topbar-row">
        ${back ? `<button class="topbar-action back-link" type="button" data-back data-fallback="${currentRoute.backFallback}" aria-label="بازگشت">‹</button>` : '<span></span>'}
        <h1>${title}</h1>
        ${action || "<span></span>"}
      </div>`}
      ${extra}
    </header>`;
  }

  function bottomNav(active) {
    const marketIcon = `<svg class="nav-market-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 17.5 9 12l4 3.2 6-8.2"/><circle cx="4" cy="17.5" r="1.4"/><circle cx="9" cy="12" r="1.4"/><circle cx="13" cy="15.2" r="1.4"/><circle cx="19" cy="7" r="1.4"/></svg>`;
    const ordersIcon = `<svg class="nav-orders-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 7.5h12"/><path d="M6 12h12"/><path d="M6 16.5h8"/><circle cx="4" cy="7.5" r="1"/><circle cx="4" cy="12" r="1"/><circle cx="4" cy="16.5" r="1"/></svg>`;
    const items = [
      ["home", marketIcon, "بازار", "index.html"],
      ["orders", ordersIcon, "معاملات", "orders.html"],
      ["portfolio", "▥", "پرتفوی", "portfolio.html"],
      ["notifications", "●", "اعلان‌ها", "notifications.html"],
      ["account", "○", "حساب", "account.html"]
    ];
    return `<nav class="app-bottom-nav bottom-nav-shared" aria-label="ناوبری اصلی">${items.map(([key, icon, label, href]) =>
      `<a class="${active === key ? "is-active" : ""}" href="${href}" aria-label="${label}" data-nav="${label}"><b>${icon}</b><span>${label}</span></a>`
    ).join("")}</nav>`;
  }

  function shell(content, options = {}) {
    const hasNav = options.nav || currentRoute.isMain;
    app.className = `static-app ${hasNav ? "has-bottom-nav" : ""}`;
    app.innerHTML = `${options.topbar === false ? "" : topbar(options.title || currentRoute.title, options.back !== false, options.action || "", options.headerExtra || "", options.headerRow || "")}
      ${currentRoute.hasScrollSearch ? '<div class="compact-search" id="compactSearch"><div class="search-field"><input type="search" placeholder="جستجوی نماد، سفارش یا راهنما"></div></div>' : ""}
      <main class="page-main ${options.auth ? "auth-main" : ""}">${content}</main>
      ${hasNav ? bottomNav(options.active || page) : ""}
      <div class="toast-shared" id="sharedToast" role="status"></div>`;
  }

  function assetsList(limit = data.assets.length) {
    return `<div class="list">${data.assets.slice(0, limit).map(asset =>
      row(asset.symbol, asset.name, `${asset.price} · ${asset.change}`, stockHref(asset.symbol), asset.tone)
    ).join("")}</div>`;
  }

  function renderMiniChart(points, tone) {
    const min = Math.min(...points);
    const max = Math.max(...points);
    const spread = Math.max(1, max - min);
    const path = points.map((point, index) => `${index ? "L" : "M"} ${index * (320 / (points.length - 1))} ${110 - ((point - min) / spread) * 90}`).join(" ");
    return `<div class="stock-mini-chart"><svg viewBox="0 0 320 120" preserveAspectRatio="none" role="img" aria-label="نمودار نمونه ${symbol}"><path class="${tone}" d="${path}"></path></svg></div>`;
  }

  function renderOrderBook() {
    return `<div class="orderbook"><div class="orderbook-head"><span>تعداد</span><span>خرید</span><span>فروش</span><span>تعداد</span></div>${Array.from({ length: 5 }, (_, index) => {
      const step = (index + 1) * 10;
      return `<div class="orderbook-row"><span>${120 - index * 13}</span><strong class="positive">${formatNumber(asset.price - step)}</strong><strong class="negative">${formatNumber(asset.price + step)}</strong><span>${84 + index * 11}</span></div>`;
    }).join("")}</div>`;
  }

  function assetBySymbol(value) {
    return data.assets.find(item => item.symbol === value) || { symbol: value, name: value, price: "—", change: "—", tone: "" };
  }

  function marketStatusDot(isOpen = false) {
    const label = isOpen ? "باز است" : "بسته است";
    return `<span class="market-status-dot market-status-dot--${isOpen ? "open" : "closed"}" tabindex="0" aria-label="بازار ${label}" title="بازار ${label}"><span class="market-status-dot__inner" aria-hidden="true"></span></span>`;
  }

  function renderCompactAsset(value, metadata = "", options = {}) {
    const item = assetBySymbol(value);
    const statusDot = options.statusDot ? marketStatusDot(options.isOpen) : "";
    return `<a class="market-list-row ${options.statusDot ? "has-status-dot" : ""}" href="${stockHref(item.symbol)}"><div><strong class="symbol-with-status">${item.symbol}${statusDot}</strong><small>${item.name}${metadata ? ` · ${metadata}` : ""}</small></div><div><b>${item.price}</b><span class="${item.tone}">${item.change}</span></div></a>`;
  }

  function renderSparkline(points, tone) {
    const min = Math.min(...points);
    const max = Math.max(...points);
    const spread = Math.max(1, max - min);
    const path = points.map((point, index) => `${index ? "L" : "M"} ${index * (100 / (points.length - 1))} ${32 - ((point - min) / spread) * 27}`).join(" ");
    return `<svg class="market-sparkline ${tone}" viewBox="0 0 100 36" preserveAspectRatio="none" aria-hidden="true"><path d="${path}"></path></svg>`;
  }

  function renderIndices() {
    return `<div class="index-grid">${(data.marketIndices || []).map(item => `<article class="index-card"><div class="index-card-head"><div><strong>${item.name}</strong><small>${item.status} · ${item.updatedAt}</small></div>${badge(item.changePercent, item.tone)}</div><b>${item.value}</b>${renderSparkline(item.trend, item.tone)}<span class="${item.tone}">${item.change}</span></article>`).join("")}</div>`;
  }

  function renderAllocation() {
    const allocation = data.portfolio.allocation || [];
    return `<a class="card allocation-card" href="portfolio.html"><div class="allocation-bar">${allocation.map(item => `<i class="${item.tone} allocation-size-${item.value}"></i>`).join("")}</div><div class="allocation-legend">${allocation.map(item => `<span><i class="${item.tone}"></i>${item.label}<b>${item.value}%</b></span>`).join("")}</div></a>`;
  }

  function renderFundList(limit = data.funds?.length || 0) {
    return `<div class="list fund-list">${(data.funds || []).slice(0, limit).map(item => `<article class="fund-row etf-row"><div><strong>${item.name}</strong><small>${item.type}</small></div><div><b>${item.price || item.nav}</b><span class="${item.tone}" data-fund-return data-week="${item.changePercent || item.weeklyReturn}" data-month="${item.changePercent || item.monthlyReturn}">${item.changePercent || item.monthlyReturn || item.weeklyReturn}</span></div></article>`).join("")}</div>`;
  }

  function renderInstrumentRow(item, options = {}) {
    const rowClass = options.rowClass || "home-discovery-row";
    const subtitle = options.subtitle || item.type || "";
    const value = options.value || item.price || "";
    const change = options.change || item.changePercent || item.weeklyReturn || item.dailyReturn || "";
    const action = options.action || "";
    return `<article class="${rowClass}"><div><strong>${item.name}</strong><small>${subtitle}</small></div><div><b>${value}</b><span class="${item.tone || ""}">${change}</span>${action}</div></article>`;
  }

  function renderMarketFeatureCard(item, options = {}) {
    const metrics = options.metrics || [
      ["بازده روزانه", item.dailyReturn, "positive"],
      ["ارزش معاملات", item.tradeValue, ""],
      ["ورود نقدینگی", item.cashFlow, "positive"]
    ];
    return `<article class="market-feature-card ${options.cardClass || ""}"><span class="market-rank">${item.rank}</span><strong>${options.title || item.name}</strong><small>${options.subtitle || item.type}</small><dl>${metrics.map(metricItem => `<div><dt>${metricItem[0]}</dt><dd class="${metricItem[2] || ""}">${metricItem[1]}</dd></div>`).join("")}</dl><button type="button" class="market-buy-button ${options.buttonClass || ""}" data-market-buy>خرید</button></article>`;
  }

  function renderMarketFundRow(item, options = {}) {
    const rowClass = `market-fund-row ${options.rowClass || ""}`;
    const bodyClass = options.bodyClass || "market-fund-row__body";
    const avatarClass = options.avatarClass ? ` ${options.avatarClass}` : "";
    const subtitle = options.subtitle || item.type;
    return `<article class="${rowClass}"><button type="button" class="market-buy-pill ${options.buttonClass || ""}" data-market-buy>خرید</button><div class="${bodyClass}"><div><strong>${options.title || item.name}</strong><small>${subtitle}</small></div><div class="market-fund-row__metrics"><span>${item.tradeValue}</span><span class="positive">${item.dailyReturn}</span></div></div><span class="market-avatar${avatarClass}">${item.symbol.slice(0, 1)}</span></article>`;
  }

  function renderOrderHistoryRow(item) {
    return `<article class="order-row" data-order-side="${item.side}" data-order-buckets="${item.buckets.join(' ')}"><div class="order-row-main"><div><strong>${item.symbol}</strong><small>${item.price}</small><span>${item.amount}</span></div><div class="order-row-meta"><div class="order-row-pills">${badge(item.status, item.statusTone)}${badge(item.side, item.sideTone)}</div><small>${item.time}</small><b>${item.quantity}</b></div></div></article>`;
  }

  function renderTradeReportRow(item) {
    return `<article class="report-row" data-report-side="${item.side}" data-report-status="${item.status}"><div class="report-row-head"><div><strong>${item.side} ${item.symbol}</strong><small>${item.date} · ${item.quantity} سهم</small></div>${badge(item.status, item.tone)}</div><div class="report-values"><span>قیمت<b>${item.price}</b></span><span>ارزش کل<b>${item.value}</b></span></div></article>`;
  }

  function renderWatchlistSheet() {
    return `<div class="watchlist-sheet-layer" id="watchlistSheet" hidden><button class="watchlist-sheet-backdrop" type="button" data-watchlist-close aria-label="بستن"></button><section class="watchlist-sheet" role="dialog" aria-modal="true" aria-labelledby="watchlistSheetTitle"><div class="watchlist-sheet-head"><div><span>دیده‌بان</span><h2 id="watchlistSheetTitle">دیده‌بان منتخب</h2></div><button type="button" data-watchlist-close aria-label="بستن">×</button></div><div class="watchlist-sheet-list" id="watchlistSheetList"></div></section></div>`;
  }

  function renderStockDetail() {
    document.title = `جزئیات نماد ${symbol}`;
    const signedAmount = `${asset.changeAmount > 0 ? "+" : ""}${formatNumber(asset.changeAmount)} ریال`;
    const signedPercent = `${asset.changePercent > 0 ? "+" : ""}${asset.changePercent.toFixed(2)}%`;
    shell(`<section class="stock-identity"><p><span class="symbol-with-status">${asset.name} · بورس${marketStatusDot(!String(asset.marketStatus || "").includes("بسته"))}</span></p><h2>${symbol}</h2><div class="stock-price-row"><strong>${formatNumber(asset.price)} <small>ریال</small></strong>${badge(`${signedAmount} (${signedPercent})`, assetTone)}</div></section>
      ${renderMiniChart(asset.chart, assetTone)}
      <div class="stock-actions">${button(`trade-ticket.html?symbol=${encodeURIComponent(symbol)}&side=buy`, "خرید")}${button(`trade-ticket.html?symbol=${encodeURIComponent(symbol)}&side=sell`, "فروش", "secondary-button")}${button(`advanced-chart.html?symbol=${encodeURIComponent(symbol)}`, "نمودار پیشرفته", "secondary-button")}</div>
      ${section("۵ مظنه برتر", `<span>${asset.alert}</span>`)}${renderOrderBook()}
      ${section("آمار")}<div class="metric-grid">${metric("آخرین معامله", `${formatNumber(asset.lastTrade)} ریال`)}${metric("حجم معاملات", asset.volume)}${metric("ارزش معاملات", asset.tradeValue)}${metric("ارزش بازار", asset.marketCap)}${metric("EPS", asset.eps)}${metric("P/E", asset.pe)}${metric("حجم مبنا", asset.baseVolume)}${metric("بازه قیمت", asset.priceRange)}${metric("دامنه مجاز", asset.allowedRange)}${metric("وضعیت نماد", asset.marketStatus)}${metric("دیده‌بان", "ذخیره شده", "positive")}${metric("عمق بازار", "۵ سطح نمونه")}</div>
      ${section("نبض بازار")}<article class="card stock-insight"><span>تحلیل نمونه · امروز</span><h3>${asset.insight}</h3><p>این اطلاعات صرفاً برای نمایش نمونه اولیه است و داده زنده بازار نیست.</p></article>`,
      { title: symbol });
  }

  function renderPublicEntry() {
    shell(`<section class="hero-block"><p class="hero-eyebrow">بازار سرمایه، ساده و شفاف</p><h2>معامله و مدیریت دارایی‌های بورسی در یک تجربه موبایلی</h2><p>نمونه آزمایشی برای مشاهده بازار، ثبت سفارش، مدیریت وجه نقد و پیگیری دارایی‌ها.</p></section>
      <div class="card accent">${metric("وضعیت بازار بورس تهران", "بسته", "negative", true)}<p class="tiny muted">داده‌ها نمونه هستند و اتصال واقعی به کارگزاری وجود ندارد.</p></div>
      <div class="button-row single">${button("login.html", "ورود")}${button("signup.html", "ثبت‌نام", "secondary-button")}${button("login.html?mode=phone", "ادامه با شماره موبایل", "secondary-button")}</div>`,
      { topbar: false, auth: true });
  }

  function renderLogin() {
    shell(`<section class="hero-block"><p class="hero-eyebrow">ورود امن</p><h2>به حساب معاملاتی خود وارد شوید</h2><p>ورود آزمایشی با شماره موبایل یا ایمیل و رمز یک‌بارمصرف.</p></section>
      <form class="card form-stack" data-navigate="index.html">
        <div class="field"><label>شماره موبایل یا ایمیل</label><input required value="09121234567" inputmode="tel"></div>
        <div class="field"><label>رمز یا کد یک‌بارمصرف</label><input required value="123456" inputmode="numeric"></div>
        <button class="primary-button" type="submit">ورود موفق آزمایشی</button>
      </form>
      <div class="button-row">${button("signup.html", "ساخت حساب", "secondary-button")}${button("recovery.html?type=otp-failure", "خطای ورود / OTP", "secondary-button")}</div>
      ${section("وضعیت اتصال")}<div class="integration-grid"><div class="integration"><span>ارائه‌دهنده OTP</span>${badge("آماده", "positive")}</div><div class="integration"><span>پایش امنیت و تقلب</span>${badge("فعال", "positive")}</div></div>`,
      { title: "ورود", auth: true });
  }

  function renderSignup() {
    shell(`<section class="hero-block"><p class="hero-eyebrow">شروع سرمایه‌گذاری</p><h2>ایجاد حساب معاملاتی</h2><p>اطلاعات اولیه را وارد کنید. تکمیل سجام و احراز هویت در مرحله بعد انجام می‌شود.</p></section>
      <form class="card form-stack" data-navigate="kyc.html">
        <div class="field"><label>شماره موبایل</label><input required placeholder="09xxxxxxxxx" inputmode="tel"></div>
        <div class="field"><label>ایمیل</label><input required placeholder="name@example.com" type="email"></div>
        <div class="checkbox-row"><input required type="checkbox" checked><span>شرایط استفاده، افشای ریسک معاملات و قوانین بازار سرمایه را می‌پذیرم.</span></div>
        <button class="primary-button" type="submit">ادامه به احراز هویت</button>
      </form>
      <p class="tiny muted">قبلاً حساب ساخته‌اید؟ <a class="positive" href="login.html">ورود</a></p>`,
      { title: "ثبت‌نام", auth: true });
  }

  function renderKyc() {
    const steps = [["اطلاعات هویتی", "تکمیل شده", "positive"], ["کد ملی", "تأیید شده", "positive"], ["احراز سجام", "در حال بررسی", "warning"], ["کد بورسی", "در انتظار", "warning"], ["اطلاعات بانکی و شبا", "در انتظار", "warning"]];
    shell(`<section class="hero-block"><p class="hero-eyebrow">فعال‌سازی حساب کارگزاری</p><h2>احراز هویت و اتصال سجام</h2><p>برای معامله در بورس تهران، اطلاعات هویتی، بانکی و کد بورسی بررسی می‌شوند.</p></section>
      <div class="card"><div class="section-title"><h2>وضعیت پرونده</h2>${badge("در حال بررسی", "warning")}</div><div class="progress-list">${steps.map((item, i) =>
        `<div class="progress-step"><span class="step-dot">${i + 1}</span><div><strong>${item[0]}</strong><small class="muted tiny">ارائه‌دهنده احراز هویت و سامانه سجام</small></div>${badge(item[1], item[2])}</div>`
      ).join("")}</div></div>
      <div class="button-row single">${button("index.html", "تأیید آزمایشی و ورود به برنامه")}${button("recovery.html?type=kyc", "مشاهده حالت در حال بررسی / رد شده", "secondary-button")}</div>`,
      { title: "احراز هویت" });
  }

  function renderHome() {
    const selected = data.watchlists?.[0]?.symbols?.slice(0, 5) || [];
    const hot = (data.hotSymbols || []).slice(0, 5);
    const homeData = data.home || {};
    const selectedTab = "market";
    const homeTabs = `<div class="home-tabs" role="tablist"><button class="home-tab ${selectedTab === "market" ? "is-active" : ""}" data-home-tab="market" type="button">بورس</button><button class="home-tab ${selectedTab === "fixed" ? "is-active" : ""}" data-home-tab="fixed" type="button">درآمد ثابت</button><button class="home-tab ${selectedTab === "metals" ? "is-active" : ""}" data-home-tab="metals" type="button">طلا/نقره</button></div>`;
    const symbolRows = (items, metadata) => `<div class="home-row-group">${items.map(item => renderCompactAsset(typeof item === "string" ? item : item.symbol, typeof item === "string" ? "" : metadata(item), { statusDot: true })).join("")}</div>`;
    const compactIndices = `<div class="home-market-compact">${(data.marketIndices || []).map(item => `<div class="home-market-row"><div><strong>${item.name}</strong><small>${item.status} · ${item.updatedAt}</small></div><div><b>${item.value}</b><span class="${item.tone}">${item.changePercent}</span></div></div>`).join("")}</div>`;
    const treemapSymbols = [
      ...(data.assets || []),
      { symbol: "خساپا", change: "+1.26%", tone: "positive" },
      { symbol: "وتجارت", change: "-0.48%", tone: "negative" },
      { symbol: "وبصادر", change: "+0.72%", tone: "positive" },
      { symbol: "فارس", change: "-1.64%", tone: "negative" },
      { symbol: "شتران", change: "+2.08%", tone: "positive" },
      { symbol: "وغدیر", change: "-0.31%", tone: "negative" },
      { symbol: "کگل", change: "+0.95%", tone: "positive" },
      { symbol: "کچاد", change: "-0.86%", tone: "negative" },
      { symbol: "رمپنا", change: "+1.43%", tone: "positive" },
      { symbol: "شبندر", change: "-1.18%", tone: "negative" }
    ];
    const marketTreemap = `<div class="home-market-treemap" aria-label="نقشه بازار">${treemapSymbols.map((item, index) => `<a class="${item.tone} home-map-size-${index + 1}" href="${item.href || stockHref(item.symbol)}"><strong>${item.symbol}</strong><span>${item.change}</span></a>`).join("")}</div>`;
    const etfCards = `<div class="watchlist-preview-grid home-etf-card-grid">${(data.funds || []).map(item => `<article class="watchlist-preview-card home-etf-card"><div><small class="home-etf-type">${item.type}</small><strong class="symbol-with-status">${item.symbol}${marketStatusDot(false)}</strong><small>${item.name}</small></div><b>${item.price}</b><span class="${item.tone}">${item.changePercent}</span></article>`).join("")}</div>`;
    const selectedWatchlistList = `<div class="home-row-group home-selected-watchlist-list">${selected.map(item => renderCompactAsset(item, "", { statusDot: true })).join("")}</div>`;
    const searchModal = `<div class="home-search-modal" id="homeSearchModal" hidden><section class="home-search-dialog" role="dialog" aria-modal="true" aria-label="جستجو"><div class="home-search-dialog-head"><div class="search-field"><input id="homeSearchInput" type="search" placeholder="جستجوی نماد یا شرکت"></div><button type="button" data-home-search-close>بستن</button></div><div class="home-search-results" id="homeSearchResults"><div class="home-search-block"><h2>نمادهای پرطرفدار</h2><div class="home-row-group">${data.assets.slice(0, 5).map(item => renderCompactAsset(item.symbol)).join("")}</div></div><div class="home-search-block"><h2>جستجوهای اخیر</h2><div class="home-search-chips"><a href="${stockHref("فولاد")}">فولاد</a><a href="${stockHref("فملی")}">فملی</a><a href="${stockHref("وبملت")}">وبملت</a></div></div></div></section></div>`;
    const marketPanel = `<div class="home-tab-panel ${selectedTab === "market" ? "is-active" : ""}" data-home-panel="market">
      <section class="market-status-section"><div class="home-section-heading"><h2>وضعیت بازار</h2><button class="market-toggle" type="button" data-market-toggle aria-expanded="false">جزئیات ‹</button></div><div data-market-treemap>${marketTreemap}</div><div class="home-market-details" data-market-details hidden>${renderIndices()}</div></section>
      <div class="home-section-heading"><h2>صندوق‌ها</h2><a href="market.html#funds">مشاهده همه</a></div>${etfCards}
      <div class="home-section-heading"><h2>دیده‌بان منتخب</h2><a href="portfolio.html#watchlists">مشاهده همه</a></div>${selectedWatchlistList}
      <div class="home-section-heading"><h2>نمادهای داغ امروز</h2></div><div class="hot-symbols">${symbolRows(hot, item => `حجم ${item.volume}`)}</div>
    </div>`;
    const fixedFunds = (data.funds || []).filter(item => item.type === "درآمد ثابت");
    const fixedMetricOptions = [
      ["dailyReturn", "بازده روز"],
      ["tradeValue", "ارزش معاملات"],
      ["cashFlow", "ورود/خروج پول"],
      ["yearlyReturn", "بازدهی سالانه"],
      ["fundSize", "اندازه صندوق"]
    ];
    const fixedSortOptions = [
      ["tradeValue", "ارزش معاملات"],
      ["dailyReturn", "بازده روزانه"],
      ["cashFlow", "ورود نقدینگی"],
      ["yearlyReturn", "بازدهی سالانه"]
    ];
    const fixedIncomeItems = data.fixedIncomeFunds || fixedFunds;
    const featuredFixedItems = fixedIncomeItems.slice(0, 7);
    const otherFixedItems = fixedIncomeItems.slice(7);
    const fixedSortAttrs = item => `data-sort-trade-value="${item.tradeValue || ""}" data-sort-daily-return="${item.dailyReturn || ""}" data-sort-cash-flow="${item.cashFlow || ""}" data-sort-yearly-return="${item.yearlyReturn || ""}"`;
    const fixedSortTags = `<div class="home-fixed-sort-tags is-active" role="toolbar" aria-label="مرتب‌سازی صندوق‌ها" data-home-sort-tags="fixed-funds">${fixedSortOptions.map(([key, label], index) => `<button class="${index === 0 ? "is-active" : ""}" type="button" data-home-fixed-sort="${key}">${label}</button>`).join("")}<button class="home-fixed-sort-add" type="button" data-home-fixed-add-filter>+ افزودن فیلتر</button></div>`;
    const proSortTags = `<div class="home-fixed-sort-tags home-pro-sort-tags" role="toolbar" aria-label="مرتب‌سازی اوراق حرفه‌ای" data-home-sort-tags="bonds"><button class="is-active" type="button" data-home-pro-sort="return">بالاترین بازده</button><button type="button" data-home-pro-sort="maturity">سررسید کوتاه</button><button type="button" data-home-pro-sort="liquidity">نقدشونده‌تر</button></div>`;
    const otherFixedRows = otherFixedItems.map(item => `<a class="fund-row etf-row home-fixed-market-row" href="${item.detailUrl || stockHref(item.symbol)}" data-lazy-fixed-row ${fixedSortAttrs(item)} hidden><div><strong class="symbol-with-status">${item.symbol}${marketStatusDot(false)}</strong><small>${item.name}</small></div><div><b>${item.tradeValue || item.price}</b><span class="${item.tone}">${item.dailyReturn || item.changePercent}</span></div></a>`).join("");
    const fixedIncomeMenu = `<div class="home-card-fields"><button type="button" class="home-card-fields__button" data-home-fixed-fields-toggle aria-expanded="false">اطلاعات کارت‌ها</button><div class="home-card-fields__menu" data-home-fixed-fields-menu hidden>${fixedMetricOptions.map(([key, label], index) => `<label><input type="checkbox" data-home-fixed-field="${key}" ${index < 3 ? "checked" : ""} ${key === "dailyReturn" ? "disabled" : ""}> ${label}</label>`).join("")}</div></div>`;
    const fixedIncomeCards = `<div class="watchlist-preview-grid home-etf-card-grid home-fixed-income-grid" data-home-fixed-card-grid>${featuredFixedItems.map((item, index) => `<article class="watchlist-preview-card home-etf-card home-fixed-income-card ${item.symbol === "پاسارگاد" ? "is-featured" : ""}" data-rank="${index + 1}" ${fixedSortAttrs(item)}><div><small class="home-etf-type">${item.type}</small><strong class="symbol-with-status">${item.symbol}${marketStatusDot(false)}</strong><small>${item.name}</small></div><div class="home-fixed-income-card__metrics">${fixedMetricOptions.map(([key, label], metricIndex) => `<span data-home-fixed-metric="${key}" ${metricIndex < 3 ? "" : "hidden"}><small>${label}</small><b class="${key === "dailyReturn" || key === "cashFlow" || key === "yearlyReturn" ? item.tone : ""}">${item[key] || (key === "tradeValue" ? item.price : "")}</b></span>`).join("")}</div></article>`).join("")}</div>`;
    const fixedPanel = `<div class="home-tab-panel ${selectedTab === "fixed" ? "is-active" : ""}" data-home-panel="fixed">
      <div class="home-secondary-tabs"><button class="is-active" data-home-secondary="fixed-funds" type="button">صندوق‌ها</button><button class="home-pro-tab" data-home-secondary="bonds" type="button"><span>اوراق حرفه‌ای</span><span class="home-pro-badge">PRO</span></button></div>${fixedSortTags}${proSortTags}
      <div class="home-secondary-panel is-active" data-home-secondary-panel="fixed-funds"><div class="home-section-heading"><h2>صندوق‌های درآمد ثابت</h2>${fixedIncomeMenu}</div>${fixedIncomeCards}<div class="home-fixed-income-insight"><span aria-hidden="true">↗</span><p>پاسارگاد با <b>1.4T</b> ارزش معاملات، نقدشونده‌ترین صندوق درآمد ثابت بازار است.</p></div><div class="home-section-heading"><h2>سایر صندوق‌های درآمد ثابت</h2><a class="home-see-all-button" href="fixed-income.html">مشاهده همه</a></div><div class="list home-fixed-market-list" data-fixed-lazy-list>${otherFixedRows}</div><div class="home-fixed-lazy-sentinel" data-fixed-lazy-sentinel></div></div>
      <div class="home-secondary-panel home-pro-bonds-panel" data-home-secondary-panel="bonds"><div class="home-pro-path-card"><span aria-hidden="true">↗</span><div><strong>مسیر حرفه‌ای</strong><p>بازده تا سررسید (YTM) ثابت. مناسب سرمایه‌گذاران باتجربه.</p></div></div><div class="home-row-group home-pro-bonds-list" data-home-pro-bonds-list>${(homeData.professionalBonds || []).map((item, index) => `<article class="home-discovery-row home-pro-bond-row" data-lazy-pro-bond-row data-pro-return="${item.ytm}" data-pro-maturity="${item.remainingDays}" data-pro-liquidity="${(homeData.professionalBonds || []).length - index}" hidden><div><div class="home-pro-bond-title"><strong>${item.name}</strong><span title="${item.fullName || item.issuer}">${item.fullName || item.issuer}</span></div><small>${item.remainingDays} مانده · ${item.maturityDate}</small></div><div class="home-pro-bond-decision"><span><small>قیمت</small><b>${item.price}</b></span><span><small>YTM</small><b>${item.ytm}</b></span><button type="button">خرید</button></div></article>`).join("")}</div><div class="home-pro-lazy-sentinel" data-pro-lazy-sentinel></div><div class="home-info-note home-pro-info-note">بازده تا سررسید بر اساس قیمت نمونه محاسبه شده و تضمین‌شده نیست.</div></div>
    </div>`;
    const metalMetricOptions = [
      ["dailyReturn", "بازده روز"],
      ["tradeValue", "ارزش معاملات"],
      ["cashFlow", "ورود نقدینگی"],
      ["bubble", "حباب"],
      ["yearlyReturn", "بازدهی سالانه"],
      ["fundSize", "اندازه صندوق"]
    ];
    const metalSortOptions = [
      ["tradeValue", "ارزش معاملات"],
      ["dailyReturn", "بازده روزانه"],
      ["cashFlow", "ورود نقدینگی"],
      ["yearlyReturn", "بازدهی سالانه"]
    ];
    const metalSortAttrs = item => `data-sort-trade-value="${item.tradeValue || ""}" data-sort-daily-return="${item.dailyReturn || ""}" data-sort-cash-flow="${item.cashFlow || ""}" data-sort-yearly-return="${item.yearlyReturn || ""}"`;
    const renderMetalSortTags = metalType => `<div class="home-fixed-sort-tags home-metal-sort-tags is-active" role="toolbar" aria-label="مرتب‌سازی صندوق‌های ${metalType === "gold" ? "طلا" : "نقره"}" data-home-metal-sort-tags="${metalType}">${metalSortOptions.map(([key, label], index) => `<button class="${index === 0 ? "is-active" : ""}" type="button" data-home-metal-sort="${key}" data-home-metal-sort-target="${metalType}">${label}</button>`).join("")}<button class="home-fixed-sort-add" type="button" data-home-metal-add-filter>+ افزودن فیلتر</button></div>`;
    const goldFieldsMenu = `<div class="home-card-fields"><button type="button" class="home-card-fields__button" data-home-gold-fields-toggle aria-expanded="false">اطلاعات کارت‌ها</button><div class="home-card-fields__menu" data-home-gold-fields-menu hidden>${metalMetricOptions.map(([key, label], index) => `<label><input type="checkbox" data-home-gold-field="${key}" ${index < 3 ? "checked" : ""} ${key === "dailyReturn" ? "disabled" : ""}> ${label}</label>`).join("")}</div></div>`;
    const renderMetalCards = (items, metalType) => `<div class="watchlist-preview-grid home-etf-card-grid home-metal-grid" data-home-metal-card-grid="${metalType}">${items.slice(0, 3).map((item, index) => `<article class="watchlist-preview-card home-etf-card home-fixed-income-card home-metal-card home-metal-card--${metalType} ${item.symbol === "ریتون" ? "is-featured" : ""}" data-rank="${index + 1}" ${metalSortAttrs(item)}><div><small class="home-etf-type">${item.type}</small><strong class="symbol-with-status">${item.symbol}${marketStatusDot(false)}</strong><small>${item.name}</small></div><div class="home-fixed-income-card__metrics home-metal-card__metrics">${metalMetricOptions.map(([key, label], metricIndex) => `<span data-home-metal-type="${metalType}" data-home-metal-metric="${key}" ${metricIndex < 3 ? "" : "hidden"}><small>${label}</small><b class="${key === "dailyReturn" || key === "cashFlow" || key === "yearlyReturn" ? item.tone : ""}">${item[key]}</b></span>`).join("")}</div></article>`).join("")}</div>`;
    const renderMetalRows = (items, metalType, sortable = true) => `<div class="home-metal-list home-metal-list--${metalType}" ${sortable ? `data-home-metal-list="${metalType}"` : ""}>${items.map(item => `<a class="home-metal-row" href="${stockHref(item.symbol)}" ${sortable ? metalSortAttrs(item) : ""}><div><strong class="symbol-with-status">${item.symbol}${marketStatusDot(false)}</strong><small>${item.name}</small></div><div class="home-metal-row__metrics"><span><small>ارزش معاملات</small><b>${item.tradeValue}</b></span><span><small>بازده روز</small><b class="${item.tone}">${item.dailyReturn}</b></span></div></a>`).join("")}</div>`;
    const renderOppositeMetalList = (items, metalType, title) => `<section class="home-metal-opposite"><div class="home-section-heading"><h2>${title}</h2></div>${renderMetalRows(items.slice(0, 3), metalType, false)}</section>`;
    const goldFunds = data.goldFunds || [];
    const silverFunds = data.silverFunds || [];
    const metalsPanel = `<div class="home-tab-panel ${selectedTab === "metals" ? "is-active" : ""}" data-home-panel="metals">
      <div class="home-secondary-tabs"><button class="is-active" data-home-secondary="gold" type="button">طلا</button><button data-home-secondary="silver" type="button">نقره</button></div>
      <div class="home-secondary-panel is-active" data-home-secondary-panel="gold">${renderMetalSortTags("gold")}<div class="home-section-heading"><h2>صندوق‌های طلای قابل معامله</h2>${goldFieldsMenu}</div>${renderMetalCards(goldFunds, "gold")}${renderOppositeMetalList(silverFunds, "silver", "برترین صندوق‌های نقره")}<div class="home-section-heading"><h2>سایر صندوق‌های طلا</h2></div>${renderMetalRows(goldFunds.slice(3), "gold")}</div>
      <div class="home-secondary-panel" data-home-secondary-panel="silver">${renderMetalSortTags("silver")}<div class="home-section-heading"><h2>صندوق‌های نقره قابل معامله</h2></div>${renderMetalCards(silverFunds, "silver")}${renderOppositeMetalList(goldFunds, "gold", "برترین صندوق‌های طلا")}<div class="home-section-heading"><h2>سایر صندوق‌های نقره</h2></div>${renderMetalRows(silverFunds.slice(3), "silver")}</div>
    </div>`;
    const homeHeaderRow = `<div class="market-header-top-row market-header-top-row--home"><label class="market-header-search" aria-label="جستجو"><img class="market-header-search-logo" src="./assets/app-logo.png" alt="" aria-hidden="true"><input type="search" readonly data-home-search-open placeholder="جستجوی نماد، صندوق و اوراق..."></label><button class="market-header-icon" type="button" aria-label="پروفایل"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="3.2"/><path d="M5.5 19c1.2-3.6 3.4-5.4 6.5-5.4s5.3 1.8 6.5 5.4"/></svg></button></div>`;
    shell(`<div class="home-pull-search" id="homePullSearch"><button type="button" data-home-search-open>⌕ جستجو در بازار</button></div><div class="home-page">${marketPanel}${fixedPanel}${metalsPanel}</div>${searchModal}`,
      { title: "بازار", back: false, active: "home", headerRow: homeHeaderRow, headerExtra: homeTabs });
  }

  function renderSearch() {
    shell(`<div class="search-field"><input id="assetSearch" type="search" placeholder="نام شرکت یا نماد"></div>
      ${section("جستجوهای اخیر")}<div class="button-row"><a class="secondary-button" href="${stockHref("فولاد")}">فولاد</a><a class="secondary-button" href="${stockHref("فملی")}">فملی</a></div>
      ${section("نمادهای پرطرفدار", '<span>بورس تهران</span>')}<div id="assetResults">${assetsList()}</div>
      ${section("حالت‌های بازار")}<div class="metric-grid">${metric("بازار", "بسته", "negative")}${metric("داده بازار", "متصل", "positive")}${metric("نماد متوقف", "نمونه فعال", "warning-text")}${metric("دامنه نوسان", "±3%")}</div>`,
      { title: "جستجو", back: false, active: "search" });
  }

  function renderWatchlist() {
    shell(`<section class="hero-block"><p class="hero-eyebrow">دیده‌بان شخصی</p><h2>نمادهای ذخیره‌شده</h2><p>قیمت، بازده و وضعیت هشدارهای بازار را پیگیری کنید.</p></section>
      ${assetsList()}
      ${section("حالت خالی")}<div class="empty-state"><b>دیده‌بان دوم خالی است</b><p>از صفحه جستجو نمادهای جدید را به این فهرست اضافه کنید.</p>${button("search.html", "جستجوی نماد")}</div>`,
      { title: "دیده‌بان", back: false, active: "search" });
  }

  function renderPortfolio() {
    const reportAction = '<a class="btn btn-sm btn-secondary portfolio-report-link" href="trade-report.html">گزارش خرید و فروش</a>';
    shell(`<section class="portfolio-overview"><div><span>ارزش کل دارایی</span><h2>${data.portfolio.total}</h2><p>ارزش تخمینی بر اساس آخرین داده نمونه بازار</p></div>${reportAction}</section>
      <div class="metric-grid portfolio-metrics">${metric("وجه نقد", data.portfolio.cash)}${metric("قدرت خرید", data.portfolio.buyingPower)}${metric("بازده امروز", data.portfolio.daily, "negative")}${metric("بازده کل", data.portfolio.totalProfit, "positive")}</div>
      ${section("ترکیب دارایی")} ${renderAllocation()}
      ${section("دارایی‌ها")}<div class="list holding-list">${data.portfolio.holdings.map(item => { const detail = assetBySymbol(item.symbol); return `<a class="holding-row" href="holding-detail.html?symbol=${encodeURIComponent(item.symbol)}"><div><strong>${item.symbol}</strong><small>${detail.name} · ${item.quantity} سهم</small></div><div><b>${item.value}</b><span class="${item.tone}">${item.pnl}</span></div></a>`; }).join("")}</div>
      <div id="watchlists">${section("دیده‌بان‌ها", '<span>۴ فهرست</span>')}<div class="watchlist-card-grid">${(data.watchlists || []).map((watchlist, index) => `<article class="watchlist-card"><div class="watchlist-card-head"><div><h3>${watchlist.name}</h3><span>${watchlist.symbols.length} نماد · ${watchlist.updatedAt}</span></div><b class="${watchlist.performance.startsWith("-") ? "negative" : "positive"}">${watchlist.performance}</b></div><div class="watchlist-symbols">${watchlist.symbols.slice(0, 3).map(item => `<span>${item}</span>`).join("")}</div><button class="btn btn-sm btn-secondary" type="button" data-watchlist-index="${index}">نمایش</button></article>`).join("")}</div></div>
      ${renderWatchlistSheet()}`,
      { title: "پرتفوی", back: false, active: "portfolio" });
  }

  function renderMarket() {
    const fixedFunds = data.fixedIncomeFunds || [];
    const bonds = data.professionalBonds || [];
    const goldFunds = data.goldFunds || [];
    const silverFunds = data.silverFunds || [];
    const fixedMetric = (label, value, metricKey, tone = "") => `<div class="fixed-fund-metric ${tone}" data-metric="${metricKey}"><dt>${label}</dt><dd>${value}</dd></div>`;
    const fixedCards = fixedFunds.map(item => `<article class="fixed-fund-card market-feature-card market-feature-card--green" data-sort-trade="${item.tradeValue}" data-sort-daily="${item.dailyReturn}" data-sort-cash="${item.cashFlow}" data-sort-yearly="${item.yearlyReturn}" data-sort-size="${item.fundSize}"><div class="fixed-fund-card__head"><span class="market-rank">${item.rank}</span><strong>${item.symbol}</strong></div><small>${item.name}</small><dl class="fixed-fund-card__metrics">${fixedMetric("بازده روز", item.dailyReturn, "dailyReturn", "positive")}${fixedMetric("ورود/خروج پول", item.cashFlow, "cashFlow", "positive")}${fixedMetric("ارزش معاملات", item.tradeValue, "tradeValue")}${fixedMetric("بازدهی سالانه", item.yearlyReturn, "yearlyReturn", "positive")}${fixedMetric("اندازه صندوق", item.fundSize, "fundSize")}</dl><button type="button" class="market-buy-button market-buy-button--green" data-market-buy>خرید</button></article>`).join("");
    const fixedRows = fixedFunds.map(item => `<article class="fixed-fund-row market-fund-row" data-sort-trade="${item.tradeValue}" data-sort-daily="${item.dailyReturn}" data-sort-cash="${item.cashFlow}" data-sort-yearly="${item.yearlyReturn}" data-sort-size="${item.fundSize}"><button type="button" class="market-buy-pill market-buy-pill--green" data-market-buy>خرید</button><a class="fixed-fund-row__body" href="${item.detailUrl}"><div><strong>${item.symbol}</strong><small>${item.type}</small></div><div class="fixed-fund-row__metrics"><span class="positive">${item.dailyReturn}<i>بازده روز</i></span><span class="positive">${item.cashFlow}<i>ورود/خروج پول</i></span><span>${item.tradeValue}<i>ارزش معاملات</i></span></div></a><span class="market-avatar">${item.symbol.slice(0, 1)}</span></article>`).join("");
    const bondRows = bonds.map(item => `<article class="market-bond-row"><button type="button" class="market-buy-pill market-buy-pill--blue" data-market-buy>خرید</button><div class="market-bond-row__metrics"><span><i>قیمت</i><b>${item.price}</b></span><span><i>YTM</i><b class="market-bond-ytm">${item.ytm}</b></span></div><div class="market-bond-row__body"><strong>${item.symbol}</strong><small>${item.remaining} · ${item.maturity}</small></div><span class="market-chip market-chip--blue">${item.type}</span></article>`).join("");
    const goldCards = goldFunds.slice(0, 2).map(item => renderMarketFeatureCard(item, { cardClass: "market-feature-card--gold", subtitle: "صندوق طلا", buttonClass: "market-buy-button--gold" })).join("");
    const goldRows = goldFunds.map(item => renderMarketFundRow(item, { rowClass: "market-fund-row--gold", subtitle: "صندوق طلا", buttonClass: "market-buy-pill--silver", avatarClass: "market-avatar--gold" })).join("");
    const silverCards = silverFunds.slice(0, 2).map(item => renderMarketFeatureCard(item, { cardClass: "market-feature-card--silver", buttonClass: "market-buy-button--silver" })).join("");
    const silverRows = silverFunds.map(item => renderMarketFundRow(item, { rowClass: "market-fund-row--silver", buttonClass: "market-buy-pill--silver" })).join("");
    const marketHeaderRow = `<div class="market-header-top-row"><button class="market-header-icon" type="button" aria-label="پروفایل"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="3.2"/><path d="M5.5 19c1.2-3.6 3.4-5.4 6.5-5.4s5.3 1.8 6.5 5.4"/></svg></button><label class="market-header-search" aria-label="جستجو"><span aria-hidden="true">⌕</span><input type="search" readonly data-market-search placeholder="جستجوی نماد"></label><button class="market-header-icon market-header-icon--market" type="button" aria-label="ابزار بازار"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 16V8"/><path d="M12 18V6"/><path d="M17 15V9"/><circle cx="7" cy="8" r="1.7"/><circle cx="12" cy="6" r="1.7"/><circle cx="17" cy="9" r="1.7"/></svg></button></div>`;
    const marketHeader = `<div class="market-header-controls"><div class="market-main-tabs" role="tablist"><button class="is-active" type="button" data-market-tab="stocks">بورس</button><button type="button" data-market-tab="fixed">درآمد ثابت</button><button type="button" data-market-tab="metals">طلا/نقره</button></div></div>`;
    shell(`<section class="market-intro"><div><span>بازار سرمایه ایران</span><h2>نمای کلی بازار</h2><p>داده‌های نمونه · به‌روزرسانی ۱۲:۳۰</p></div>${badge("باز", "positive")}</section>
      <div class="market-tab-panel is-active" data-market-panel="stocks">${section("شاخص‌های بازار")}${renderIndices()}<div id="stocks">${section("نمادهای داغ امروز", '<a href="search.html">جستجوی نماد</a>')}<div class="list">${(data.hotSymbols || []).map(item => renderCompactAsset(item.symbol, `ارزش ${item.value}`, { statusDot: true })).join("")}</div></div>${section("همه نمادها")}<div class="list">${data.assets.map(item => renderCompactAsset(item.symbol, "", { statusDot: true })).join("")}</div></div>
      <div class="market-tab-panel" data-market-panel="fixed"><div class="market-inner-tabs market-inner-tabs--soft"><button class="is-active" type="button" data-market-inner="fixed-funds">صندوق‌ها</button><button type="button" data-market-inner="fixed-pro"><span class="market-pro-badge">PRO</span> اوراق حرفه‌ای</button></div><div class="market-inner-panel is-active" data-market-inner-panel="fixed-funds"><div class="fixed-income-sort-chips market-filter-row"><button class="is-active" type="button" data-fixed-sort="trade">ارزش معاملات</button><button type="button" data-fixed-sort="daily">بازده روز</button><button type="button" data-fixed-sort="cash">ورود/خروج پول</button><button type="button" data-fixed-sort="yearly">بازدهی سالانه</button><button type="button" data-fixed-sort="size">اندازه صندوق</button></div><div class="fund-section-header"><h3>صندوق‌های درآمد ثابت</h3><div class="fund-metric-toggle"><button type="button" class="fund-metric-toggle__button" data-fund-metric-toggle>نمایش اطلاعات</button><div class="fund-metric-dropdown" data-fund-metric-dropdown hidden><label><input type="checkbox" data-fund-metric-option="dailyReturn" checked> بازده روز</label><label><input type="checkbox" data-fund-metric-option="cashFlow" checked> ورود/خروج پول</label><label><input type="checkbox" data-fund-metric-option="tradeValue" checked> ارزش معاملات</label><label><input type="checkbox" data-fund-metric-option="yearlyReturn"> بازدهی سالانه</label><label><input type="checkbox" data-fund-metric-option="fundSize"> اندازه صندوق</label></div></div></div><div class="fund-card-carousel market-card-carousel" data-fixed-cards>${fixedCards}</div><div class="fund-insight-card market-insight market-insight--green">پاسارگاد امروز بین صندوق‌های درآمد ثابت، نقدشوندگی بالاتری نشان داده است. <a href="stock-detail.html?symbol=پاسارگاد">مشاهده جزئیات</a></div><div class="market-section-head"><h3>لیست کامل صندوق‌های درآمد ثابت</h3><a href="#">مشاهده همه</a></div><div class="fixed-fund-list market-rows market-rows--flat" data-fixed-list>${fixedRows}</div><button type="button" class="pro-bonds-banner" data-market-inner-back="fixed-pro"><span class="market-pro-badge">PRO</span><strong>اوراق درآمد ثابت حرفه‌ای</strong><small>بازده تا سررسید ثابت، مناسب سرمایه‌گذاران باتجربه.</small><b>مشاهده اوراق</b></button></div><div class="market-inner-panel" data-market-inner-panel="fixed-pro"><div class="market-info-box market-info-box--blue"><span class="market-info-icon">i</span><div><strong>مسیر حرفه‌ای</strong><p>بازده تا سررسید (YTM) ثابت، مناسب سرمایه‌گذاران باتجربه.</p></div></div><div class="market-filter-row"><button class="is-active" type="button">بالاترین بازده</button><button type="button">سررسید کوتاه</button><button type="button">نقدشونده‌ترین</button><button type="button">اخزا</button></div><div class="market-rows market-rows--bonds">${bondRows}</div><button type="button" class="market-back-switch" data-market-inner-back=\"fixed-funds\">← بازگشت به صندوق‌ها</button></div></div>
      <div class="market-tab-panel" data-market-panel="metals"><div class="market-inner-tabs market-inner-tabs--soft market-inner-tabs--gold"><button class="is-active" type="button" data-market-inner="gold">طلا <span class="market-pro-badge market-pro-badge--gold">1</span></button><button type="button" data-market-inner="silver">نقره <span class="market-pro-badge market-pro-badge--silver">2</span></button></div><div class="market-inner-panel is-active" data-market-inner-panel="gold"><div class="market-filter-row"><button class="is-active" type="button">ارزش معاملات</button><button type="button">بازده روزانه</button><button type="button">ورود نقدینگی</button><button type="button">کمترین حباب</button></div><div class="market-meta-strip"><small>برترین: <b class="market-gold-text">ریتون</b></small><small>7 صندوق طلا</small><button type="button" class="market-summary-chip market-summary-chip--gold">شاخص‌ها <b>3</b></button></div><div class="market-card-carousel">${goldCards}</div><div class="market-section-box market-section-box--silver"><div class="market-section-head"><h3>صندوق‌های نقره</h3><a href=\"#\">مشاهده همه ←</a></div><div class="market-rows market-rows--flat">${silverRows}</div></div><div class="market-section-head"><h3>صندوق‌های طلا</h3><a href=\"#\">مشاهده همه</a></div><article class="market-preview-card market-preview-card--gold"><button type=\"button\" class=\"market-buy-pill market-buy-pill--gold\" data-market-buy>خرید</button><div><strong>ریتون</strong><small>صندوق طلا</small></div><div><b class=\"positive\">+0.82%</b><span>1.8T · ↗+210B</span></div><span class=\"market-avatar market-avatar--gold\">ری</span></article></div><div class="market-inner-panel" data-market-inner-panel="silver"><div class="market-filter-row"><button class="is-active" type="button">ارزش معاملات</button><button type="button">بازده روزانه</button><button type="button">ورود نقدینگی</button><button type="button">کمترین حباب</button></div><div class="market-meta-strip"><small>برترین: <b class="market-silver-text">تقرابی</b></small><small>7 صندوق نقره</small><button type="button" class="market-summary-chip market-summary-chip--silver">شاخص‌ها <b>3</b></button></div><div class="market-card-carousel">${silverCards}</div><div class="market-section-box market-section-box--gold"><div class="market-section-head"><h3>صندوق‌های طلا</h3><a href=\"#\">مشاهده همه ←</a></div><div class="market-rows market-rows--flat">${goldRows}</div></div><div class="market-section-head"><h3>صندوق‌های نقره</h3><a href=\"#\">مشاهده همه</a></div><article class="market-preview-card market-preview-card--silver"><button type=\"button\" class=\"market-buy-pill market-buy-pill--silver\" data-market-buy>خرید</button><div><strong>تقرابی</strong><small>صندوق نقره</small></div><div><b class=\"positive\">+0.42%</b><span>248B · ↗+28B</span></div><span class=\"market-avatar\">نق</span></article></div></div>`,
      { title: "بازار", back: false, active: "home", headerRow: marketHeaderRow, headerExtra: marketHeader });
  }

  function renderFixedIncome() {
    const funds = data.fixedIncomeFunds || [];
    const rows = funds.map(item => `<a class="fund-row etf-row fixed-income-page-row" href="${item.detailUrl || stockHref(item.symbol)}" data-fixed-income-row data-symbol="${item.symbol}" data-name="${item.name}" data-trade="${item.tradeValue}" data-return="${item.dailyReturn}" data-size="${item.fundSize}"><div><strong class="symbol-with-status">${item.symbol}${marketStatusDot(false)}</strong><small>${item.name}</small></div><div><b>${item.tradeValue}</b><span class="${item.tone}">${item.dailyReturn}</span></div></a>`).join("");
    shell(`<section class="hero-block fixed-income-hero"><p class="hero-eyebrow">درآمد ثابت قابل معامله</p><h2>همه صندوق‌های درآمد ثابت بازار</h2><p>لیست نمونه صندوق‌های درآمد ثابت قابل معامله، همراه با ارزش معاملات، بازده روز و اندازه صندوق.</p></section>
      <div class="fixed-income-tools">
        <div class="search-field"><input id="fixedIncomeSearch" type="search" placeholder="جستجوی نام یا نماد صندوق"></div>
        <div class="market-filter-row fixed-income-sort-row"><button class="is-active" type="button" data-fixed-income-sort="trade">ارزش معاملات</button><button type="button" data-fixed-income-sort="return">بازده روز</button><button type="button" data-fixed-income-sort="size">اندازه صندوق</button></div>
      </div>
      <div class="home-fixed-income-insight fixed-income-page-insight"><span aria-hidden="true">↗</span><p>پاسارگاد با <b>1.4T</b> ارزش معاملات، نقدشونده‌ترین صندوق درآمد ثابت بازار است.</p></div>
      <div class="list fixed-income-page-list" id="fixedIncomeList">${rows}</div>`,
      { title: "صندوق‌های درآمد ثابت", active: "home" });
  }

  function renderOrders() {
    const orders = data.ordersPage || [];
    shell(`<section class="orders-page"><header class="orders-header"><h2>سفارش‌ها</h2></header><div class="orders-tabs" role="tablist"><button type="button" data-orders-tab="open">باز <span>3</span></button><button type="button" data-orders-tab="today">امروز <span>3</span></button><button type="button" class="is-active" data-orders-tab="history">تاریخچه</button></div><div class="orders-filters" role="tablist"><button type="button" class="is-active" data-orders-filter="all">همه</button><button type="button" data-orders-filter="خرید">خرید</button><button type="button" data-orders-filter="فروش">فروش</button></div><section class="orders-card" id="ordersList">${orders.map(renderOrderHistoryRow).join('')}</section></section>`,
      { title: "سفارش‌ها", back: false, active: "orders" });
  }

  function renderTradeReport() {
    shell(`<section class="report-intro"><div><span>گزارش معاملات</span><h2>خرید و فروش‌های اخیر</h2><p>سوابق نمونه سفارش‌های ثبت‌شده</p></div><a class="btn btn-sm btn-secondary" href="portfolio.html">پرتفوی</a></section>
      <div class="report-filters" role="tablist"><button class="is-active" data-report-filter="all">همه</button><button data-report-filter="خرید">خرید</button><button data-report-filter="فروش">فروش</button><button data-report-filter="انجام شده">انجام شده</button><button data-report-filter="رد شده">رد شده</button></div>
      <div class="list report-list" id="reportList">${(data.tradeReports || []).map(renderTradeReportRow).join("")}</div>`,
      { title: "گزارش خرید و فروش" });
  }

  function renderHolding() {
    shell(`<section class="hero-block"><p class="hero-eyebrow">دارایی پرتفوی</p><h2>${symbol}</h2><p>${asset.name} · بازار اول بورس</p></section>
      <div class="metric-grid">${metric("تعداد سهام", "1,250")}${metric("میانگین خرید", `${formatNumber(asset.price - asset.changeAmount)} ریال`)}${metric("قیمت فعلی", `${formatNumber(asset.price)} ریال`)}${metric("بازده امروز", `${asset.changePercent > 0 ? "+" : ""}${asset.changePercent}%`, assetTone)}</div>
      ${section("خلاصه موقعیت")}<div class="card"><div class="metric-grid">${metric("ارزش دارایی", "9,275,000 ریال", "", true)}${metric("سود/زیان", "700,000- ریال", "negative", true)}</div></div>
      <div class="button-row">${button(`trade-ticket.html?symbol=${encodeURIComponent(symbol)}&side=buy`, "خرید بیشتر")}${button(`trade-ticket.html?symbol=${encodeURIComponent(symbol)}&side=sell`, "فروش", "danger-button")}</div>
      <div class="button-row single">${button(stockHref(symbol), "مشاهده جزئیات سهم", "secondary-button")}</div>
      ${section("اطلاعات بازار")}<div class="metric-grid">${metric("وضعیت نماد", "مجاز")}${metric("دامنه نوسان", "±3%")}${metric("۵ مظنه", "در دسترس")}${metric("عمق بازار", "داده نمونه")}</div>`,
      { title: "جزئیات دارایی" });
  }

  function renderTradeTicket() {
    const isSell = side === "sell";
    shell(`<section class="hero-block"><p class="hero-eyebrow">${isSell ? "فروش دارایی" : "خرید سهم"}</p><h2>${isSell ? "فروش" : "خرید"} ${symbol}</h2><p>سفارش آزمایشی برای بازار بورس تهران</p></section>
      <div class="segmented"><button data-side="buy" class="${isSell ? "" : "is-active"}">خرید</button><button data-side="sell" class="${isSell ? "is-active" : ""}">فروش</button></div>
      <form class="card form-stack" data-navigate="order-review.html">
        <div class="field"><label>نماد</label><input readonly value="${symbol}"></div>
        <div class="field"><label>نوع سفارش</label><select><option>سفارش محدود</option><option>سفارش بازار</option><option>حد ضرر - نمونه</option></select></div>
        <div class="metric-grid">${metric("قیمت", `${formatNumber(asset.price)} ریال`, assetTone)}${metric("قدرت خرید", data.portfolio.buyingPower)}${metric("کارمزد تخمینی", "10,400 ریال")}${metric("اعتبار سفارش", "امروز")}</div>
        <div class="field"><label>تعداد</label><input id="quantityInput" value="1,000" inputmode="numeric"></div>
        <div class="field"><label>قیمت سفارش</label><input value="${formatNumber(asset.price)}" inputmode="numeric"></div>
        <input type="hidden" name="symbol" value="${symbol}"><input type="hidden" name="side" value="${side}">
        <div class="page-action-bar"><button class="primary-button" type="submit">بررسی سفارش</button></div>
      </form>
      <div class="card warning"><strong class="card-title">بازار بسته است</strong><p class="tiny muted">سفارش برای جلسه معاملاتی بعدی ارسال می‌شود. دامنه نوسان و محدودیت نماد پیش از ثبت نهایی بررسی خواهد شد.</p><a class="tiny negative" href="recovery.html?type=market-closed">مشاهده وضعیت بازار بسته</a></div>
      <a class="tiny negative" href="recovery.html?type=insufficient-buying-power">مشاهده حالت قدرت خرید ناکافی</a>`,
      { title: "ثبت سفارش" });
  }

  function renderOrderReview() {
    shell(`<section class="hero-block"><p class="hero-eyebrow">مرحله نهایی</p><h2>بررسی سفارش ${symbol}</h2><p>پیش از ثبت، جزئیات و افشای ریسک را بررسی کنید.</p></section>
      <div class="card"><div class="metric-grid">${metric("سمت سفارش", side === "sell" ? "فروش" : "خرید")}${metric("نوع سفارش", "محدود")}${metric("تعداد", "1,000")}${metric("قیمت", `${formatNumber(asset.price)} ریال`, assetTone)}${metric("ارزش تخمینی", `${formatNumber(asset.price * 1000)} ریال`, "", true)}${metric("کارمزد", "10,400 ریال")}</div></div>
      <div class="card warning"><strong class="card-title">افشای ریسک و محدودیت بازار</strong><p class="tiny muted">بازار بسته است. سفارش ممکن است بخشی انجام شود، رد شود یا به دلیل دامنه نوسان در صف باقی بماند. تسویه توسط کارگزاری و شرکت سپرده‌گذاری شبیه‌سازی می‌شود.</p></div>
      <div class="page-action-bar page-action-bar--stacked"><div class="button-row single">${button(`order-status.html?id=ORD-1403-8421&symbol=${encodeURIComponent(symbol)}&side=${side}`, "ثبت سفارش")}${button(`trade-ticket.html?symbol=${encodeURIComponent(symbol)}&side=${side}`, "ویرایش سفارش", "secondary-button")}</div></div>`,
      { title: "بررسی سفارش" });
  }

  function renderOrderStatus() {
    const status = params.get("status") || "pending";
    const rejected = status === "rejected";
    shell(`<section class="hero-block"><p class="hero-eyebrow">شناسه ORD-1403-8421</p><h2>${rejected ? "سفارش رد شد" : "سفارش در انتظار اجرا"}</h2><p>${side === "sell" ? "فروش" : "خرید"} ${symbol} · سفارش محدود · 1,000 سهم</p></section>
      <div class="card ${rejected ? "danger" : "accent"}"><div class="section-title"><h2>وضعیت فعلی</h2>${badge(rejected ? "رد شده" : "در انتظار", rejected ? "negative" : "warning")}</div><p class="tiny muted">${side === "sell" ? "فروش" : "خرید"} ${symbol} · ${asset.name} · قیمت ${formatNumber(asset.price)} ریال</p><p class="tiny muted">${rejected ? "سفارش به دلیل محدودیت حساب توسط سامانه کارگزاری رد شد." : "سفارش ثبت شده و برای جلسه معاملاتی بعدی آماده تطبیق است."}</p></div>
      ${section("خط زمانی سفارش")}<div class="card timeline"><div class="timeline-item is-done"><strong>ثبت شده</strong><span>امروز · 13:42</span></div><div class="timeline-item ${rejected ? "" : "is-done"}"><strong>در انتظار</strong><span>بررسی قدرت خرید و محدودیت قیمت</span></div><div class="timeline-item"><strong>انجام شده / بخشی انجام شده</strong><span>قیمت اجرای نهایی پس از تطبیق نمایش داده می‌شود.</span></div></div>
      <div class="page-action-bar page-action-bar--stacked"><div class="button-row">${button("portfolio.html", "مشاهده پرتفوی")}${button("support.html", "پشتیبانی", "secondary-button")}</div>
      <div class="button-row single">${button("recovery.html?type=order-rejected", "مشاهده بازیابی سفارش رد شده", "secondary-button")}</div></div>`,
      { title: "وضعیت سفارش" });
  }

  function renderBanking() {
    shell(`<section class="hero-block"><p class="hero-eyebrow">وجه نقد و بانک</p><h2>${data.portfolio.cash}</h2><p>موجودی قابل برداشت و قدرت خرید حساب کارگزاری.</p></section>
      <div class="metric-grid">${metric("قدرت خرید", data.portfolio.buyingPower, "", true)}${metric("در انتظار تسویه", "3,200,000 ریال")}</div>
      <div class="button-row">${button("deposit.html", "واریز")}${button("withdraw.html", "برداشت", "secondary-button")}</div>
      ${section("حساب‌های بانکی متصل")}<div class="list">${data.banks.map(bank => row(bank.name, `${bank.account} · شبا ${bank.sheba}`, bank.status, "#", bank.tone)).join("")}</div>
      ${section("وضعیت اتصال")}<div class="integration-grid"><div class="integration"><span>درگاه بانکی</span>${badge("متصل", "positive")}</div><div class="integration"><span>ریل پرداخت و تسویه</span>${badge("در حال پردازش", "warning")}</div><div class="integration"><span>حساب کارگزاری</span>${badge("فعال", "positive")}</div></div>
      <div class="button-row single">${button("recovery.html?type=bank-failure", "نمونه اتصال بانک ناموفق", "secondary-button")}</div>`,
      { title: "بانک و وجه نقد", back: false, active: "account" });
  }

  function renderTransfer(kind) {
    const isDeposit = kind === "deposit";
    shell(`<section class="hero-block"><p class="hero-eyebrow">${isDeposit ? "افزایش قدرت خرید" : "انتقال وجه به بانک"}</p><h2>${isDeposit ? "واریز وجه" : "برداشت وجه"}</h2><p>${isDeposit ? "انتقال از حساب بانکی به حساب کارگزاری" : "برداشت موجودی قابل تسویه به شماره شبا"}</p></section>
      <form class="card form-stack" id="transferForm">
        <div class="field"><label>${isDeposit ? "بانک مبدأ" : "بانک مقصد"}</label><select><option>بانک پاسارگاد · •••• 4821</option><option>بانک ملت · •••• 1934</option></select></div>
        <div class="field"><label>مبلغ</label><input required value="10,000,000" inputmode="numeric"></div>
        <div class="field"><label>شماره شبا</label><input readonly value="IR•• 5022"></div>
        <button class="primary-button" type="submit">تأیید ${isDeposit ? "واریز" : "برداشت"}</button>
      </form>
      <div class="card soft" id="transferState"><strong class="card-title">آماده ثبت</strong><p class="tiny muted">پس از تأیید، وضعیت درگاه بانکی و ریل انتقال به صورت آزمایشی نمایش داده می‌شود.</p></div>
      <div class="button-row single">${button("recovery.html?type=transfer-failure", "مشاهده شکست تراکنش", "secondary-button")}</div>`,
      { title: isDeposit ? "واریز وجه" : "برداشت وجه" });
  }

  function renderAccount() {
    shell(`<section class="hero-block"><p class="hero-eyebrow">حساب کاربری</p><h2>کاربر آزمایشی</h2><p>کد ملی ۰۰۱••••۱۲۳ · کد بورسی FOL12345</p></section>
      <div class="card accent"><div class="section-title"><h2>وضعیت حساب</h2>${badge("فعال", "positive")}</div><div class="metric-grid">${metric("احراز سجام", "تأیید شده", "positive")}${metric("حساب کارگزاری", "فعال", "positive")}${metric("محدودیت معامله", "ندارد")}${metric("کد بورسی", "FOL12345")}</div></div>
      ${section("مدیریت حساب")}<div class="list">${row("امنیت و ورود", "رمز، OTP و دستگاه‌های فعال", "", "settings.html")}${row("اسناد و گزارش‌ها", "صورت‌حساب، مالیات و قراردادها", "", "settings.html")}${row("حساب‌ها و شماره شبا", "بانک‌های متصل و برداشت", "", "banking.html")}${row("تنظیمات برنامه", "پوسته، رنگ و اعلان‌ها", "", "settings.html")}${row("مرکز پشتیبانی", "راهنما و تیکت‌ها", "", "support.html")}</div>
      ${section("پایش و انطباق")}<div class="integration-grid"><div class="integration"><span>پایش تقلب و انطباق</span>${badge("فعال", "positive")}</div><div class="integration"><span>سامانه مالیات و صورت‌حساب</span>${badge("متصل", "positive")}</div></div>
      <div class="page-action-bar"><div class="button-row single"><a class="danger-button" href="public-entry.html">خروج از حساب</a></div></div>`,
      { title: "حساب کاربری", back: false, active: "account" });
  }

  function renderSettings() {
    shell(`<section class="hero-block"><p class="hero-eyebrow">ظاهر و ترجیحات</p><h2>تنظیمات برنامه</h2><p>انتخاب پوسته و رنگ اصلی فقط روی صفحات جدید اعمال می‌شود و صفحه قفل‌شده فولاد را بازطراحی نمی‌کند.</p></section>
      ${section("حالت پوسته")}<div class="setting-options" id="themeOptions"><button class="setting-option" data-theme-value="system"><span>سیستم</span>${badge("پیشنهادی")}</button><button class="setting-option" data-theme-value="light"><span>روشن</span><span>☀</span></button><button class="setting-option" data-theme-value="dark"><span>تاریک</span><span>◐</span></button></div>
      ${section("رنگ اصلی برنامه")}<div class="setting-options" id="accentOptions"><button class="setting-option" data-accent-value="green"><span>سبز آی پاسارگاد</span><i class="color-dot" data-color="#00B806"></i></button><button class="setting-option" data-accent-value="blue"><span>آبی اطلاعاتی</span><i class="color-dot" data-color="#1570EF"></i></button><button class="setting-option" data-accent-value="amber"><span>کهربایی هشدار</span><i class="color-dot" data-color="#F79009"></i></button></div>
      ${section("ترجیحات کاربر")}<div class="list">${row("زبان", "رابط فارسی و راست‌به‌چپ", "فارسی", "#")}${row("قالب اعداد", "نمایش خوانای قیمت‌ها", "انگلیسی", "#")}${row("اعلان‌ها", "سفارش، بازار، بانک و امنیت", "", "notifications.html")}${row("اسناد و بانک‌ها", "مدیریت اطلاعات حساب", "", "account.html")}</div>`,
      { title: "تنظیمات", active: "account" });
  }

  function renderNotifications() {
    shell(`<section class="hero-block"><p class="hero-eyebrow">مرکز رویدادها</p><h2>اعلان‌ها</h2><p>سفارش‌ها، هشدارهای بازار، بانک و امنیت حساب.</p></section>
      <div class="list">${data.notifications.map(item => row(item.title, item.text, item.kind, item.href)).join("")}</div>
      ${section("کانال‌های ارسال")}<div class="metric-grid">${metric("Push", "فعال", "positive")}${metric("پیامک", "فعال", "positive")}${metric("ایمیل", "غیرفعال", "warning-text")}${metric("هشدار امنیتی", "فعال", "positive")}</div>`,
      { title: "اعلان‌ها", back: false, active: "notifications" });
  }

  function renderSupport() {
    const topics = [
      ["ورود و امنیت", "otp-failure"], ["احراز هویت", "kyc"], ["واریز و برداشت", "transfer-failure"],
      ["سفارش‌ها", "order-rejected"], ["اطلاعات بازار", "market-data-unavailable"], ["محدودیت حساب", "account-restricted"]
    ];
    shell(`<section class="hero-block"><p class="hero-eyebrow">راهنما و بازیابی</p><h2>مرکز پشتیبانی</h2><p>موضوع را انتخاب کنید تا مسیر رفع مشکل و اقدام بعدی نمایش داده شود.</p></section>
      <div class="list">${topics.map(item => row(item[0], "راهنمای مرحله‌ای و ارتباط با پشتیبانی", "", `recovery.html?type=${item[1]}`)).join("")}</div>
      ${section("تیکت‌های من")}<div class="list">${data.support.map(item => row(item.title, "سامانه پشتیبانی مشتریان", item.status, "#", item.tone)).join("")}</div>
      ${section("وضعیت سرویس‌ها")}<div class="integration-grid"><div class="integration"><span>پشتیبانی مشتریان</span>${badge("پاسخ‌گو", "positive")}</div><div class="integration"><span>داده بازار</span>${badge("متصل", "positive")}</div><div class="integration"><span>کارگزاری و تسویه</span>${badge("فعال", "positive")}</div></div>`,
      { title: "مرکز پشتیبانی" });
  }

  function renderRecovery() {
    const type = params.get("type") || "market-data-unavailable";
    const recovery = {
      "otp-failure": ["کد ورود تأیید نشد", "کد یک‌بارمصرف منقضی یا نادرست است.", "login.html"],
      kyc: ["احراز هویت تکمیل نشده", "پرونده سجام در حال بررسی یا نیازمند اصلاح است.", "kyc.html"],
      "bank-failure": ["اتصال بانک ناموفق بود", "ارتباط با ارائه‌دهنده اتصال بانکی برقرار نشد.", "banking.html"],
      "transfer-failure": ["انتقال وجه انجام نشد", "درگاه بانکی یا ریل پرداخت تراکنش را تکمیل نکرد.", "banking.html"],
      "insufficient-buying-power": ["قدرت خرید کافی نیست", "مبلغ سفارش بیشتر از قدرت خرید فعلی است.", "deposit.html"],
      "market-closed": ["بازار بسته است", "سفارش در جلسه بعدی بررسی می‌شود.", "trade-ticket.html?symbol=فولاد&side=buy"],
      "asset-unavailable": ["نماد در دسترس نیست", "نماد متوقف یا دارای محدودیت معاملاتی است.", "search.html"],
      "order-rejected": ["سفارش رد شد", "سفارش توسط سامانه کارگزاری یا محدودیت بازار رد شده است.", "order-status.html?status=rejected"],
      "partial-fill": ["سفارش بخشی انجام شد", "بخشی از تعداد سفارش با قیمت موجود تطبیق یافته است.", "order-status.html"],
      "market-data-unavailable": ["داده بازار در دسترس نیست", "ارتباط با ارائه‌دهنده داده بازار موقتاً قطع است.", "index.html"],
      "account-restricted": ["حساب محدود شده است", "برای ادامه معامله باید اطلاعات بانکی یا هویتی بررسی شود.", "account.html"]
    }[type] || ["خطای ناشناخته", "امکان تکمیل عملیات وجود ندارد.", "index.html"];
    shell(`<section class="hero-block"><p class="hero-eyebrow">مسیر بازیابی</p><h2>${recovery[0]}</h2><p>${recovery[1]}</p></section>
      <div class="card danger"><strong class="card-title">چه اتفاقی افتاد؟</strong><p class="body-copy muted">${recovery[1]} این یک حالت آزمایشی است و هیچ عملیات واقعی انجام نشده است.</p></div>
      <div class="card"><strong class="card-title">اقدام پیشنهادی</strong><div class="progress-list"><div class="progress-step"><span class="step-dot">1</span><div><strong>بررسی اطلاعات</strong><small class="muted tiny">وضعیت اتصال و اطلاعات حساب را بررسی کنید.</small></div></div><div class="progress-step"><span class="step-dot">2</span><div><strong>تلاش دوباره</strong><small class="muted tiny">پس از چند لحظه عملیات را تکرار کنید.</small></div></div><div class="progress-step"><span class="step-dot">3</span><div><strong>ارتباط با پشتیبانی</strong><small class="muted tiny">زمینه خطا و شناسه عملیات را ارسال کنید.</small></div></div></div></div>
      <div class="button-row">${button(recovery[2], "تلاش دوباره")}${button("support.html", "پشتیبانی", "secondary-button")}</div><div class="button-row single">${button(recovery[2], "بازگشت به زمینه مرتبط", "secondary-button")}</div>`,
      { title: "بازیابی و رفع مشکل" });
  }

  const routeRenderers = {
    "public-entry": renderPublicEntry, login: renderLogin, signup: renderSignup, kyc: renderKyc, "stock-detail": renderStockDetail,
    home: renderHome, search: renderSearch, watchlist: renderWatchlist, portfolio: renderPortfolio, market: renderMarket, "fixed-income": renderFixedIncome, orders: renderOrders, "trade-report": renderTradeReport,
    "holding-detail": renderHolding, "trade-ticket": renderTradeTicket, "order-review": renderOrderReview,
    "order-status": renderOrderStatus, banking: renderBanking, deposit: () => renderTransfer("deposit"),
    withdraw: () => renderTransfer("withdraw"), account: renderAccount, settings: renderSettings,
    notifications: renderNotifications, support: renderSupport, recovery: renderRecovery
  };
  Object.entries(routeRenderers).forEach(([name, renderer]) => {
    routes[name] = routes[name] || { title: "", backFallback: "index.html", isMain: false, hasScrollSearch: false, isStock: false };
    routes[name].renderer = renderer;
  });

  function showToast(message) {
    const toast = document.getElementById("sharedToast");
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("is-visible");
    window.clearTimeout(showToast.timer);
    showToast.timer = window.setTimeout(() => toast.classList.remove("is-visible"), 2200);
  }

  function initForms() {
    document.querySelectorAll("form[data-navigate]").forEach(form => {
      form.addEventListener("submit", event => {
        event.preventDefault();
        let target = form.dataset.navigate;
        if (page === "trade-ticket") target += `?symbol=${encodeURIComponent(symbol)}&side=${side}`;
        window.location.href = target;
      });
    });
    const transferForm = document.getElementById("transferForm");
    if (transferForm) transferForm.addEventListener("submit", event => {
      event.preventDefault();
      const transferState = document.getElementById("transferState");
      if (transferState) {
        transferState.innerHTML = `<strong class="card-title positive">درخواست ثبت شد</strong><p class="tiny muted">تراکنش در وضعیت در انتظار پردازش قرار گرفت.</p>`;
      }
      showToast("درخواست انتقال آزمایشی ثبت شد.");
    });
  }

  function initTradeSide() {
    document.querySelectorAll("[data-side]").forEach(control => control.addEventListener("click", () => {
      window.location.href = `trade-ticket.html?symbol=${encodeURIComponent(symbol)}&side=${control.dataset.side}`;
    }));
  }

  function goBackWithFallback(fallbackUrl) {
    const sameOriginReferrer = document.referrer && new URL(document.referrer, window.location.href).origin === window.location.origin;
    if (sameOriginReferrer && window.history.length > 1) {
      window.history.back();
      return;
    }
    window.location.href = fallbackUrl || "index.html";
  }

  function initBackButtons() {
    document.querySelectorAll("[data-back]").forEach(control => {
      control.addEventListener("click", () => goBackWithFallback(control.dataset.fallback));
    });
  }

  function initCloseButtons() {
    document.querySelectorAll("[data-close]").forEach(control => {
      control.addEventListener("click", () => {
        const target = control.dataset.closeTarget && document.querySelector(control.dataset.closeTarget);
        if (target) {
          target.hidden = true;
          target.classList.remove("is-open");
          return;
        }
        goBackWithFallback(control.dataset.fallback);
      });
    });
  }

  function initScrollSearch() {
    document.querySelectorAll("[data-market-search]").forEach(input => {
      const openSearchPage = event => {
        event?.preventDefault?.();
        window.location.href = "search.html";
      };
      input.addEventListener("click", openSearchPage);
      input.addEventListener("focus", openSearchPage);
    });
    const compact = document.getElementById("compactSearch");
    if (!compact) return;
    const input = compact.querySelector('input');
    const openSearchPage = event => {
      event?.preventDefault?.();
      window.location.href = 'search.html';
    };
    compact.addEventListener('click', openSearchPage);
    input?.addEventListener('focus', openSearchPage);
    let previous = window.scrollY;
    let ticking = false;
    window.addEventListener("scroll", () => {
      if (ticking) return;
      ticking = true;
      const schedule = window.requestAnimationFrame || ((callback) => window.setTimeout(callback, 16));
      schedule(() => {
        const current = window.scrollY;
        compact.classList.toggle("is-visible", current > previous && current > 90);
        if (current < 30) compact.classList.remove("is-visible");
        previous = current;
        ticking = false;
      });
    }, { passive: true });
  }

  function initPage() {
    if (currentRoute.isStock && window.TradingTheme) window.TradingTheme.applyStockAccent(asset.changePercent);
    (currentRoute.renderer || renderHome)();
    window.TradingSharedRuntime = {
      assetBySymbol,
      data,
      page,
      renderCompactAsset,
      row,
      showToast,
      stockHref,
      symbol,
      side
    };
    initForms();
    initTradeSide();
    initBackButtons();
    initCloseButtons();
    initScrollSearch();
    if (["home", "market", "orders", "portfolio", "search", "settings", "trade-report"].includes(page)) {
      const script = document.createElement("script");
      script.src = "./shared-page-init.js?v=14";
      script.defer = true;
      document.body.appendChild(script);
    }
  }

  initPage();
});
