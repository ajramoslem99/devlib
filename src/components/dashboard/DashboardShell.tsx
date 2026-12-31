"use client";

import { PanelLeftClose, PanelLeftOpen, Plus, Search } from "lucide-react";
import { usePathname } from "next/navigation";
import { Dialog } from "radix-ui";
import { type ReactNode, useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { DashboardSidebar, type SidebarData } from "./DashboardSidebar";

interface DashboardShellProps extends SidebarData {
  children: ReactNode;
}

// Match Tailwind's lg breakpoint so a modal closes when the desktop sidebar takes over.
const desktopMediaQuery = "(min-width: 64rem)";

export function DashboardShell({ children, ...sidebarData }: DashboardShellProps) {
  const pathname = usePathname();
  const [isSidebarOpen, setSidebarOpen] = useState(true);
  const desktopToggle = useRef<HTMLButtonElement>(null);
  const currentLink = [...sidebarData.itemTypes, ...sidebarData.collections].find((link) => link.href === pathname);
  const pageTitle = currentLink?.label ?? "Dashboard";

  return (
    <div className="flex min-h-svh">
      <aside
        id="desktop-sidebar"
        aria-label="Sidebar"
        className={`sticky top-0 hidden h-svh w-60 shrink-0 flex-col self-start border-r border-sidebar-border bg-sidebar text-sidebar-foreground ${isSidebarOpen ? "lg:flex" : ""}`}
      >
        <DashboardSidebar {...sidebarData} pathname={pathname} />
      </aside>

      <div className="min-w-0 flex-1">
        <header className="flex min-h-20 flex-col gap-4 border-b px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-10">
          <div className="flex min-w-0 items-center gap-3">
            <Button
              ref={desktopToggle}
              type="button"
              variant="ghost"
              size="icon-lg"
              className="hidden lg:inline-flex"
              aria-label={isSidebarOpen ? "Collapse sidebar" : "Expand sidebar"}
              aria-controls="desktop-sidebar"
              aria-expanded={isSidebarOpen}
              onClick={() => setSidebarOpen((open) => !open)}
            >
              {isSidebarOpen ? <PanelLeftClose aria-hidden="true" /> : <PanelLeftOpen aria-hidden="true" />}
            </Button>

            <MobileSidebar
              data={sidebarData}
              pathname={pathname}
              onCloseAutoFocus={(event) => {
                if (window.matchMedia(desktopMediaQuery).matches) {
                  event.preventDefault();
                  desktopToggle.current?.focus();
                }
              }}
            />
            <h1 className="min-w-0 text-2xl font-semibold wrap-break-word tracking-tight">{pageTitle}</h1>
          </div>

          <DashboardActions />
        </header>

        <main className="min-w-0 px-5 py-6 sm:px-8 lg:px-10 lg:py-7">{children}</main>
      </div>
    </div>
  );
}

interface MobileSidebarProps {
  data: SidebarData;
  pathname: string;
  onCloseAutoFocus: (event: Event) => void;
}

function MobileSidebar({ data, pathname, onCloseAutoFocus }: MobileSidebarProps) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const desktop = window.matchMedia(desktopMediaQuery);
    function closeOnDesktop(event: MediaQueryListEvent) {
      if (event.matches) setOpen(false);
    }

    desktop.addEventListener("change", closeOnDesktop);
    return () => desktop.removeEventListener("change", closeOnDesktop);
  }, []);

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger asChild>
        <Button type="button" variant="ghost" size="icon-lg" className="lg:hidden" aria-label="Open sidebar">
          <PanelLeftOpen aria-hidden="true" />
        </Button>
      </Dialog.Trigger>

      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-40 bg-black/65 motion-safe:animate-in motion-safe:fade-in-0 lg:hidden" />
        <Dialog.Content
          aria-describedby={undefined}
          onCloseAutoFocus={onCloseAutoFocus}
          className="fixed inset-y-0 left-0 z-50 flex h-dvh w-72 max-w-[calc(100%_-_2rem)] flex-col border-r border-sidebar-border bg-sidebar text-sidebar-foreground shadow-xl motion-safe:animate-in motion-safe:slide-in-from-left lg:hidden"
        >
          <Dialog.Title className="sr-only">Library sidebar</Dialog.Title>
          <DashboardSidebar
            {...data}
            pathname={pathname}
            onNavigate={() => setOpen(false)}
            closeButton={
              <Dialog.Close asChild>
                <Button type="button" variant="ghost" size="icon-lg" aria-label="Close sidebar">
                  <PanelLeftClose aria-hidden="true" />
                </Button>
              </Dialog.Close>
            }
          />
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

function DashboardActions() {
  return (
    <div className="flex min-w-0 gap-3 sm:w-full sm:max-w-md">
      <div className="relative min-w-0 flex-1">
        <Search
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
        />
        <Input
          type="search"
          aria-label="Search library"
          placeholder="Search library…"
          className="h-10 pl-9 disabled:opacity-100"
          disabled
        />
      </div>
      <Button type="button" className="h-10 px-4 disabled:opacity-90" disabled>
        <Plus aria-hidden="true" data-icon="inline-start" />
        New Item
      </Button>
    </div>
  );
}
