"use client";

import { Menu } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type ReactNode } from "react";
import AddressBar from "@/components/AddressBar";
import Sidebar from "@/components/Sidebar";

/**
 * The browser window: sidebar on the left, page in a rounded card on the right.
 * It lives in the root layout, so it stays mounted across navigation and the
 * sidebar keeps its folder state.
 *
 * Below 900px the sidebar moves into a slide-over drawer opened from a compact
 * top bar (menu button + address bar), on the same side as the drawer.
 */
export default function BrowserShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const contentRef = useRef<HTMLElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);

  // Navigating closes the drawer (adjusted during render, so it never flashes open).
  const [seenPath, setSeenPath] = useState(pathname);
  if (pathname !== seenPath) {
    setSeenPath(pathname);
    setDrawerOpen(false);
  }

  // The card scrolls on its own on desktop, so the browser's scroll reset doesn't
  // reach it: start each page at the top.
  useEffect(() => {
    contentRef.current?.scrollTo({ top: 0 });
  }, [pathname]);

  // While the drawer is open: Esc closes it, the page behind doesn't scroll,
  // and focus moves into the drawer. On close, focus goes back to the menu
  // button, or to the new page if the drawer closed because a link was followed.
  useEffect(() => {
    if (!drawerOpen) return;
    const menuButton = menuButtonRef.current;
    const content = contentRef.current;
    const openedAt = window.location.pathname;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setDrawerOpen(false);
    };
    document.addEventListener("keydown", onKey);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    drawerRef.current?.querySelector<HTMLElement>("[data-drawer-close]")?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
      if (window.location.pathname === openedAt) menuButton?.focus();
      else content?.focus({ preventScroll: true });
    };
  }, [drawerOpen]);

  return (
    <div className="min-h-dvh p-2 nav:flex nav:h-dvh nav:gap-2">
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-lg focus:bg-surface focus:px-4 focus:py-2 focus:shadow-tab"
      >
        Skip to content
      </a>

      {/* Desktop sidebar */}
      <aside className="hidden w-[260px] shrink-0 nav:block" aria-label="Sidebar">
        <Sidebar />
      </aside>

      {/* Mobile top bar */}
      <header className="sticky top-0 z-30 -mx-2 -mt-2 mb-2 flex items-center gap-2 bg-frame p-2 nav:hidden">
        <button
          ref={menuButtonRef}
          type="button"
          onClick={() => setDrawerOpen(true)}
          aria-label="Open menu"
          aria-expanded={drawerOpen}
          aria-controls="drawer"
          className="flex size-11 shrink-0 items-center justify-center rounded-[10px] bg-glass text-sidebar-ink hover:bg-tile-hover"
        >
          <Menu size={20} aria-hidden="true" />
        </button>
        <AddressBar className="flex-1" />
      </header>

      {/* Mobile drawer */}
      <div className="nav:hidden">
        <div
          className="drawer-backdrop fixed inset-0 z-40 bg-[#14183c]/30"
          data-open={drawerOpen}
          onClick={() => setDrawerOpen(false)}
          aria-hidden="true"
        />
        <div
          ref={drawerRef}
          id="drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          inert={!drawerOpen}
          data-open={drawerOpen}
          className="drawer fixed inset-y-0 left-0 z-50 w-[min(300px,86vw)] overflow-y-auto bg-frame shadow-[0_0_24px_rgb(20_24_60/0.2)]"
        >
          <Sidebar onClose={() => setDrawerOpen(false)} />
        </div>
      </div>

      <main
        ref={contentRef}
        id="content"
        tabIndex={-1}
        className="min-w-0 flex-1 rounded-[14px] bg-page shadow-card outline-none nav:overflow-y-auto"
      >
        <div key={pathname} className="page-enter mx-auto w-full max-w-[840px] px-5 py-9 sm:px-8 nav:px-12 nav:py-14">
          {children}
        </div>
      </main>
    </div>
  );
}
