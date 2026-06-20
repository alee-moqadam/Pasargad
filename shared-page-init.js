(function () {
  const runtime = window.TradingSharedRuntime;
  if (!runtime) return;

  const {
    assetBySymbol,
    data,
    page,
    renderCompactAsset,
    row,
    showToast,
    stockHref,
    symbol,
    side
  } = runtime;

  function initSearch() {
    const input = document.getElementById("assetSearch");
    if (!input) return;
    input.addEventListener("input", () => {
      const query = input.value.trim();
      const matches = data.assets.filter(asset => `${asset.symbol} ${asset.name}`.includes(query));
      const results = document.getElementById("assetResults");
      if (!results) return;
      results.innerHTML = matches.length
        ? `<div class="list">${matches.map(asset => row(asset.symbol, asset.name, `${asset.price} · ${asset.change}`, stockHref(asset.symbol), asset.tone)).join("")}</div>`
        : `<div class="empty-state"><b>نمادی پیدا نشد</b><p>نام شرکت یا نماد را دوباره بررسی کنید.</p></div>`;
    });
  }

  function initSettings() {
    const themeOptions = document.querySelectorAll("[data-theme-value]");
    const accentOptions = document.querySelectorAll("[data-accent-value]");
    if (!themeOptions.length) return;
    const readSetting = (key, fallback) => {
      try {
        return window.localStorage.getItem(key) || fallback;
      } catch (error) {
        return fallback;
      }
    };
    const updateSelected = () => {
      const theme = readSetting("trading-theme", "light");
      const accent = readSetting("trading-accent", "orange");
      themeOptions.forEach(item => item.classList.toggle("is-selected", item.dataset.themeValue === theme));
      accentOptions.forEach(item => item.classList.toggle("is-selected", item.dataset.accentValue === accent));
    };
    document.querySelectorAll(".color-dot").forEach(dot => dot.style.background = dot.dataset.color);
    themeOptions.forEach(item => item.addEventListener("click", () => {
      if (window.TradingTheme) window.TradingTheme.setTheme(item.dataset.themeValue);
      updateSelected();
    }));
    accentOptions.forEach(item => item.addEventListener("click", () => {
      if (window.TradingTheme) window.TradingTheme.setAccent(item.dataset.accentValue);
      updateSelected();
    }));
    updateSelected();
  }

  function initHomeTabs() {
    const controls = document.querySelectorAll("[data-home-tab]");
    if (!controls.length) return;
    controls.forEach(control => control.addEventListener("click", () => {
      controls.forEach(item => item.classList.toggle("is-active", item === control));
      document.querySelectorAll("[data-home-panel]").forEach(panel => panel.classList.toggle("is-active", panel.dataset.homePanel === control.dataset.homeTab));
      try { window.localStorage.setItem("home-selected-tab", control.dataset.homeTab); } catch (error) {}
    }));
  }

  function initHomeSecondaryTabs() {
    document.querySelectorAll(".home-secondary-tabs").forEach(group => {
      group.querySelectorAll("[data-home-secondary]").forEach(control => control.addEventListener("click", () => {
        group.querySelectorAll("[data-home-secondary]").forEach(item => item.classList.toggle("is-active", item === control));
        const panelRoot = group.parentElement;
        panelRoot?.querySelectorAll("[data-home-secondary-panel]").forEach(panel => panel.classList.toggle("is-active", panel.dataset.homeSecondaryPanel === control.dataset.homeSecondary));
        panelRoot?.querySelectorAll("[data-home-sort-tags]").forEach(tags => tags.classList.toggle("is-active", tags.dataset.homeSortTags === control.dataset.homeSecondary));
      }));
    });
  }

  function initHomeFixedIncomeFields() {
    const toggle = document.querySelector("[data-home-fixed-fields-toggle]");
    const menu = document.querySelector("[data-home-fixed-fields-menu]");
    if (!toggle || !menu) return;
    const maxVisibleMetrics = 3;
    let selectedFields = [...menu.querySelectorAll("[data-home-fixed-field]:checked")].map(input => input.dataset.homeFixedField);
    const closeMenu = () => {
      menu.hidden = true;
      toggle.setAttribute("aria-expanded", "false");
    };
    const syncMetrics = input => {
      document.querySelectorAll(`[data-home-fixed-metric="${input.dataset.homeFixedField}"]`).forEach(metric => {
        metric.hidden = !input.checked;
      });
    };
    const applyAll = () => menu.querySelectorAll("[data-home-fixed-field]").forEach(syncMetrics);
    toggle.addEventListener("click", event => {
      event.stopPropagation();
      if (menu.hidden) {
        menu.hidden = false;
        toggle.setAttribute("aria-expanded", "true");
        return;
      }
      closeMenu();
    });
    menu.querySelectorAll("[data-home-fixed-field]").forEach(input => {
      input.addEventListener("change", () => {
        if (input.disabled) {
          input.checked = true;
          return;
        }
        if (input.checked) {
          selectedFields = selectedFields.filter(field => field !== input.dataset.homeFixedField);
          selectedFields.push(input.dataset.homeFixedField);
          const removableSelections = selectedFields.filter(field => {
            const selectedInput = menu.querySelector(`[data-home-fixed-field="${field}"]`);
            return selectedInput && !selectedInput.disabled;
          });
          if (selectedFields.length > maxVisibleMetrics && removableSelections.length) {
            const fieldToRemove = removableSelections[0];
            const inputToRemove = menu.querySelector(`[data-home-fixed-field="${fieldToRemove}"]`);
            if (inputToRemove) inputToRemove.checked = false;
            selectedFields = selectedFields.filter(field => field !== fieldToRemove);
          }
        } else {
          selectedFields = selectedFields.filter(field => field !== input.dataset.homeFixedField);
          if (selectedFields.length < maxVisibleMetrics) {
            input.checked = true;
            selectedFields.push(input.dataset.homeFixedField);
          }
        }
        applyAll();
      });
    });
    applyAll();
    document.addEventListener("click", event => {
      if (!menu.hidden && !event.target.closest(".home-card-fields")) {
        closeMenu();
      }
    });
    document.addEventListener("keydown", event => {
      if (event.key === "Escape" && !menu.hidden) closeMenu();
    });
  }

  function initHomeGoldFields() {
    const toggle = document.querySelector("[data-home-gold-fields-toggle]");
    const menu = document.querySelector("[data-home-gold-fields-menu]");
    if (!toggle || !menu) return;
    const maxVisibleMetrics = 3;
    let selectedFields = [...menu.querySelectorAll("[data-home-gold-field]:checked")].map(input => input.dataset.homeGoldField);
    const closeMenu = () => {
      menu.hidden = true;
      toggle.setAttribute("aria-expanded", "false");
    };
    const syncMetrics = input => {
      document.querySelectorAll(`[data-home-metal-type="gold"][data-home-metal-metric="${input.dataset.homeGoldField}"]`).forEach(metric => {
        metric.hidden = !input.checked;
      });
    };
    const applyAll = () => menu.querySelectorAll("[data-home-gold-field]").forEach(syncMetrics);
    toggle.addEventListener("click", event => {
      event.stopPropagation();
      if (menu.hidden) {
        menu.hidden = false;
        toggle.setAttribute("aria-expanded", "true");
        return;
      }
      closeMenu();
    });
    menu.querySelectorAll("[data-home-gold-field]").forEach(input => {
      input.addEventListener("change", () => {
        if (input.disabled) {
          input.checked = true;
          return;
        }
        if (input.checked) {
          selectedFields = selectedFields.filter(field => field !== input.dataset.homeGoldField);
          selectedFields.push(input.dataset.homeGoldField);
          const removableSelections = selectedFields.filter(field => {
            const selectedInput = menu.querySelector(`[data-home-gold-field="${field}"]`);
            return selectedInput && !selectedInput.disabled;
          });
          if (selectedFields.length > maxVisibleMetrics && removableSelections.length) {
            const fieldToRemove = removableSelections[0];
            const inputToRemove = menu.querySelector(`[data-home-gold-field="${fieldToRemove}"]`);
            if (inputToRemove) inputToRemove.checked = false;
            selectedFields = selectedFields.filter(field => field !== fieldToRemove);
          }
        } else {
          selectedFields = selectedFields.filter(field => field !== input.dataset.homeGoldField);
          if (selectedFields.length < maxVisibleMetrics) {
            input.checked = true;
            selectedFields.push(input.dataset.homeGoldField);
          }
        }
        applyAll();
      });
    });
    applyAll();
    document.addEventListener("click", event => {
      if (!menu.hidden && !event.target.closest(".home-card-fields")) {
        closeMenu();
      }
    });
    document.addEventListener("keydown", event => {
      if (event.key === "Escape" && !menu.hidden) closeMenu();
    });
  }

  function initHomeFixedLazyList() {
    const rows = [...document.querySelectorAll("[data-lazy-fixed-row]")];
    const sentinel = document.querySelector("[data-fixed-lazy-sentinel]");
    const loadAll = document.querySelector("[data-fixed-load-all]");
    if (!rows.length) {
      if (loadAll) loadAll.hidden = true;
      if (sentinel) sentinel.hidden = true;
      return;
    }
    const chunkSize = 5;
    let visibleCount = 0;
    const reveal = count => {
      const nextCount = Math.min(rows.length, visibleCount + count);
      rows.slice(visibleCount, nextCount).forEach(row => { row.hidden = false; });
      visibleCount = nextCount;
      const complete = visibleCount >= rows.length;
      if (loadAll) loadAll.hidden = complete;
      if (sentinel) sentinel.hidden = complete;
    };
    reveal(chunkSize);
    loadAll?.addEventListener("click", () => reveal(rows.length));
    window.addEventListener("scroll", () => {
      if (sentinel?.hidden) return;
      const listBottom = rows[Math.max(0, visibleCount - 1)]?.getBoundingClientRect().bottom || 0;
      if (listBottom < window.innerHeight + 80) reveal(chunkSize);
    }, { passive: true });
  }

  function initHomeFixedSorting() {
    const controls = document.querySelectorAll("[data-home-fixed-sort]");
    const cardGrid = document.querySelector("[data-home-fixed-card-grid]");
    const lazyList = document.querySelector("[data-fixed-lazy-list]");
    if (!controls.length) return;
    const keyMap = {
      tradeValue: "sortTradeValue",
      dailyReturn: "sortDailyReturn",
      cashFlow: "sortCashFlow",
      yearlyReturn: "sortYearlyReturn"
    };
    const parseMetricValue = value => {
      const raw = String(value || "").replace(/[↗+,%]/g, "").trim();
      const mult = raw.endsWith("T") ? 1_000_000_000_000 : raw.endsWith("B") ? 1_000_000_000 : raw.endsWith("M") ? 1_000_000 : 1;
      const num = parseFloat(raw.replace(/[A-Za-z]/g, "")) || 0;
      return num * mult;
    };
    const sortContainer = (container, prop) => {
      if (!container) return;
      [...container.children]
        .sort((a, b) => parseMetricValue(b.dataset[prop]) - parseMetricValue(a.dataset[prop]))
        .forEach(node => container.appendChild(node));
    };
    const applySort = key => {
      const prop = keyMap[key];
      if (!prop) return;
      sortContainer(cardGrid, prop);
      sortContainer(lazyList, prop);
      controls.forEach(control => control.classList.toggle("is-active", control.dataset.homeFixedSort === key));
    };
    controls.forEach(control => control.addEventListener("click", () => applySort(control.dataset.homeFixedSort)));
    document.querySelector("[data-home-fixed-add-filter]")?.addEventListener("click", () => showToast("افزودن فیلتر جدید در نسخه نمونه"));
    applySort("tradeValue");
  }

  function initHomeMetalSorting() {
    const controls = document.querySelectorAll("[data-home-metal-sort]");
    if (!controls.length) return;
    const keyMap = {
      tradeValue: "sortTradeValue",
      dailyReturn: "sortDailyReturn",
      cashFlow: "sortCashFlow",
      yearlyReturn: "sortYearlyReturn"
    };
    const parseMetricValue = value => {
      const raw = String(value || "").replace(/[↗+,%]/g, "").trim();
      const mult = raw.endsWith("T") ? 1_000_000_000_000 : raw.endsWith("B") ? 1_000_000_000 : raw.endsWith("M") ? 1_000_000 : 1;
      const num = parseFloat(raw.replace(/[A-Za-z]/g, "")) || 0;
      return num * mult;
    };
    const sortContainer = (container, prop) => {
      if (!container) return;
      [...container.children]
        .sort((a, b) => parseMetricValue(b.dataset[prop]) - parseMetricValue(a.dataset[prop]))
        .forEach(node => container.appendChild(node));
    };
    const applySort = (key, target) => {
      const prop = keyMap[key];
      if (!prop || !target) return;
      sortContainer(document.querySelector(`[data-home-metal-card-grid="${target}"]`), prop);
      sortContainer(document.querySelector(`[data-home-metal-list="${target}"]`), prop);
      document.querySelectorAll(`[data-home-metal-sort-target="${target}"]`).forEach(control => {
        control.classList.toggle("is-active", control.dataset.homeMetalSort === key);
      });
    };
    controls.forEach(control => {
      control.addEventListener("click", () => applySort(control.dataset.homeMetalSort, control.dataset.homeMetalSortTarget));
    });
    document.querySelectorAll("[data-home-metal-add-filter]").forEach(control => {
      control.addEventListener("click", () => showToast("افزودن فیلتر جدید در نسخه نمونه"));
    });
    applySort("tradeValue", "gold");
    applySort("tradeValue", "silver");
  }

  function initHomeProBondSorting() {
    const controls = document.querySelectorAll("[data-home-pro-sort]");
    const list = document.querySelector("[data-home-pro-bonds-list]");
    const sentinel = document.querySelector("[data-pro-lazy-sentinel]");
    if (!controls.length || !list) return;
    const rows = [...list.querySelectorAll("[data-lazy-pro-bond-row]")];
    const chunkSize = 5;
    let visibleCount = 0;
    const normalizeDigits = value => String(value || "").replace(/[۰-۹]/g, digit => "۰۱۲۳۴۵۶۷۸۹".indexOf(digit)).replace(/[٠-٩]/g, digit => "٠١٢٣٤٥٦٧٨٩".indexOf(digit));
    const parseMetricValue = value => parseFloat(normalizeDigits(value).replace(/[^\d.]/g, "")) || 0;
    const reveal = count => {
      const nextCount = Math.min(rows.length, visibleCount + count);
      rows.slice(visibleCount, nextCount).forEach(row => { row.hidden = false; });
      visibleCount = nextCount;
      if (sentinel) sentinel.hidden = visibleCount >= rows.length;
    };
    const resetLazy = () => {
      rows.forEach(row => { row.hidden = true; });
      visibleCount = 0;
      reveal(chunkSize);
    };
    const applySort = key => {
      rows
        .sort((a, b) => {
          if (key === "maturity") return parseMetricValue(a.dataset.proMaturity) - parseMetricValue(b.dataset.proMaturity);
          if (key === "liquidity") return parseMetricValue(b.dataset.proLiquidity) - parseMetricValue(a.dataset.proLiquidity);
          return parseMetricValue(b.dataset.proReturn) - parseMetricValue(a.dataset.proReturn);
        })
        .forEach(row => list.appendChild(row));
      controls.forEach(control => control.classList.toggle("is-active", control.dataset.homeProSort === key));
      resetLazy();
    };
    controls.forEach(control => control.addEventListener("click", () => applySort(control.dataset.homeProSort)));
    window.addEventListener("scroll", () => {
      if (sentinel?.hidden) return;
      const listBottom = rows[Math.max(0, visibleCount - 1)]?.getBoundingClientRect().bottom || 0;
      if (listBottom < window.innerHeight + 80) reveal(chunkSize);
    }, { passive: true });
    applySort("return");
  }

  function initMarketTabs() {
    const mainTabs = document.querySelectorAll("[data-market-tab]");
    if (mainTabs.length) {
      mainTabs.forEach(tab => tab.addEventListener("click", () => {
        mainTabs.forEach(item => item.classList.toggle("is-active", item === tab));
        document.querySelectorAll("[data-market-panel]").forEach(panel => panel.classList.toggle("is-active", panel.dataset.marketPanel === tab.dataset.marketTab));
      }));
    }
    const innerTabs = document.querySelectorAll("[data-market-inner]");
    if (innerTabs.length) {
      innerTabs.forEach(tab => tab.addEventListener("click", () => {
        const parent = tab.closest("[data-market-panel]");
        parent?.querySelectorAll("[data-market-inner]").forEach(item => item.classList.toggle("is-active", item === tab));
        parent?.querySelectorAll("[data-market-inner-panel]").forEach(panel => panel.classList.toggle("is-active", panel.dataset.marketInnerPanel === tab.dataset.marketInner));
      }));
    }
    document.querySelectorAll("[data-market-inner-back]").forEach(control => control.addEventListener("click", () => {
      const parent = control.closest("[data-market-panel]");
      const target = control.dataset.marketInnerBack;
      parent?.querySelectorAll("[data-market-inner]").forEach(item => item.classList.toggle("is-active", item.dataset.marketInner === target));
      parent?.querySelectorAll("[data-market-inner-panel]").forEach(panel => panel.classList.toggle("is-active", panel.dataset.marketInnerPanel === target));
    }));
    document.querySelectorAll(".market-filter-row button").forEach(control => control.addEventListener("click", () => {
      control.parentElement?.querySelectorAll("button").forEach(item => item.classList.toggle("is-active", item === control));
    }));
    const parseMetricValue = value => {
      const raw = String(value || "").replace(/[↗+,%]/g, "").trim();
      const mult = raw.endsWith("T") ? 1_000_000_000_000 : raw.endsWith("B") ? 1_000_000_000 : 1;
      const num = parseFloat(raw.replace(/[A-Za-z]/g, "")) || 0;
      return num * mult;
    };
    const reorderFixedFunds = sortKey => {
      const map = { trade: "sortTrade", daily: "sortDaily", cash: "sortCash", yearly: "sortYearly", size: "sortSize" };
      const prop = map[sortKey];
      if (!prop) return;
      const reorder = container => {
        if (!container) return;
        [...container.children]
          .sort((a, b) => parseMetricValue(b.dataset[prop]) - parseMetricValue(a.dataset[prop]))
          .forEach(node => container.appendChild(node));
      };
      reorder(document.querySelector("[data-fixed-cards]"));
      reorder(document.querySelector("[data-fixed-list]"));
    };
    document.querySelectorAll("[data-fixed-sort]").forEach(control => control.addEventListener("click", () => reorderFixedFunds(control.dataset.fixedSort)));
    const metricToggle = document.querySelector("[data-fund-metric-toggle]");
    const metricDropdown = document.querySelector("[data-fund-metric-dropdown]");
    metricToggle?.addEventListener("click", event => {
      event.stopPropagation();
      metricDropdown.hidden = !metricDropdown.hidden;
    });
    document.querySelectorAll("[data-fund-metric-option]").forEach(input => input.addEventListener("change", () => {
      document.querySelectorAll(`[data-metric="${input.dataset.fundMetricOption}"]`).forEach(item => item.hidden = !input.checked);
    }));
    document.addEventListener("click", event => {
      if (metricDropdown && !metricDropdown.hidden && !event.target.closest(".fund-metric-toggle")) metricDropdown.hidden = true;
    });
    document.querySelectorAll("[data-market-buy]").forEach(control => control.addEventListener("click", () => showToast("این فقط یک نمونه اولیه است و هیچ سفارش واقعی ثبت نشده است.")));
  }

  function initFixedIncomePage() {
    const input = document.getElementById("fixedIncomeSearch");
    const rows = [...document.querySelectorAll("[data-fixed-income-row]")];
    const parseMetricValue = value => {
      const raw = String(value || "").replace(/[↗+,%]/g, "").trim();
      const mult = raw.endsWith("T") ? 1_000_000_000_000 : raw.endsWith("B") ? 1_000_000_000 : raw.endsWith("M") ? 1_000_000 : 1;
      const num = parseFloat(raw.replace(/[A-Za-z]/g, "")) || 0;
      return num * mult;
    };
    input?.addEventListener("input", () => {
      const query = input.value.trim();
      rows.forEach(row => {
        row.hidden = query && !`${row.dataset.symbol} ${row.dataset.name}`.includes(query);
      });
    });
    document.querySelectorAll("[data-fixed-income-sort]").forEach(control => control.addEventListener("click", () => {
      control.parentElement?.querySelectorAll("button").forEach(item => item.classList.toggle("is-active", item === control));
      const key = control.dataset.fixedIncomeSort;
      const attr = key === "return" ? "return" : key;
      rows
        .sort((a, b) => parseMetricValue(b.dataset[attr]) - parseMetricValue(a.dataset[attr]))
        .forEach(row => row.parentElement?.appendChild(row));
    }));
  }

  function initHomeMarketToggle() {
    const control = document.querySelector("[data-market-toggle]");
    const details = document.querySelector("[data-market-details]");
    const treemap = document.querySelector("[data-market-treemap]");
    if (!control || !details || !treemap) return;
    control.addEventListener("click", () => {
      const expanded = control.getAttribute("aria-expanded") === "true";
      control.setAttribute("aria-expanded", String(!expanded));
      control.textContent = expanded ? "جزئیات ‹" : "بستن ›";
      details.hidden = expanded;
      treemap.hidden = !expanded;
    });
  }

  function initHomeWatchlists() {
    const grid = document.getElementById("homeWatchlistGrid");
    const title = document.getElementById("homeWatchlistTitle");
    if (!grid || !title) return;
    document.querySelectorAll("[data-home-watchlist]").forEach(control => control.addEventListener("click", () => {
      const watchlist = data.watchlists?.[Number(control.dataset.homeWatchlist)];
      if (!watchlist) return;
      document.querySelectorAll("[data-home-watchlist]").forEach(item => item.classList.toggle("is-active", item === control));
      title.textContent = "دیده‌بان‌ها";
      grid.innerHTML = watchlist.symbols.map(item => {
        const stock = assetBySymbol(item);
        return `<a class="watchlist-preview-card" href="${stockHref(stock.symbol)}"><div><strong>${stock.symbol}</strong><small>${stock.name}</small></div><b>${stock.price}</b><span class="${stock.tone}">${stock.change}</span></a>`;
      }).join("");
      grid.scrollTo?.({ left: 0, behavior: "smooth" });
    }));
    document.querySelector("[data-home-watchlist-add]")?.addEventListener("click", () => showToast("افزودن دیده‌بان جدید در نسخه نمونه"));
  }

  function initHomeSearchModal() {
    const modal = document.getElementById("homeSearchModal");
    const pullSearch = document.getElementById("homePullSearch");
    const input = document.getElementById("homeSearchInput");
    const results = document.getElementById("homeSearchResults");
    if (!modal || !pullSearch || !input || !results) return;
    const open = () => {
      modal.hidden = false;
      window.requestAnimationFrame(() => modal.classList.add("is-open"));
      window.setTimeout(() => input.focus(), 180);
    };
    const close = () => {
      modal.classList.remove("is-open");
      window.setTimeout(() => { modal.hidden = true; }, 190);
    };
    document.querySelectorAll("[data-home-search-open]").forEach(control => control.addEventListener("click", open));
    document.querySelectorAll("[data-home-search-close]").forEach(control => control.addEventListener("click", close));
    input.addEventListener("input", () => {
      const query = input.value.trim();
      const matches = data.assets.filter(item => `${item.symbol} ${item.name}`.includes(query));
      results.innerHTML = `<div class="home-search-block"><h2>${query ? "نتایج جستجو" : "نمادهای پرطرفدار"}</h2><div class="home-row-group">${matches.map(item => renderCompactAsset(item.symbol)).join("") || '<div class="home-search-empty">نمادی پیدا نشد</div>'}</div></div>`;
    });
    let startY = 0;
    window.addEventListener("touchstart", event => {
      if (window.scrollY <= 0) startY = event.touches[0]?.clientY || 0;
    }, { passive: true });
    window.addEventListener("touchmove", event => {
      const distance = (event.touches[0]?.clientY || 0) - startY;
      pullSearch.classList.toggle("is-visible", window.scrollY <= 0 && distance > 28);
      if (distance > 88) open();
    }, { passive: true });
    window.addEventListener("touchend", () => pullSearch.classList.remove("is-visible"), { passive: true });
    window.addEventListener("pointerdown", event => {
      if (event.pointerType !== "touch" && window.scrollY <= 0) startY = event.clientY;
    }, { passive: true });
    window.addEventListener("pointermove", event => {
      if (event.pointerType === "touch" || !startY) return;
      const distance = event.clientY - startY;
      pullSearch.classList.toggle("is-visible", window.scrollY <= 0 && distance > 28);
      if (distance > 88) open();
    }, { passive: true });
    window.addEventListener("pointerup", () => {
      startY = 0;
      pullSearch.classList.remove("is-visible");
    }, { passive: true });
    document.addEventListener("keydown", event => { if (event.key === "Escape" && !modal.hidden) close(); });
  }

  function initFundPeriods() {
    document.querySelectorAll("[data-fund-period]").forEach(control => control.addEventListener("click", () => {
      const group = control.parentElement;
      group?.querySelectorAll("[data-fund-period]").forEach(item => item.classList.toggle("is-active", item === control));
      const scope = group?.parentElement;
      scope?.querySelectorAll("[data-fund-return]").forEach(value => {
        value.textContent = control.dataset.fundPeriod === "month" ? value.dataset.month : value.dataset.week;
      });
    }));
  }

  function initWatchlistSheet() {
    const layer = document.getElementById("watchlistSheet");
    const title = document.getElementById("watchlistSheetTitle");
    const list = document.getElementById("watchlistSheetList");
    if (!layer || !title || !list) return;
    const close = () => {
      layer.classList.remove("is-open");
      window.setTimeout(() => { layer.hidden = true; }, 190);
    };
    document.querySelectorAll("[data-watchlist-index]").forEach(control => control.addEventListener("click", () => {
      const watchlist = data.watchlists?.[Number(control.dataset.watchlistIndex)];
      if (!watchlist) return;
      title.textContent = watchlist.name;
      list.innerHTML = watchlist.symbols.map(item => renderCompactAsset(item, assetBySymbol(item).alert || "بورس تهران")).join("");
      layer.hidden = false;
      window.requestAnimationFrame(() => layer.classList.add("is-open"));
    }));
    document.querySelectorAll("[data-watchlist-close]").forEach(control => control.addEventListener("click", close));
    document.addEventListener("keydown", event => { if (event.key === "Escape" && !layer.hidden) close(); });
  }

  function initOrdersPage() {
    const tabs = document.querySelectorAll("[data-orders-tab]");
    const filters = document.querySelectorAll("[data-orders-filter]");
    const rows = document.querySelectorAll(".order-row");
    if (!tabs.length || !filters.length || !rows.length) return;
    let activeTab = "history";
    let activeFilter = "all";
    const apply = () => {
      rows.forEach(row => {
        const inTab = (row.dataset.orderBuckets || "").split(" ").includes(activeTab);
        const inFilter = activeFilter === "all" || row.dataset.orderSide === activeFilter;
        row.hidden = !(inTab && inFilter);
      });
    };
    tabs.forEach(tab => tab.addEventListener("click", () => {
      activeTab = tab.dataset.ordersTab;
      tabs.forEach(item => item.classList.toggle("is-active", item === tab));
      apply();
    }));
    filters.forEach(filter => filter.addEventListener("click", () => {
      activeFilter = filter.dataset.ordersFilter;
      filters.forEach(item => item.classList.toggle("is-active", item === filter));
      apply();
    }));
    apply();
  }

  function initReportFilters() {
    const controls = document.querySelectorAll("[data-report-filter]");
    if (!controls.length) return;
    controls.forEach(control => control.addEventListener("click", () => {
      controls.forEach(item => item.classList.toggle("is-active", item === control));
      document.querySelectorAll(".report-row").forEach(item => {
        const filter = control.dataset.reportFilter;
        item.hidden = filter !== "all" && item.dataset.reportSide !== filter && item.dataset.reportStatus !== filter;
      });
    }));
  }

  const routeInitializers = {
    home: [initHomeTabs, initHomeSecondaryTabs, initHomeFixedIncomeFields, initHomeGoldFields, initHomeFixedSorting, initHomeMetalSorting, initHomeProBondSorting, initHomeFixedLazyList, initHomeMarketToggle, initHomeWatchlists, initHomeSearchModal, initFundPeriods],
    market: [initMarketTabs],
    "fixed-income": [initFixedIncomePage],
    orders: [initOrdersPage],
    "trade-report": [initReportFilters],
    portfolio: [initWatchlistSheet],
    search: [initSearch],
    settings: [initSettings]
  };

  (routeInitializers[page] || []).forEach(init => init());
})();
