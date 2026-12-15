import { useEffect, useRef, useState } from "react";
import { useTheme } from "../ThemeContext";
import { Sun, Moon, Monitor, Palette, Check } from "lucide-react";
import { cn } from "@/lib/utils";

export default function ThemeSwitch() {
  const { mode, setMode, colorTheme, setColorTheme, colorThemes } = useTheme();
  const [paletteOpen, setPaletteOpen] = useState(false);
  const wrapRef = useRef(null);

  const items = [
    { id: "light", label: "Mode clair", title: "Mode clair", Icon: Sun },
    { id: "dark", label: "Mode sombre", title: "Mode sombre", Icon: Moon },
    { id: "auto", label: "Thème automatique (celui du système)", title: "Automatique (celui du système)", Icon: Monitor },
  ];

  const activeColor = colorThemes.find((t) => t.id === colorTheme) || colorThemes[0];

  useEffect(() => {
    if (!paletteOpen) return;
    const onPointerDown = (e) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) {
        setPaletteOpen(false);
      }
    };
    const onKeyDown = (e) => {
      if (e.key === "Escape") setPaletteOpen(false);
    };
    document.addEventListener("mousedown", onPointerDown);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [paletteOpen]);

  return (
    <div className="relative inline-flex items-center" ref={wrapRef}>
      <div
        className="inline-flex items-center gap-1 rounded-full border border-slate-200 dark:border-neutral-800 bg-white dark:bg-neutral-950 p-1 shadow-sm"
        role="group"
        aria-label="Sélecteur de thème et de couleur"
      >
        {items.map(({ id, label, title, Icon }) => {
          const active = mode === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => setMode(id)}
              aria-label={label}
              aria-pressed={active}
              title={title}
              className={cn(
                "inline-flex h-7 w-7 items-center justify-center rounded-full transition-all duration-150 cursor-pointer",
                active
                  ? "bg-gradient-to-r from-[var(--primary)] to-[var(--primary-end)] text-primary-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground hover:bg-slate-900/5 dark:hover:bg-white/[0.08]"
              )}
            >
              <Icon className="h-3.5 w-3.5" />
            </button>
          );
        })}

        <span
          className="mx-0.5 h-4 w-[1px] bg-slate-200 dark:bg-neutral-800"
          aria-hidden="true"
        />

        <button
          type="button"
          onClick={() => setPaletteOpen((v) => !v)}
          aria-label={`Couleur du thème : ${activeColor.label}`}
          aria-expanded={paletteOpen}
          title={`Couleur du thème : ${activeColor.label}`}
          className={cn(
            "inline-flex h-7 items-center gap-1.5 rounded-full px-2 text-xs font-semibold transition-all duration-150 cursor-pointer",
            paletteOpen
              ? "bg-[var(--primary-soft)] text-accent-foreground"
              : "text-muted-foreground hover:text-foreground hover:bg-slate-900/5 dark:hover:bg-white/[0.08]"
          )}
        >
          <span
            className="h-3 w-3 rounded-full border border-black/15 dark:border-white/25 shrink-0"
            style={{
              background: `linear-gradient(135deg, ${activeColor.swatch}, ${activeColor.endSwatch})`,
            }}
          />
          <Palette className="h-3.5 w-3.5 shrink-0" />
        </button>
      </div>

      {paletteOpen && (
        <div
          className="absolute right-0 top-full mt-2 z-50 w-60 rounded-2xl border border-slate-200 dark:border-neutral-800 bg-white dark:bg-neutral-950 p-2.5 shadow-xl"
          role="dialog"
          aria-label="Choix de la couleur du thème"
        >
          <div className="mb-2 flex items-center justify-between px-1">
            <span className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
              Thème couleur
            </span>
            <span className="text-[11px] font-semibold text-accent-foreground">
              {activeColor.label}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-1.5">
            {colorThemes.map((t) => {
              const selected = t.id === colorTheme;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => {
                    setColorTheme(t.id);
                    setPaletteOpen(false);
                  }}
                  aria-pressed={selected}
                  className={cn(
                    "flex items-center justify-between gap-2 rounded-xl border px-2.5 py-2 text-left text-xs font-medium transition-colors cursor-pointer",
                    selected
                      ? "border-[var(--primary)] bg-[var(--primary-soft)] text-foreground font-semibold"
                      : "border-slate-200 dark:border-neutral-800 bg-transparent text-foreground hover:bg-slate-900/[0.04] dark:hover:bg-white/[0.05]"
                  )}
                >
                  <span className="flex items-center gap-2 min-w-0">
                    <span
                      className="h-3.5 w-3.5 rounded-full border border-black/15 dark:border-white/20 shrink-0"
                      style={{
                        background: `linear-gradient(135deg, ${t.swatch}, ${t.endSwatch})`,
                      }}
                    />
                    <span className="truncate">{t.label}</span>
                  </span>
                  {selected && (
                    <Check className="h-3.5 w-3.5 text-accent-foreground shrink-0" />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}