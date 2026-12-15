"use client";

import { Lock } from "lucide-react";
import { usePathname } from "next/navigation";
import { site } from "@/content/profile";

/** Display-only address bar: the site's host plus the current path. */
export default function AddressBar({ className = "" }: { className?: string }) {
  const pathname = usePathname();
  const path = pathname === "/" ? "" : pathname;

  return (
    <div
      className={`flex h-10 min-w-0 items-center gap-2 rounded-[10px] bg-glass px-3 text-[13.5px] text-sidebar-ink ${className}`}
    >
      <Lock size={13} strokeWidth={2.25} className="shrink-0 text-sidebar-icon" aria-hidden="true" />
      <span className="truncate">
        <span className="sr-only">Current page: </span>
        {site.host}
        <span className="text-sidebar-muted">{path}</span>
      </span>
    </div>
  );
}
