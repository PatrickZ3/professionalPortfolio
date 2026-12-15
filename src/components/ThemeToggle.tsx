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

const getTheme = (): Theme => (document.documentElement.dataset.theme === "dark" ? "dark" : "light");

/** Apple-style switch: sun on the knob in light mode, moon in dark mode. */
export default function ThemeToggle() {
  const theme = useSyncExternalStore(subscribe, getTheme, () => "light" as Theme);
  const dark = theme === "dark";

  const toggle = () => {
    const next: Theme = dark ? "light" : "dark";
    document.documentElement.dataset.theme = next;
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
      <span className="relative block h-[30px] w-[52px] rounded-full bg-switch shadow-[inset_0_1px_2px_rgb(20_24_60/0.18)]">
        <span
          className={`theme-knob absolute top-[2px] left-[2px] flex size-[26px] items-center justify-center rounded-full bg-white shadow-[0_1px_3px_rgb(20_24_60/0.3)] ${
            dark ? "translate-x-[22px]" : "translate-x-0"
          }`}
        >
          {dark ? (
            <Moon size={15} strokeWidth={2.25} className="text-[#4B53C9]" aria-hidden="true" />
          ) : (
            <Sun size={15} strokeWidth={2.25} className="text-[#C27803]" aria-hidden="true" />
          )}
        </span>
      </span>
    </button>
  );
}
