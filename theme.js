(function () {
  const accents = {
    green: { color: "#00B806", soft: "#EAF8EB", strong: "#009A05", hover: "#00A906" },
    blue: { color: "#1570EF", soft: "#EFF8FF", strong: "#175CD3", hover: "#175CD3" },
    amber: { color: "#F79009", soft: "#FFFAEB", strong: "#B54708", hover: "#DC6803" }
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
    const savedAccent = readStorage("trading-accent", "green");
    const mode = validThemes.has(savedMode) ? savedMode : "light";
    const accentName = validAccents.has(savedAccent) ? savedAccent : "green";
    if (savedMode !== mode) writeStorage("trading-theme", mode);
    if (savedAccent !== accentName) writeStorage("trading-accent", accentName);
    const accent = accents[accentName] || accents.green;
    document.documentElement.dataset.theme = resolvedTheme(mode);
    document.documentElement.dataset.themeMode = mode;
    document.documentElement.dataset.accent = accentName;
    document.documentElement.style.setProperty("--accent-color", accent.color);
    document.documentElement.style.setProperty("--accent-color-soft", accent.soft);
    document.documentElement.style.setProperty("--accent-color-strong", accent.strong);
    document.documentElement.style.setProperty("--button-primary-bg", accent.color);
    document.documentElement.style.setProperty("--focus-ring-color", `${accent.color}40`);
    document.documentElement.style.setProperty("--pds-color-action-primary", accent.color);
    document.documentElement.style.setProperty("--pds-color-action-primary-hover", accent.hover || accent.color);
    document.documentElement.style.setProperty("--pds-color-action-primary-pressed", accent.strong);
    document.documentElement.style.setProperty("--pds-color-action-primary-surface", accent.soft);
  }

  window.TradingTheme = {
    accents,
    applyTheme,
    setTheme(mode) {
      writeStorage("trading-theme", validThemes.has(mode) ? mode : "light");
      applyTheme();
    },
    setAccent(accent) {
      writeStorage("trading-accent", validAccents.has(accent) ? accent : "green");
      applyTheme();
    },
    applyStockAccent(performance) {
      const now = Date.now();
      const stored = readJsonStorage("stock-context-accent");
      const desired = performance < 0 ? "#D92D20" : performance > 0 ? "#00B806" : null;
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
