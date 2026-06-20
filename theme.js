(function () {
  const accents = {
    orange: { color: "#F58220", soft: "#fff0e4", strong: "#c85f09" },
    green: { color: "#00A36C", soft: "#e4f7f0", strong: "#007d53" },
    blue: { color: "#2962FF", soft: "#e9efff", strong: "#1747cc" }
  };
  const validThemes = new Set(["light", "dark", "system"]);
  const validAccents = new Set(Object.keys(accents));

  function resolvedTheme(mode) {
    if (mode !== "system") return mode;
    if (typeof window.matchMedia !== "function") return "light";
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }

  function readStorage(key, fallback = null) {
    try {
      const value = window.localStorage.getItem(key);
      return value === null ? fallback : value;
    } catch (error) {
      return fallback;
    }
  }

  function writeStorage(key, value) {
    try {
      window.localStorage.setItem(key, value);
    } catch (error) {
      // Storage can be unavailable for direct file URLs or strict privacy modes.
    }
  }

  function readJsonStorage(key) {
    try {
      return JSON.parse(readStorage(key, "null"));
    } catch (error) {
      return null;
    }
  }

  function applyTheme() {
    const savedMode = readStorage("trading-theme", "light");
    const savedAccent = readStorage("trading-accent", "orange");
    const mode = validThemes.has(savedMode) ? savedMode : "light";
    const accentName = validAccents.has(savedAccent) ? savedAccent : "orange";
    if (savedMode !== mode) writeStorage("trading-theme", mode);
    if (savedAccent !== accentName) writeStorage("trading-accent", accentName);
    const accent = accents[accentName] || accents.orange;
    document.documentElement.dataset.theme = resolvedTheme(mode);
    document.documentElement.dataset.themeMode = mode;
    document.documentElement.dataset.accent = accentName;
    document.documentElement.style.setProperty("--accent-color", accent.color);
    document.documentElement.style.setProperty("--accent-color-soft", accent.soft);
    document.documentElement.style.setProperty("--accent-color-strong", accent.strong);
    document.documentElement.style.setProperty("--button-primary-bg", accent.color);
    document.documentElement.style.setProperty("--focus-ring-color", `${accent.color}40`);
  }

  window.TradingTheme = {
    accents,
    applyTheme,
    setTheme(mode) {
      writeStorage("trading-theme", validThemes.has(mode) ? mode : "light");
      applyTheme();
    },
    setAccent(accent) {
      writeStorage("trading-accent", validAccents.has(accent) ? accent : "orange");
      applyTheme();
    },
    applyStockAccent(performance) {
      const now = Date.now();
      const stored = readJsonStorage("stock-context-accent");
      const desired = performance < 0 ? "#d65d32" : performance > 0 ? "#00A36C" : null;
      let contextual = stored && stored.expires > now && stored.color === desired ? stored.color : desired;
      if (!stored || stored.expires <= now || stored.color !== desired) {
        if (contextual) writeStorage("stock-context-accent", JSON.stringify({ color: contextual, expires: now + 600000 }));
      }
      if (contextual) {
        document.documentElement.style.setProperty("--accent-color", contextual);
        document.documentElement.style.setProperty("--button-primary-bg", contextual);
        document.documentElement.style.setProperty("--focus-ring-color", `${contextual}40`);
      }
    }
  };

  applyTheme();
  const colorScheme = typeof window.matchMedia === "function"
    ? window.matchMedia("(prefers-color-scheme: dark)")
    : null;
  const handleColorSchemeChange = () => {
    if (readStorage("trading-theme", "light") === "system") applyTheme();
  };
  if (colorScheme && typeof colorScheme.addEventListener === "function") {
    colorScheme.addEventListener("change", handleColorSchemeChange);
  } else if (colorScheme && typeof colorScheme.addListener === "function") {
    colorScheme.addListener(handleColorSchemeChange);
  }
})();
