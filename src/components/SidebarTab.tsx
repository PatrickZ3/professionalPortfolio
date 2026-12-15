import Link from "next/link";
import type { ReactNode } from "react";

type Props = {
  href: string;
  label: string;
  icon: ReactNode;
  active: boolean;
  /** Project tabs are a little shorter and smaller than the main tabs. */
  size?: "main" | "project";
};

export default function SidebarTab({ href, label, icon, active, size = "main" }: Props) {
  const base =
    "sidebar-tab flex w-full min-h-11 items-center gap-2.5 rounded-[10px] px-2.5 text-sidebar-ink";
  const text = size === "main" ? "text-[15px]" : "text-sm";
  const state = active ? "bg-surface font-semibold shadow-tab" : "font-medium hover:bg-tab-hover";

  return (
    <Link href={href} aria-current={active ? "page" : undefined} className={`${base} ${text} ${state}`}>
      <span className="flex w-5 shrink-0 items-center justify-center" aria-hidden="true">
        {icon}
      </span>
      <span className="truncate">{label}</span>
    </Link>
  );
}
