import { createContext, useContext, useState, useEffect } from "react";

const ThemeContext = createContext(null);

export const COLOR_THEMES = [
  {
    id: "violet",
    label: "Violet",
    swatch: "#7c3aed",
    endSwatch: "#4f46e5",
    light: {
      "--primary": "#7c3aed",
      "--primary-end": "#4f46e5",
      "--primary-foreground": "#ffffff",
      "--primary-soft": "rgba(124, 58, 237, 0.12)",
      "--primary-border": "rgba(124, 58, 237, 0.34)",
      "--primary-glow": "rgba(124, 58, 237, 0.32)",
      "--accent": "rgba(124, 58, 237, 0.1)",
      "--accent-foreground": "#6d28d9",
      "--ring": "#7c3aed",
    },
    dark: {
      "--primary": "#8b5cf6",
      "--primary-end": "#6366f1",
      "--primary-foreground": "#ffffff",
      "--primary-soft": "rgba(139, 92, 246, 0.18)",
      "--primary-border": "rgba(139, 92, 246, 0.38)",
      "--primary-glow": "rgba(139, 92, 246, 0.36)",
      "--accent": "rgba(139, 92, 246, 0.18)",
      "--accent-foreground": "#c4b5fd",
      "--ring": "#8b5cf6",
    },
  },
  {
    id: "ocean",
    label: "Océan",
    swatch: "#2563eb",
    endSwatch: "#0284c7",
    light: {
      "--primary": "#2563eb",
      "--primary-end": "#0284c7",
      "--primary-foreground": "#ffffff",
      "--primary-soft": "rgba(37, 99, 235, 0.12)",
      "--primary-border": "rgba(37, 99, 235, 0.34)",
      "--primary-glow": "rgba(37, 99, 235, 0.3)",
      "--accent": "rgba(37, 99, 235, 0.1)",
      "--accent-foreground": "#1d4ed8",
      "--ring": "#2563eb",
    },
    dark: {
      "--primary": "#3b82f6",
      "--primary-end": "#0ea5e9",
      "--primary-foreground": "#ffffff",
      "--primary-soft": "rgba(59, 130, 246, 0.18)",
      "--primary-border": "rgba(59, 130, 246, 0.38)",
      "--primary-glow": "rgba(59, 130, 246, 0.35)",
      "--accent": "rgba(59, 130, 246, 0.18)",
      "--accent-foreground": "#93c5fd",
      "--ring": "#3b82f6",
    },
  },
  {
    id: "emerald",
    label: "Émeraude",
    swatch: "#059669",
    endSwatch: "#0d9488",
    light: {
      "--primary": "#059669",
      "--primary-end": "#0d9488",
      "--primary-foreground": "#ffffff",
      "--primary-soft": "rgba(5, 150, 105, 0.12)",
      "--primary-border": "rgba(5, 150, 105, 0.34)",
      "--primary-glow": "rgba(5, 150, 105, 0.28)",
      "--accent": "rgba(5, 150, 105, 0.1)",
      "--accent-foreground": "#047857",
      "--ring": "#059669",
    },
    dark: {
      "--primary": "#10b981",
      "--primary-end": "#14b8a6",
      "--primary-foreground": "#052e23",
      "--primary-soft": "rgba(16, 185, 129, 0.18)",
      "--primary-border": "rgba(16, 185, 129, 0.38)",
      "--primary-glow": "rgba(16, 185, 129, 0.32)",
      "--accent": "rgba(16, 185, 129, 0.18)",
      "--accent-foreground": "#6ee7b7",
      "--ring": "#10b981",
    },
  },
  {
    id: "amber",
    label: "Ambre",
    swatch: "#d97706",
    endSwatch: "#ea580c",
    light: {
      "--primary": "#d97706",
      "--primary-end": "#ea580c",
      "--primary-foreground": "#ffffff",
      "--primary-soft": "rgba(217, 119, 6, 0.12)",
      "--primary-border": "rgba(217, 119, 6, 0.36)",
      "--primary-glow": "rgba(217, 119, 6, 0.28)",
      "--accent": "rgba(217, 119, 6, 0.1)",
      "--accent-foreground": "#b45309",
      "--ring": "#d97706",
    },
    dark: {
      "--primary": "#f59e0b",
      "--primary-end": "#f97316",
      "--primary-foreground": "#1c1003",
      "--primary-soft": "rgba(245, 158, 11, 0.18)",
      "--primary-border": "rgba(245, 158, 11, 0.38)",
      "--primary-glow": "rgba(245, 158, 11, 0.3)",
      "--accent": "rgba(245, 158, 11, 0.18)",
      "--accent-foreground": "#fcd34d",
      "--ring": "#f59e0b",
    },
  },
  {
    id: "rose",
    label: "Rubis",
    swatch: "#e11d48",
    endSwatch: "#db2777",
    light: {
      "--primary": "#e11d48",
      "--primary-end": "#db2777",
      "--primary-foreground": "#ffffff",
      "--primary-soft": "rgba(225, 29, 72, 0.12)",
      "--primary-border": "rgba(225, 29, 72, 0.34)",
      "--primary-glow": "rgba(225, 29, 72, 0.28)",
      "--accent": "rgba(225, 29, 72, 0.1)",
      "--accent-foreground": "#be123c",
      "--ring": "#e11d48",
    },
    dark: {
      "--primary": "#f43f5e",
      "--primary-end": "#ec4899",
      "--primary-foreground": "#ffffff",
      "--primary-soft": "rgba(244, 63, 94, 0.18)",
      "--primary-border": "rgba(244, 63, 94, 0.38)",
      "--primary-glow": "rgba(244, 63, 94, 0.32)",
      "--accent": "rgba(244, 63, 94, 0.18)",
      "--accent-foreground": "#fda4af",
      "--ring": "#f43f5e",
    },
  },
  {
    id: "slate",
    label: "Monochrome",
    swatch: "#18181b",
    endSwatch: "#3f3f46",
    light: {
      "--primary": "#18181b",
      "--primary-end": "#3f3f46",
      "--primary-foreground": "#ffffff",
      "--primary-soft": "rgba(24, 24, 27, 0.08)",
      "--primary-border": "rgba(24, 24, 27, 0.28)",
      "--primary-glow": "rgba(24, 24, 27, 0.18)",
      "--accent": "rgba(24, 24, 27, 0.08)",
      "--accent-foreground": "#18181b",
      "--ring": "#18181b",
    },
    dark: {
      "--primary": "#f4f4f5",
      "--primary-end": "#d4d4d8",
      "--primary-foreground": "#09090b",
      "--primary-soft": "rgba(244, 244, 245, 0.13)",
      "--primary-border": "rgba(244, 244, 245, 0.32)",
      "--primary-glow": "rgba(255, 255, 255, 0.18)",
      "--accent": "rgba(244, 244, 245, 0.13)",
      "--accent-foreground": "#f4f4f5",
      "--ring": "#f4f4f5",
    },
  },
];

