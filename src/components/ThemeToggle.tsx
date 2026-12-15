"use client";

import { Moon, Sun } from "lucide-react";
import { useSyncExternalStore } from "react";

type Theme = "light" | "dark";

const EVENT = "themechange";

function subscribe(onChange: () => void) {
  window.addEventListener(EVENT, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
}

/** Matches the 450ms colour fade in globals.css (.theme-fade). */
const FADE_MS = 450;
let fadeTimer: number | undefined;

const getTheme = (): Theme => (document.documentElement.dataset.theme === "dark" ? "dark" : "light");

/** Apple-style switch: sun on the knob in light mode, moon in dark mode. */
export default function ThemeToggle() {
  const theme = useSyncExternalStore(subscribe, getTheme, () => "light" as Theme);
  const dark = theme === "dark";

  const toggle = () => {
    const next: Theme = dark ? "light" : "dark";
    const html = document.documentElement;
    // Fade every colour on the page to the new theme instead of snapping.
    // The class only lives for the length of the fade, so normal hovers stay quick.
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      html.classList.add("theme-fade");
      window.clearTimeout(fadeTimer);
      fadeTimer = window.setTimeout(() => html.classList.remove("theme-fade"), FADE_MS + 50);
    }
    html.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {
      // Private mode or storage disabled: the switch still works for this visit.
    }
    window.dispatchEvent(new Event(EVENT));
  };

  return (
    <button
      type="button"
      role="switch"
      aria-checked={dark}
      aria-label="Dark mode"
      onClick={toggle}
      className="group flex h-11 shrink-0 items-center rounded-full px-1"
    >
      <span className="theme-track relative block h-[30px] w-[52px] rounded-full bg-switch shadow-[inset_0_1px_2px_rgb(20_24_60/0.18)]">
        <span
          data-dark={dark}
          className={`theme-knob absolute top-[2px] left-[2px] flex size-[26px] items-center justify-center rounded-full bg-white shadow-[0_1px_3px_rgb(20_24_60/0.3)] group-active:w-[30px] ${
            dark ? "translate-x-[22px] group-active:translate-x-[18px]" : "translate-x-0"
          }`}
        >
          {/* Both icons stay mounted so they can spin and fade into each other. */}
          <Sun size={15} strokeWidth={2.25} className="theme-icon theme-sun absolute text-[#C27803]" aria-hidden="true" />
          <Moon size={15} strokeWidth={2.25} className="theme-icon theme-moon absolute text-[#4B53C9]" aria-hidden="true" />
        </span>
      </span>
    </button>
  );
}
