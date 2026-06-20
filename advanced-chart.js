const namespace = "http://www.w3.org/2000/svg";
const chart = document.getElementById("advancedChart");
const grid = document.getElementById("advancedGrid");
const candlesGroup = document.getElementById("advancedCandles");
const priceAxis = document.getElementById("advancedPriceAxis");
const chartArea = document.getElementById("advancedChartArea");
const crosshairX = document.getElementById("advancedCrosshairX");
const crosshairY = document.getElementById("advancedCrosshairY");
const ohlcLabel = document.getElementById("advancedOhlc");
const priceLabel = document.getElementById("advancedPrice");
const params = new URLSearchParams(window.location.search);
const symbol = params.get("symbol") || "فولاد";
const asset = window.TradingMockData?.stockDetails?.[symbol] || window.TradingMockData?.stockDetails?.["فولاد"];
const contextualColor = asset.changePercent > 0 ? "#00A36C" : asset.changePercent < 0 ? "#d65d32" : "#2962FF";
document.documentElement.style.setProperty("--negative-accent", contextualColor);
document.documentElement.style.setProperty("--chart-accent-color", contextualColor);
document.getElementById("advancedSymbol").textContent = symbol;
document.getElementById("advancedCompany").textContent = `${asset.name} · بورس`;
document.getElementById("advancedHeading").textContent = `${symbol} · 15`;
document.getElementById("advancedChange").textContent = `${asset.changePercent > 0 ? "+" : ""}${asset.changePercent.toFixed(2)}%`;
document.title = `نمودار پیشرفته ${symbol}`;
let candleCount = 34;
let chartType = "candles";
let candles = [];

function createSvgElement(tag, attributes = {}) {
  const element = document.createElementNS(namespace, tag);
  Object.entries(attributes).forEach(([name, value]) => element.setAttribute(name, value));
  return element;
}

function createMockCandles(count) {
  let close = asset.price - asset.changeAmount;
  const range = Math.max(30, Math.round(asset.price * 0.03));
  return Array.from({ length: count }, (_, index) => {
    const open = close;
    close = Math.max(asset.price - range, Math.min(asset.price + range, open + (Math.floor(Math.random() * 9) - 4) * Math.max(1, Math.round(asset.price / 800))));
    const high = Math.max(open, close) + (1 + Math.floor(Math.random() * 4)) * Math.max(1, Math.round(asset.price / 1000));
    const low = Math.min(open, close) - (1 + Math.floor(Math.random() * 4)) * Math.max(1, Math.round(asset.price / 1000));
    return { index, open, high, low, close };
  });
}

function renderGrid() {
  grid.replaceChildren();
  for (let row = 1; row < 6; row += 1) {
    grid.appendChild(createSvgElement("line", {
      class: "advanced-grid-line",
      x1: 0, x2: 900, y1: row * 80, y2: row * 80
    }));
  }
  for (let column = 1; column < 8; column += 1) {
    grid.appendChild(createSvgElement("line", {
      class: "advanced-grid-line",
      y1: 0, y2: 480, x1: column * 112.5, x2: column * 112.5
    }));
  }
}

function renderPriceAxis(minimum, maximum) {
  priceAxis.replaceChildren();
  for (let index = 0; index < 6; index += 1) {
    const value = maximum - (index / 5) * (maximum - minimum);
    const label = document.createElement("span");
    label.textContent = Math.round(value).toLocaleString("en-US");
    priceAxis.appendChild(label);
  }
}

function renderChart() {
  candles = createMockCandles(candleCount);
  candlesGroup.replaceChildren();
  const minimum = Math.min(...candles.map((item) => item.low)) - 20;
  const maximum = Math.max(...candles.map((item) => item.high)) + 20;
  const scaleY = (value) => 455 - ((value - minimum) / (maximum - minimum)) * 430;
  const step = 870 / candles.length;
  const bodyWidth = Math.max(3, step * 0.58);

  if (chartType === "line") {
    const pathData = candles.map((item, index) => {
      const x = 15 + index * step + step / 2;
      return `${index ? "L" : "M"} ${x} ${scaleY(item.close)}`;
    }).join(" ");
    candlesGroup.appendChild(createSvgElement("path", {
      d: pathData,
      fill: "none",
      stroke: "var(--chart-accent-color)",
      "stroke-width": 2,
      "vector-effect": "non-scaling-stroke"
    }));
  } else {
    candles.forEach((item, index) => {
      const x = 15 + index * step + step / 2;
      const className = item.close >= item.open ? "advanced-candle-up" : "advanced-candle-down";
      candlesGroup.appendChild(createSvgElement("line", {
        class: `${className} advanced-candle-wick`,
        x1: x, x2: x, y1: scaleY(item.high), y2: scaleY(item.low)
      }));
      candlesGroup.appendChild(createSvgElement("rect", {
        class: className,
        x: x - bodyWidth / 2,
        y: Math.min(scaleY(item.open), scaleY(item.close)),
        width: bodyWidth,
        height: Math.max(2, Math.abs(scaleY(item.open) - scaleY(item.close))),
        rx: 1
      }));
    });
  }

  renderPriceAxis(minimum, maximum);
  const latest = candles[candles.length - 1];
  priceLabel.textContent = `${latest.close.toLocaleString("en-US")} ریال`;
  ohlcLabel.textContent = `O ${latest.open} H ${latest.high} L ${latest.low} C ${latest.close}`;
}

function updateCrosshair(event) {
  const rect = chart.getBoundingClientRect();
  const x = Math.max(0, Math.min(rect.width, event.clientX - rect.left));
  const y = Math.max(0, Math.min(rect.height, event.clientY - rect.top));
  const svgX = x / rect.width * 900;
  const svgY = y / rect.height * 480;
  crosshairX.setAttribute("y1", svgY);
  crosshairX.setAttribute("y2", svgY);
  crosshairY.setAttribute("x1", svgX);
  crosshairY.setAttribute("x2", svgX);
  crosshairX.setAttribute("visibility", "visible");
  crosshairY.setAttribute("visibility", "visible");
  const index = Math.min(candles.length - 1, Math.max(0, Math.round((svgX - 15) / (870 / candles.length))));
  const item = candles[index];
  ohlcLabel.textContent = `O ${item.open} H ${item.high} L ${item.low} C ${item.close}`;
}

function hideCrosshair() {
  crosshairX.setAttribute("visibility", "hidden");
  crosshairY.setAttribute("visibility", "hidden");
}

document.getElementById("advancedBackButton").addEventListener("click", () => {
  if (window.history.length > 1) window.history.back();
  else window.location.href = `./stock-detail.html?symbol=${encodeURIComponent(symbol)}`;
});

document.getElementById("chartTypeButton").addEventListener("click", () => {
  chartType = chartType === "candles" ? "line" : "candles";
  renderChart();
});

document.querySelectorAll(".advanced-timeframes button").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".advanced-timeframes button").forEach((item) => item.classList.remove("is-active"));
    button.classList.add("is-active");
    candleCount = Number(button.dataset.count);
    renderChart();
  });
});

document.querySelectorAll(".advanced-toolbar button").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".advanced-toolbar button").forEach((item) => item.classList.remove("is-active"));
    button.classList.add("is-active");
    if (button.dataset.tool === "reset") renderChart();
  });
});

chartArea.addEventListener("pointermove", updateCrosshair);
chartArea.addEventListener("pointerleave", hideCrosshair);
chartArea.addEventListener("pointerup", hideCrosshair);

renderGrid();
renderChart();