const DEFAULT_COLOR_THEME = "violet";

function getThemeDef(id) {
  return COLOR_THEMES.find((t) => t.id === id) || COLOR_THEMES[0];
}

function applyThemeTokens(resolvedMode, colorId) {
  const def = getThemeDef(colorId);
  const vars = resolvedMode === "dark" ? def.dark : def.light;
  const root = document.documentElement;
  root.setAttribute("data-theme", resolvedMode);
  root.setAttribute("data-accent", def.id);
  root.classList.toggle("dark", resolvedMode === "dark");
  Object.entries(vars).forEach(([key, val]) => {
    root.style.setProperty(key, val);
  });
}

export function ThemeProvider({ children }) {
  const [mode, setMode] = useState(() => localStorage.getItem("themeMode") || "dark"); // light | dark | auto
  const [colorTheme, setColorTheme] = useState(() => {
    const saved = localStorage.getItem("themeColor");
    return COLOR_THEMES.some((t) => t.id === saved) ? saved : DEFAULT_COLOR_THEME;
  });
  const [resolved, setResolved] = useState(() => {
    const saved = localStorage.getItem("themeMode") || "dark";
    if (saved === "auto" && typeof window !== "undefined") {
      return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    }
    return saved === "light" ? "light" : "dark";
  });

  useEffect(() => {
    localStorage.setItem("themeMode", mode);
    localStorage.setItem("themeColor", colorTheme);

    const apply = () => {
      let r = mode;
      if (mode === "auto") {
        r = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
      }
      setResolved(r);
      applyThemeTokens(r, colorTheme);
    };
    apply();

    if (mode === "auto") {
      const mq = window.matchMedia("(prefers-color-scheme: dark)");
      const handler = () => apply();
      mq.addEventListener("change", handler);
      return () => mq.removeEventListener("change", handler);
    }
  }, [mode, colorTheme]);

  return (
    <ThemeContext.Provider
      value={{
        mode,
        setMode,
        resolved,
        colorTheme,
        setColorTheme,
        colorThemes: COLOR_THEMES,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}