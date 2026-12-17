"use client";

import { LayoutGrid, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { useState } from "react";
import AddressBar from "@/components/AddressBar";
import FolderGroup from "@/components/FolderGroup";
import LetterSquare from "@/components/LetterSquare";
import PinnedTiles from "@/components/PinnedTiles";
import SidebarTab from "@/components/SidebarTab";
import ThemeToggle from "@/components/ThemeToggle";
import { categories, getProject, projectsIn, type CategoryId } from "@/content/projects";

const mainTabs = [
  { href: "/", label: "About me", icon: <span className="block size-2.5 rounded-full bg-[#4B53C9]" /> },
  { href: "/experience", label: "Experience", icon: <span className="block size-2.5 rotate-45 rounded-[2px] bg-[#B4561A]" /> },
  { href: "/contact", label: "Contact", icon: <span className="text-[15px] font-bold leading-none text-[#2F8F5B]">@</span> },
];

function categoryOf(pathname: string): CategoryId | undefined {
  const slug = pathname.startsWith("/projects/") ? pathname.split("/")[2] : undefined;
  return slug ? getProject(slug)?.category : undefined;
}

type Props = {
  /** In the mobile drawer: shows a close button and hides the address bar (it's in the top bar). */
  onClose?: () => void;
};

export default function Sidebar({ onClose }: Props) {
  const pathname = usePathname();
  const currentCategory = categoryOf(pathname);

  const [projectsOpen, setProjectsOpen] = useState(true);
  const [openFolders, setOpenFolders] = useState<Set<CategoryId>>(
    () => new Set(currentCategory ? [currentCategory] : []),
  );

  // Opening a project from anywhere (a row, the Latest project card, a link)
  // also opens its folder. Done during render, not in an effect, so the folder
  // is already open on the first paint of the new page.
  const [seenCategory, setSeenCategory] = useState(currentCategory);
  if (currentCategory !== seenCategory) {
    setSeenCategory(currentCategory);
    if (currentCategory) {
      setProjectsOpen(true);
      setOpenFolders((prev) => new Set(prev).add(currentCategory));
    }
  }

  const toggleFolder = (id: CategoryId) =>
    setOpenFolders((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  return (
    <div className="flex h-full flex-col gap-3 px-2 pt-3 pb-3">
      <div className="flex h-7 items-center justify-between px-2">
        <div className="flex gap-2" aria-hidden="true">
          <span className="size-3 rounded-full bg-[#F26B5E]" />
          <span className="size-3 rounded-full bg-[#F4BE4F]" />
          <span className="size-3 rounded-full bg-[#5CC66A]" />
        </div>
        {onClose && (
          <button
            type="button"
            onClick={onClose}
            aria-label="Close menu"
            data-drawer-close
            className="-mr-2 flex size-11 items-center justify-center rounded-[10px] text-sidebar-ink hover:bg-tab-hover"
          >
            <X size={20} aria-hidden="true" />
          </button>
        )}
      </div>

      {!onClose && <AddressBar />}
      <PinnedTiles />

      {/* relative: contains the absolutely positioned sr-only labels, which would
          otherwise escape the scroll clip and make the whole page scroll. */}
      <nav aria-label="Site" className="relative -mx-1 flex min-h-0 flex-1 flex-col gap-3 overflow-y-auto px-1 pb-1">
        <ul className="flex flex-col gap-0.5">
          {mainTabs.map((tab) => (
            <li key={tab.href}>
              <SidebarTab href={tab.href} label={tab.label} icon={tab.icon} active={pathname === tab.href} />
            </li>
          ))}
        </ul>

        <div className="rounded-[14px] border border-folder-line bg-folder p-1.5">
          <FolderGroup name="Projects" level="root" open={projectsOpen} onToggle={() => setProjectsOpen((o) => !o)}>
            <SidebarTab
              href="/projects"
              label="All projects"
              size="project"
              icon={<LayoutGrid size={16} className="text-sidebar-icon" />}
              active={pathname === "/projects"}
            />
            {categories.map((cat) => {
              const items = projectsIn(cat.id);
              if (items.length === 0) return null;
              return (
                <FolderGroup
                  key={cat.id}
                  name={cat.name}
                  count={items.length}
                  open={openFolders.has(cat.id)}
                  onToggle={() => toggleFolder(cat.id)}
                >
                  {items.map((p) => (
                    <SidebarTab
                      key={p.slug}
                      href={`/projects/${p.slug}`}
                      label={p.name}
                      size="project"
                      icon={<LetterSquare letter={p.letter} color={p.color} />}
                      active={pathname === `/projects/${p.slug}`}
                    />
                  ))}
                </FolderGroup>
              );
            })}
          </FolderGroup>
        </div>
      </nav>

      <div className="flex items-center justify-between gap-2 pl-2">
        <p className="text-[13px] text-sidebar-muted">Patrick Lay · Toronto</p>
        <ThemeToggle />
      </div>
    </div>
  );
}
