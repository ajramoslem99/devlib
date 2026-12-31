import { Plus, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function DashboardLayout({
  children,
}: LayoutProps<"/dashboard">) {
  return (
    <div className="grid min-h-svh grid-cols-[minmax(0,1fr)] grid-rows-[auto_auto_1fr] lg:grid-cols-[15rem_minmax(0,1fr)] lg:grid-rows-[auto_1fr]">
      <header className="flex flex-col gap-4 border-b px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:col-start-2 lg:row-start-1 lg:px-10">
        <h1 className="text-2xl font-semibold tracking-tight">Dashboard</h1>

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
          <Button
            type="button"
            className="h-10 px-4 disabled:opacity-90"
            disabled
          >
            <Plus aria-hidden="true" data-icon="inline-start" />
            New Item
          </Button>
        </div>
      </header>

      <aside
        aria-labelledby="dashboard-sidebar"
        className="border-b bg-sidebar px-5 py-6 text-sidebar-foreground sm:px-8 lg:col-start-1 lg:row-span-2 lg:row-start-1 lg:border-r lg:border-b-0 lg:px-6 lg:py-7"
      >
        <h2 id="dashboard-sidebar" className="text-base font-medium">
          Sidebar
        </h2>
      </aside>

      <main className="min-w-0 px-5 py-6 sm:px-8 lg:col-start-2 lg:row-start-2 lg:px-10 lg:py-7">
        {children}
      </main>
    </div>
  );
}
