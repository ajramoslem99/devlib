import type { ReactNode } from "react";
import {
  Code,
  File,
  Image as ImageIcon,
  Layers3,
  LayoutDashboard,
  Link as LinkIcon,
  Sparkles,
  StickyNote,
  Terminal,
} from "lucide-react";
import Link from "next/link";

const itemTypeStyles = {
  snippet: { icon: Code, color: "text-blue-400" },
  prompt: { icon: Sparkles, color: "text-violet-400" },
  note: { icon: StickyNote, color: "text-yellow-300" },
  command: { icon: Terminal, color: "text-orange-400" },
  link: { icon: LinkIcon, color: "text-emerald-400" },
  file: { icon: File, color: "text-gray-400" },
  image: { icon: ImageIcon, color: "text-pink-400" },
};

type ItemTypeId = keyof typeof itemTypeStyles;

interface SidebarItemType {
  id: ItemTypeId;
  href: string;
  label: string;
  count: number;
}

interface SidebarCollection {
  typeId: ItemTypeId;
  href: string;
  label: string;
  isFavorite: boolean;
}

export interface SidebarData {
  itemTypes: SidebarItemType[];
  collections: SidebarCollection[];
  user: { name: string; email: string };
}

interface DashboardSidebarProps extends SidebarData {
  pathname: string;
  closeButton?: ReactNode;
  onNavigate?: () => void;
}

export function DashboardSidebar({
  itemTypes,
  collections,
  user,
  pathname,
  closeButton,
  onNavigate,
}: DashboardSidebarProps) {
  return (
    <>
      <div className="flex h-20 shrink-0 items-center justify-between gap-3 px-5">
        <div className="flex items-center gap-2.5 text-lg font-semibold tracking-tight">
          <Layers3 className="size-7 text-sidebar-primary" aria-hidden="true" />
          DevLib
        </div>
        {closeButton}
      </div>

      <nav aria-label="Library" className="min-h-0 flex-1 space-y-5 overflow-y-auto overscroll-contain px-3 pb-4">
        <SidebarLink href="/dashboard" label="Dashboard" active={pathname === "/dashboard"} onNavigate={onNavigate}>
          <LayoutDashboard className="size-4" aria-hidden="true" />
        </SidebarLink>

        <section aria-label="Item types">
          <h2 className="mb-1.5 px-3 text-xs font-medium text-muted-foreground">Item types</h2>
          <ul className="space-y-0.5">
            {itemTypes.map(({ id, href, label, count }) => {
              const { icon: Icon, color } = itemTypeStyles[id];

              return (
                <li key={href}>
                  <SidebarLink href={href} label={label} active={pathname === href} count={count} onNavigate={onNavigate}>
                    <Icon className={`size-4 ${color}`} aria-hidden="true" />
                  </SidebarLink>
                </li>
              );
            })}
          </ul>
        </section>

        <CollectionLinks
          title="Favorite collections"
          collections={collections.filter((collection) => collection.isFavorite)}
          pathname={pathname}
          onNavigate={onNavigate}
        />
        <CollectionLinks
          title="Recent collections"
          collections={collections.slice(0, 3)}
          pathname={pathname}
          onNavigate={onNavigate}
        />
      </nav>

      <SidebarProfile user={user} />
    </>
  );
}

interface CollectionLinksProps {
  title: string;
  collections: SidebarCollection[];
  pathname: string;
  onNavigate?: () => void;
}

function CollectionLinks({ title, collections, pathname, onNavigate }: CollectionLinksProps) {
  return (
    <section aria-label={title}>
      <h2 className="mb-1.5 px-3 text-xs font-medium text-muted-foreground">{title}</h2>
      {collections.length > 0 ? (
        <ul className="space-y-0.5">
          {collections.map(({ typeId, href, label }) => (
            <li key={href}>
              <SidebarLink href={href} label={label} active={pathname === href} onNavigate={onNavigate}>
                <span className={`grid size-4 place-items-center ${itemTypeStyles[typeId].color}`} aria-hidden="true">
                  <span className="size-2 rounded-full bg-current" />
                </span>
              </SidebarLink>
            </li>
          ))}
        </ul>
      ) : (
        <p className="px-3 py-1 text-sm text-muted-foreground">No collections yet</p>
      )}
    </section>
  );
}

interface SidebarLinkProps {
  href: string;
  label: string;
  active: boolean;
  count?: number;
  onNavigate?: () => void;
  children: ReactNode;
}

function SidebarLink({ href, label, active, count, onNavigate, children }: SidebarLinkProps) {
  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      onNavigate={onNavigate}
      className="flex min-h-9 items-center gap-3 rounded-lg px-3 py-1.5 text-sm hover:bg-sidebar-accent focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-sidebar-ring aria-[current=page]:bg-sidebar-primary/12 aria-[current=page]:font-medium aria-[current=page]:text-sidebar-primary [&>svg]:shrink-0"
    >
      {children}
      <span className="min-w-0 flex-1 truncate">{label}</span>
      {count !== undefined && <span className="text-xs tabular-nums text-muted-foreground">{count}</span>}
    </Link>
  );
}

function SidebarProfile({ user }: { user: SidebarData["user"] }) {
  const initials = user.name.trim().split(/\s+/).slice(0, 2).map((part) => part[0]).join("").toUpperCase();

  return (
    <div className="mx-3 flex shrink-0 items-center gap-3 border-t border-sidebar-border px-2 py-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
      <span aria-hidden="true" className="grid size-9 shrink-0 place-items-center rounded-full bg-sidebar-primary/15 text-xs font-semibold text-sidebar-primary">
        {initials}
      </span>
      <div className="min-w-0">
        <p className="truncate text-sm font-medium">{user.name}</p>
        <p className="truncate text-xs text-muted-foreground">{user.email}</p>
      </div>
    </div>
  );
}
