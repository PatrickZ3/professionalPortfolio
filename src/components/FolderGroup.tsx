"use client";

import { ChevronRight, Folder } from "lucide-react";
import { useId, type ReactNode } from "react";

type Props = {
  name: string;
  count?: number;
  open: boolean;
  onToggle: () => void;
  /** "root" is the big Projects header; "sub" is a category inside it. */
  level?: "root" | "sub";
  children: ReactNode;
};

/**
 * A folder header button plus its collapsible contents. Collapsed contents are
 * `inert` so keyboard users can't tab into hidden links.
 */
export default function FolderGroup({ name, count, open, onToggle, level = "sub", children }: Props) {
  const bodyId = useId();
  const isRoot = level === "root";

  return (
    <div>
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        aria-controls={bodyId}
        className={`flex w-full min-h-11 items-center gap-2.5 rounded-[10px] px-2.5 text-left text-sidebar-ink hover:bg-tab-hover ${
          isRoot ? "text-[15px] font-semibold" : "text-sm font-medium"
        }`}
      >
        <span className="flex w-5 shrink-0 items-center justify-center" aria-hidden="true">
          <Folder size={isRoot ? 18 : 16} className="fill-sidebar-icon text-sidebar-icon" />
        </span>
        <span className="truncate">{name}</span>
        {count !== undefined && (
          <span className="text-[13px] font-medium text-sidebar-muted">
            <span className="sr-only">(</span>
            {count}
            <span className="sr-only">{count === 1 ? " project)" : " projects)"}</span>
          </span>
        )}
        <ChevronRight
          size={16}
          aria-hidden="true"
          className={`chevron ml-auto shrink-0 text-sidebar-icon ${open ? "rotate-90" : ""}`}
        />
      </button>
      <div id={bodyId} className="folder-body" data-open={open} inert={!open}>
        <div className="folder-inner">
          <div className={isRoot ? "flex flex-col gap-0.5 pt-1" : "flex flex-col gap-0.5 py-0.5 pl-4"}>{children}</div>
        </div>
      </div>
    </div>
  );
}
