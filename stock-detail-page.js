    /*
      BEGINNER NOTE:
      All chart data and interactions live here. Nothing connects to live market data.
    */
    const params = new URLSearchParams(window.location.search);
    const requestedSymbol = params.get("symbol") || "فولاد";
    const fallbackAsset = {
      name: requestedSymbol,
      price: 0,
      changeAmount: 0,
      changePercent: 0,
      chart: [0, 0]
    };
    const stockConfig = window.StockDetailConfig || {
      symbol: requestedSymbol,
      asset: window.TradingMockData?.stockDetails?.[requestedSymbol] || window.TradingMockData?.stockDetails?.["فولاد"] || fallbackAsset
    };
    const stockSymbol = stockConfig.symbol || requestedSymbol;
    const stockAsset = stockConfig.asset || fallbackAsset;
    const chartWidth = 354;
    const chartTop = 8;
    const chartBottom = 195;
    const chartWrap = document.getElementById("chartWrap");
    const chartLine = document.getElementById("chartLine");
    const endpointDot = document.getElementById("endpointDot");
    const selectionLine = document.getElementById("selectionLine");
    const selectionDot = document.getElementById("selectionDot");
    const dailyChange = document.getElementById("dailyChange");
    const percentChange = document.getElementById("percentChange");
    const priceTimeLabel = document.getElementById("priceTimeLabel");
    const advancedChartButton = document.getElementById("advancedChartButton");
    const companyHeader = document.querySelector(".company-header");
    const topbarStockInfo = document.getElementById("topbarStockInfo");
    const mainStockPrice = document.getElementById("mainStockPrice");
    const topbarStockPrice = document.getElementById("topbarStockPrice");
    const livePriceDisplays = [mainStockPrice, topbarStockPrice];
    const priceRenderTimers = new WeakMap();
    let currentLivePrice = stockAsset.price;
    let displayedHeaderPrice = currentLivePrice;
    let currentPercentChange = stockAsset.changePercent;
    let priceTicksUntilPercentUpdate = randomPercentUpdateInterval();
    let isChartInteracting = false;
    let livePriceTimer;
    let activeRange = "1D";
    let mappedPoints = [];
    let toastTimer;
    const rangeLabels = {
      "1D": "الان",
      "1W": "هفته",
      "1M": "ماه",
      "3M": "3 ماه",
      "1Y": "سال"
    };

    const chartSeries = stockAsset.chart;
    const expandSeries = (factor, offset = 0) => chartSeries.map(value => Math.round(value * factor + offset));
    /* CHART DATA: Static prototype values for the selected symbol; no live market API is used. */
    const datasets = {
      "1D": chartSeries,
      "1W": expandSeries(1.002),
      "1M": expandSeries(1.01),
      "3M": expandSeries(0.98),
      "1Y": expandSeries(0.91)
    };

    const persianDigits = "0123456789";

    function toPersianNumber(value) {
      return String(value).replace(/\d/g, (digit) => persianDigits[digit]);
    }

    function formatRial(value) {
      return `${Math.round(value).toLocaleString("en-en")} ریال`;
    }

    function formatPrice(value) {
      return Math.round(value).toLocaleString("en-US");
    }

    function createStaticPriceCharacter(character) {
      const element = document.createElement("span");
      element.className = /\d/.test(character) ? "price-digit" : "price-character";
      element.textContent = character;
      return element;
    }

    function renderStaticPrice(container, value) {
      container.replaceChildren(
        ...Array.from(formatPrice(value), createStaticPriceCharacter),
        Object.assign(document.createElement("span"), {
          className: "price-currency",
          textContent: "ریال"
        })
      );
    }

    function renderAnimatedPrice(container, oldValue, newValue, options = {}) {
      const oldText = formatPrice(oldValue);
      const newText = formatPrice(newValue);
      const priceDirection = options.direction || (newValue > oldValue ? "up" : newValue < oldValue ? "down" : "neutral");
      window.clearTimeout(priceRenderTimers.get(container));

      if (oldText.length !== newText.length) {
        renderStaticPrice(container, newValue);
        return;
      }

      const characters = Array.from(newText).map((newCharacter, index) => {
        const oldCharacter = oldText[index];
        if (!/\d/.test(newCharacter) || newCharacter === oldCharacter) {
          return createStaticPriceCharacter(newCharacter);
        }

        const oldDigit = Number(oldCharacter);
        const newDigit = Number(newCharacter);
        const direction = newDigit === oldDigit
          ? (Math.random() > 0.5 ? "up" : "down")
          : (newDigit > oldDigit ? "up" : "down");
        const digit = document.createElement("span");
        const track = document.createElement("span");
        const values = direction === "up"
          ? [oldCharacter, newCharacter]
          : [newCharacter, oldCharacter];
        const highlightClass = priceDirection === "neutral" ? "" : ` is-updating price-${priceDirection}`;
        digit.className = `price-digit is-changing roll-${direction}${highlightClass}`;
        track.className = "price-digit-track";
        values.forEach((value) => {
          const face = document.createElement("span");
          face.textContent = value;
          track.appendChild(face);
        });
        digit.appendChild(track);
        return digit;
      });

      const currency = document.createElement("span");
      currency.className = "price-currency";
      currency.textContent = "ریال";
      container.replaceChildren(...characters, currency);
      priceRenderTimers.set(container, window.setTimeout(() => {
        renderStaticPrice(container, newValue);
      }, 840));
    }

    function setTopbarStockVisible(isVisible) {
      topbarStockInfo.classList.toggle("is-visible", isVisible);
      topbarStockInfo.setAttribute("aria-hidden", String(!isVisible));
    }

    function initStickyStockInfo() {
      const topbarHeight = document.querySelector(".topbar").getBoundingClientRect().height;
      const observer = new IntersectionObserver(([entry]) => {
        setTopbarStockVisible(!entry.isIntersecting);
      }, {
        root: null,
        rootMargin: `${-Math.round(topbarHeight)}px 0px 0px 0px`,
        threshold: 0
      });
      observer.observe(companyHeader);
    }

    function scheduleLivePriceUpdate() {
      const delay = 3000 + Math.random() * 2000;
      livePriceTimer = window.setTimeout(() => {
        const previousPrice = currentLivePrice;
        const movement = (Math.floor(Math.random() * 7) - 3) * 10 || 10;
        currentLivePrice = Math.max(7200, Math.min(7650, currentLivePrice + movement));
        const direction = currentLivePrice > previousPrice ? "up" : "down";
        renderAnimatedPrice(topbarStockPrice, previousPrice, currentLivePrice, { direction });
        if (!isChartInteracting) {
          renderAnimatedPrice(mainStockPrice, displayedHeaderPrice, currentLivePrice, { direction });
          displayedHeaderPrice = currentLivePrice;
        }
        priceTicksUntilPercentUpdate -= 1;
        if (priceTicksUntilPercentUpdate <= 0) {
          updatePercentChange();
          priceTicksUntilPercentUpdate = randomPercentUpdateInterval();
        }
        scheduleLivePriceUpdate();
      }, delay);
    }

    function initLivePriceSimulation() {
      livePriceDisplays.forEach((container) => renderStaticPrice(container, currentLivePrice));
      scheduleLivePriceUpdate();
    }

    function randomPercentUpdateInterval() {
      return 3 + Math.floor(Math.random() * 4);
    }

    function pulsePercentChange() {
      percentChange.classList.remove("is-pulsing");
      requestAnimationFrame(() => percentChange.classList.add("is-pulsing"));
    }

    function updatePercentChange() {
      const adjustment = (0.04 + Math.random() * 0.14) * (Math.random() > 0.5 ? 1 : -1);
      currentPercentChange = Math.max(-4.5, Math.min(4.5, currentPercentChange + adjustment));
      const positive = currentPercentChange >= 0;
      const absolutePercent = Math.abs(currentPercentChange).toFixed(2);
      const rialChange = Math.round(Math.abs(currentLivePrice * currentPercentChange / 100) / 10) * 10;
      percentChange.textContent = `${positive ? "▲" : "▼"} ${rialChange.toLocaleString("en-US")} ریال (%${absolutePercent}${positive ? "+" : "-"})`;
      percentChange.classList.toggle("is-positive", positive);
      percentChange.classList.toggle("is-negative", !positive);
      dailyChange.setAttribute("aria-label", `${rialChange} ریال، معادل ${absolutePercent} درصد ${positive ? "افزایش" : "کاهش"}`);
      pulsePercentChange();
    }

    function mapData(values) {
      const minimum = Math.min(...values);
      const maximum = Math.max(...values);
      const spread = maximum - minimum || 1;
      return values.map((price, index) => ({
        price,
        x: (index / (values.length - 1)) * chartWidth,
        y: chartBottom - ((price - minimum) / spread) * (chartBottom - chartTop)
      }));
    }

    function smoothPath(points) {
      let path = `M ${points[0].x.toFixed(2)} ${points[0].y.toFixed(2)}`;
      for (let index = 1; index < points.length; index += 1) {
        path += ` L ${points[index].x.toFixed(2)} ${points[index].y.toFixed(2)}`;
      }
      return path;
    }

    function clearChartSelection() {
      selectionLine.setAttribute("visibility", "hidden");
      selectionDot.setAttribute("visibility", "hidden");
      chartWrap.classList.remove("is-interacting");
    }

    function replayChartAnimation() {
      const pathLength = Math.max(1, chartLine.getTotalLength());
      chartLine.style.setProperty("--chart-path-length", pathLength);
      chartLine.style.strokeDasharray = pathLength;
      chartLine.classList.remove("is-drawing");
      requestAnimationFrame(() => {
        chartLine.classList.add("is-drawing");
      });
    }

    function initChartDrawAnimation() {
      chartLine.addEventListener("animationend", () => {
        chartLine.classList.remove("is-drawing");
        chartLine.style.strokeDasharray = "";
      });
    }

    function drawChart(range) {
      mappedPoints = mapData(datasets[range]);
      chartLine.setAttribute("d", smoothPath(mappedPoints));
      const endpoint = mappedPoints[mappedPoints.length - 1];
      endpointDot.setAttribute("cx", endpoint.x);
      endpointDot.setAttribute("cy", endpoint.y);
      clearChartSelection();
      requestAnimationFrame(replayChartAnimation);
    }

    function pointTime(index) {
      const minutes = 570 + Math.round((index / (mappedPoints.length - 1)) * 390);
      const hour24 = Math.floor(minutes / 60);
      return `${String(hour24).padStart(2, "0")}:${String(minutes % 60).padStart(2, "0")}`;
    }

    function getNearestChartPoint(clientX) {
      const rect = chartWrap.getBoundingClientRect();
      const localX = Math.max(0, Math.min(rect.width, clientX - rect.left));
      const index = Math.round((localX / rect.width) * (mappedPoints.length - 1));
      return { ...mappedPoints[index], index };
    }

    function setHeaderPriceFromChartPoint(point) {
      isChartInteracting = true;
      chartWrap.classList.add("is-interacting");
      const direction = point.price > displayedHeaderPrice ? "up" : point.price < displayedHeaderPrice ? "down" : "neutral";
      renderAnimatedPrice(mainStockPrice, displayedHeaderPrice, point.price, { direction });
      displayedHeaderPrice = point.price;
      priceTimeLabel.textContent = pointTime(point.index);
      priceTimeLabel.classList.add("is-hover-time");
    }

    function selectPoint(clientX) {
      const point = getNearestChartPoint(clientX);
      selectionLine.setAttribute("x1", point.x);
      selectionLine.setAttribute("x2", point.x);
      selectionLine.setAttribute("visibility", "visible");
      selectionDot.setAttribute("cx", point.x);
      selectionDot.setAttribute("cy", point.y);
      selectionDot.setAttribute("visibility", "visible");
      setHeaderPriceFromChartPoint(point);
    }

    function restoreLiveHeaderPrice() {
      if (!isChartInteracting) return;
      isChartInteracting = false;
      clearChartSelection();
      const direction = currentLivePrice > displayedHeaderPrice ? "up" : currentLivePrice < displayedHeaderPrice ? "down" : "neutral";
      renderAnimatedPrice(mainStockPrice, displayedHeaderPrice, currentLivePrice, { direction });
      displayedHeaderPrice = currentLivePrice;
      priceTimeLabel.textContent = "امروز";
      priceTimeLabel.classList.remove("is-hover-time");
    }

    function initChartTimeframeTabs() {
      document.querySelectorAll(".range-tab[data-range]").forEach((tab) => {
        tab.addEventListener("click", () => {
          document.querySelectorAll(".range-tab[data-range]").forEach((item) => {
            item.classList.remove("is-active");
            item.setAttribute("aria-selected", "false");
          });
          tab.classList.add("is-active");
          tab.setAttribute("aria-selected", "true");
          activeRange = tab.dataset.range;
          drawChart(activeRange);
        });
      });
    }

    function initChartPointerInteraction() {
      chartWrap.addEventListener("pointerdown", (event) => {
        chartWrap.setPointerCapture(event.pointerId);
        selectPoint(event.clientX);
      });
      chartWrap.addEventListener("pointermove", (event) => {
        if (event.pointerType === "mouse" || event.buttons === 1 || event.pointerType === "touch") {
          selectPoint(event.clientX);
        }
      });
      chartWrap.addEventListener("pointerup", restoreLiveHeaderPrice);
      chartWrap.addEventListener("pointercancel", restoreLiveHeaderPrice);
      chartWrap.addEventListener("pointerleave", restoreLiveHeaderPrice);
      chartWrap.addEventListener("lostpointercapture", restoreLiveHeaderPrice);
      document.addEventListener("pointermove", (event) => {
        if (isChartInteracting && event.pointerType === "mouse" && !chartWrap.contains(event.target)) {
          restoreLiveHeaderPrice();
        }
      });
      window.addEventListener("blur", restoreLiveHeaderPrice);
    }

    function initAdvancedChartNavigation() {
      advancedChartButton.addEventListener("click", () => {
        window.location.href = `./advanced-chart.html?symbol=${encodeURIComponent(stockSymbol)}`;
      });
    }

    /* INTERACTION LOGIC */
    const chartViewToggle = document.getElementById("chartViewToggle");
    const marketViewLabel = document.getElementById("marketViewLabel");
    const chartPanel = document.getElementById("chartPanel");
    const orderBookPanel = document.getElementById("orderBookPanel");
    let currentView = "orderbook";

    function setMarketView(view) {
      const showBook = view === "orderbook";
      const visiblePanel = showBook ? orderBookPanel : chartPanel;
      currentView = showBook ? "orderbook" : "chart";
      chartPanel.hidden = showBook;
      orderBookPanel.hidden = !showBook;
      chartPanel.setAttribute("aria-hidden", String(showBook));
      orderBookPanel.setAttribute("aria-hidden", String(!showBook));
      marketViewLabel.textContent = showBook ? "۵ مظنه برتر" : "نمودار قیمت";
      const nextAction = showBook ? "نمایش نمودار" : "نمایش عرضه و تقاضا";
      chartViewToggle.setAttribute("aria-label", nextAction);
      chartViewToggle.setAttribute("title", nextAction);
      visiblePanel.classList.remove("is-entering");
      requestAnimationFrame(() => visiblePanel.classList.add("is-entering"));
      if (!showBook) requestAnimationFrame(() => drawChart(activeRange));
    }

    chartPanel.addEventListener("animationend", () => chartPanel.classList.remove("is-entering"));
    orderBookPanel.addEventListener("animationend", () => orderBookPanel.classList.remove("is-entering"));

    chartViewToggle.addEventListener("click", () => {
      setMarketView(currentView === "orderbook" ? "chart" : "orderbook");
    });

    function showToast(message) {
      const toast = document.getElementById("toast");
      toast.textContent = message;
      toast.classList.add("is-visible");
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => toast.classList.remove("is-visible"), 2500);
    }

    const tradeButton = document.getElementById("tradeButton");
    const tradeBar = document.querySelector(".trade-bar");
    const tradeActionMenu = document.getElementById("tradeActionMenu");
    const tradeActionBackdrop = document.getElementById("tradeActionBackdrop");
    const buyActionButton = document.getElementById("buyActionButton");
    const sellActionButton = document.getElementById("sellActionButton");
    const orderActionButton = document.getElementById("orderActionButton");
    const tradeScreens = {
      buy: document.getElementById("buyTradeScreen"),
      sell: document.getElementById("sellTradeScreen"),
      option: document.getElementById("optionTradeScreen")
    };
    let activeTradeScreen = null;
    let tradeReturnFocus = tradeButton;

    function syncBodyScrollLock() {
      const tradeScreenOpen = Object.values(tradeScreens).some((screen) => !screen.hidden);
      const overlayOpen = tradeScreenOpen || !marketDepthModal.hidden;
      document.body.classList.toggle("modal-open", overlayOpen);
    }

    function setTradeActionMenu(open, restoreFocus = false) {
      tradeActionMenu.classList.toggle("is-open", open);
      tradeActionBackdrop.classList.toggle("is-open", open);
      tradeActionMenu.setAttribute("aria-hidden", String(!open));
      tradeActionMenu.inert = !open;
      tradeButton.setAttribute("aria-expanded", String(open));
      tradeButton.textContent = open ? "بستن" : "معامله";
      tradeButton.setAttribute("aria-label", open ? "بستن منوی معامله" : "باز کردن منوی معامله");
      if (restoreFocus) tradeButton.focus();
    }

    function openTradeActionMenu() {
      if (!marketDepthModal.hidden) closeMarketDepthModal(false);
      closeAllTradeOverlays(false);
      tradeReturnFocus = document.activeElement;
      setTradeActionMenu(true);
      buyActionButton.focus();
    }

    function closeTradeActionMenu(restoreFocus = true) {
      setTradeActionMenu(false, restoreFocus);
    }

    function toggleTradeActionMenu() {
      if (tradeActionMenu.classList.contains("is-open")) {
        closeTradeActionMenu();
      } else {
        openTradeActionMenu();
      }
    }

    function openTradeScreen(type) {
      closeTradeActionMenu(false);
      activeTradeScreen = tradeScreens[type];
      if (!activeTradeScreen) return;
      activeTradeScreen.hidden = false;
      syncBodyScrollLock();
      activeTradeScreen.querySelector("[data-close-trade-screen]").focus();
    }

    function closeTradeScreen(restoreFocus = true) {
      Object.values(tradeScreens).forEach((screen) => {
        screen.hidden = true;
      });
      activeTradeScreen = null;
      syncBodyScrollLock();
      if (restoreFocus && tradeReturnFocus) tradeReturnFocus.focus();
    }

    function closeAllTradeOverlays(restoreFocus = true) {
      setTradeActionMenu(false);
      Object.values(tradeScreens).forEach((screen) => {
        screen.hidden = true;
      });
      activeTradeScreen = null;
      syncBodyScrollLock();
      if (restoreFocus && tradeReturnFocus) tradeReturnFocus.focus();
    }

    tradeButton.addEventListener("click", toggleTradeActionMenu);
    tradeActionBackdrop.addEventListener("click", () => closeTradeActionMenu());
    tradeBar.addEventListener("click", (event) => {
      if (tradeActionMenu.classList.contains("is-open") && !event.target.closest(".trade-fab")) {
        closeTradeActionMenu();
      }
    });
    buyActionButton.addEventListener("click", () => {
      window.location.href = `./trade-ticket.html?symbol=${encodeURIComponent(stockSymbol)}&side=buy`;
    });
    sellActionButton.addEventListener("click", () => {
      window.location.href = `./trade-ticket.html?symbol=${encodeURIComponent(stockSymbol)}&side=sell`;
    });
    orderActionButton.addEventListener("click", () => {
      window.location.href = `./trade-ticket.html?symbol=${encodeURIComponent(stockSymbol)}&side=buy`;
    });

    document.querySelectorAll("[data-close-trade-screen]").forEach((button) => {
      button.addEventListener("click", () => closeTradeScreen());
    });

    document.querySelectorAll("[data-prototype-submit]").forEach((button) => {
      button.addEventListener("click", () => {
        showToast("این فقط یک نمونه اولیه است و هیچ سفارش واقعی ثبت نشده است.");
      });
    });

    const showAllQuotes = document.getElementById("showAllQuotes");
    const marketDepthModal = document.getElementById("marketDepthModal");
    const marketDepthClose = document.getElementById("marketDepthClose");
    const marketDepthOverlay = document.getElementById("marketDepthOverlay");
    const depthChart = document.getElementById("depthChart");
    let depthChartDrawn = false;
    let modalReturnFocus = null;

    function drawDepthChart() {
      if (depthChartDrawn) return;
      const namespace = "http://www.w3.org/2000/svg";
      const bidDepth = [12, 20, 31, 43, 58, 68, 77, 85, 92, 98];
      const askDepth = [10, 18, 27, 39, 52, 63, 73, 82, 91, 100];

      function pathFor(values, startX, direction) {
        return values.map((value, index) => {
          const x = startX + direction * index * 17;
          const y = 104 - value * 0.82;
          return `${index === 0 ? "M" : "L"} ${x} ${y}`;
        }).join(" ");
      }

      function addPath(d, finalX, stroke, fill) {
        const area = document.createElementNS(namespace, "path");
        area.setAttribute("d", `${d} L ${finalX} 108 L 177 108 Z`);
        area.setAttribute("fill", fill);
        depthChart.appendChild(area);
        const line = document.createElementNS(namespace, "path");
        line.setAttribute("d", d);
        line.setAttribute("fill", "none");
        line.setAttribute("stroke", stroke);
        line.setAttribute("stroke-width", "2");
        line.setAttribute("stroke-linecap", "round");
        line.setAttribute("stroke-linejoin", "round");
        depthChart.appendChild(line);
      }

      const centerLine = document.createElementNS(namespace, "line");
      centerLine.setAttribute("x1", "177");
      centerLine.setAttribute("x2", "177");
      centerLine.setAttribute("y1", "12");
      centerLine.setAttribute("y2", "108");
      centerLine.setAttribute("stroke", "#deded9");
      centerLine.setAttribute("stroke-dasharray", "3 4");
      depthChart.appendChild(centerLine);

      addPath(pathFor(bidDepth, 177, -1), 24, "#197a4b", "rgba(25,122,75,0.08)");
      addPath(pathFor(askDepth, 177, 1), 330, "#d65d32", "rgba(214,93,50,0.08)");
      depthChartDrawn = true;
    }

    function openMarketDepthModal() {
      closeAllTradeOverlays(false);
      modalReturnFocus = document.activeElement;
      marketDepthModal.hidden = false;
      syncBodyScrollLock();
      drawDepthChart();
      marketDepthClose.focus();
    }

    function closeMarketDepthModal(restoreFocus = true) {
      marketDepthModal.hidden = true;
      syncBodyScrollLock();
      if (restoreFocus && modalReturnFocus) modalReturnFocus.focus();
    }

    showAllQuotes.addEventListener("click", openMarketDepthModal);
    marketDepthClose.addEventListener("click", () => closeMarketDepthModal());
    marketDepthOverlay.addEventListener("click", () => closeMarketDepthModal());

    function trapFocus(event, container) {
      const focusable = Array.from(container.querySelectorAll(
        "button:not([disabled]):not([tabindex='-1']), [href], [tabindex]:not([tabindex='-1'])"
      ));
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener("keydown", (event) => {
      const tradeScreenOpen = activeTradeScreen && !activeTradeScreen.hidden;
      if (event.key === "Escape") {
        if (tradeScreenOpen) {
          event.preventDefault();
          closeTradeScreen();
        } else if (tradeActionMenu.classList.contains("is-open")) {
          event.preventDefault();
          closeTradeActionMenu();
        } else if (!marketDepthModal.hidden) {
          event.preventDefault();
          closeMarketDepthModal();
        }
      }
      if (event.key === "Tab") {
        if (tradeScreenOpen) {
          trapFocus(event, activeTradeScreen);
        } else if (tradeActionMenu.classList.contains("is-open")) {
          trapFocus(event, tradeActionMenu);
        } else if (!marketDepthModal.hidden) {
          trapFocus(event, marketDepthModal);
        }
      }
    });

    const watchButton = document.getElementById("watchButton");
    watchButton.addEventListener("click", () => {
      const active = watchButton.classList.toggle("is-active");
      watchButton.textContent = active ? "✓" : "＋";
      watchButton.setAttribute("aria-pressed", String(active));
      watchButton.setAttribute("aria-label", active ? `حذف ${stockSymbol} از دیده‌بان` : `افزودن ${stockSymbol} به دیده‌بان`);
      showToast(active ? `${stockSymbol} به دیده‌بان اضافه شد.` : `${stockSymbol} از دیده‌بان حذف شد.`);
    });

    const aboutExtra = document.getElementById("aboutExtra");
    const showMoreAbout = document.getElementById("showMoreAbout");
    showMoreAbout.addEventListener("click", () => {
      const visible = aboutExtra.classList.toggle("is-visible");
      showMoreAbout.textContent = visible ? "نمایش کمتر" : "نمایش بیشتر";
      showMoreAbout.setAttribute("aria-expanded", String(visible));
    });

    document.querySelectorAll(".prototype-action, .teaser-action").forEach((button) => {
      button.addEventListener("click", () => showToast("این عملکرد فقط برای نمایش نمونه اولیه است."));
    });

    const backButton = document.querySelector(".back-button");
    backButton?.addEventListener("click", () => {
      const hasInternalReferrer = document.referrer && new URL(document.referrer, window.location.href).origin === window.location.origin;
      if (hasInternalReferrer) {
        window.location.href = document.referrer;
        return;
      }
      if (window.history.length > 1) {
        window.history.back();
        return;
      }
      window.location.href = "./index.html";
    });

    document.querySelectorAll(".bottom-nav button").forEach((button) => {
      button.addEventListener("click", () => {
        closeTradeActionMenu(false);
        const destinations = {
          "بازار": "./index.html",
          "خانه": "./index.html",
          "دیده‌بان": "./watchlist.html",
          "پرتفوی": "./portfolio.html",
          "سفارش‌ها": "./order-status.html",
          "حساب کاربری": "./account.html"
        };
        const destination = destinations[button.dataset.nav];
        if (destination) {
          window.location.href = destination;
          return;
        }
        document.querySelectorAll(".bottom-nav button").forEach((item) => {
          item.classList.remove("is-active");
          item.removeAttribute("aria-current");
        });
        button.classList.add("is-active");
        button.setAttribute("aria-current", "page");
      });
    });

    setMarketView("orderbook");
    initStickyStockInfo();
    initLivePriceSimulation();
    initChartDrawAnimation();
    initChartTimeframeTabs();
    initChartPointerInteraction();
    initAdvancedChartNavigation();
    percentChange.addEventListener("animationend", () => percentChange.classList.remove("is-pulsing"));
