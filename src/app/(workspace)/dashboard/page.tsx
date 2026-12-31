import { Folder, FolderHeart, Layers3, Star } from "lucide-react";
import type { Metadata } from "next";
import { CollectionCard } from "@/components/dashboard/CollectionCard";
import { DashboardItemCard } from "@/components/dashboard/DashboardItemCard";
import { collections, items } from "@/lib/mock-data";

export const metadata: Metadata = {
  title: "Dashboard | DevLib",
};

export default function DashboardPage() {
  const recentCollections = collections
    .toSorted((first, second) => second.updatedAt.localeCompare(first.updatedAt))
    .slice(0, 4);
  const itemsByRecency = items.toSorted((first, second) => second.updatedAt.localeCompare(first.updatedAt));
  const pinnedItems = itemsByRecency.filter((item) => item.isPinned);
  const recentItems = itemsByRecency.slice(0, 10);

  return (
    <div className="@container mx-auto max-w-352">
      <div className="space-y-7 sm:space-y-8">
        <DashboardStats />

        <section aria-labelledby="dashboard-recent-collections">
          <h2 id="dashboard-recent-collections" className="mb-3 text-lg font-semibold tracking-tight">Recent collections</h2>
          {recentCollections.length > 0 ? (
            <ul className="grid grid-cols-1 gap-3 @xs:grid-cols-2 @4xl:grid-cols-4 sm:gap-4">
              {recentCollections.map((collection) => (
                <li key={collection.id} className="min-w-0">
                  <CollectionCard
                    collection={collection}
                    itemCount={items.filter((item) => item.collectionIds.includes(collection.id)).length}
                  />
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-muted-foreground">No collections yet.</p>
          )}
        </section>

        <section aria-labelledby="dashboard-pinned-items">
          <h2 id="dashboard-pinned-items" className="mb-3 text-lg font-semibold tracking-tight">Pinned items</h2>
          {pinnedItems.length > 0 ? (
            <ul className="grid grid-cols-1 gap-3 @lg:grid-cols-2 @6xl:grid-cols-3 sm:gap-4">
              {pinnedItems.map((item) => (
                <li key={item.id} className="min-w-0"><DashboardItemCard item={item} compact /></li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-muted-foreground">No pinned items yet.</p>
          )}
        </section>

        <section aria-labelledby="dashboard-recent-items">
          <h2 id="dashboard-recent-items" className="mb-3 text-lg font-semibold tracking-tight">Recent items</h2>
          {recentItems.length > 0 ? (
            <ul className="grid grid-cols-1 gap-3 @xl:grid-cols-2 @4xl:grid-cols-3 sm:gap-4">
              {recentItems.map((item) => (
                <li key={item.id} className="min-w-0"><DashboardItemCard item={item} /></li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-muted-foreground">No items yet.</p>
          )}
        </section>
      </div>
    </div>
  );
}

function DashboardStats() {
  const stats = [
    { label: "Total items", value: items.length, icon: Layers3, color: "bg-primary/10 text-primary" },
    { label: "Total collections", value: collections.length, icon: Folder, color: "bg-blue-400/10 text-blue-400" },
    { label: "Favorite items", value: items.filter((item) => item.isFavorite).length, icon: Star, color: "bg-amber-300/10 text-amber-300" },
    { label: "Favorite collections", value: collections.filter((collection) => collection.isFavorite).length, icon: FolderHeart, color: "bg-violet-400/10 text-violet-400" },
  ];

  return (
    <section aria-labelledby="dashboard-stats">
      <h2 id="dashboard-stats" className="sr-only">Library stats</h2>
      <dl className="grid grid-cols-2 gap-3 @2xl:grid-cols-4 sm:gap-4">
        {stats.map(({ label, value, icon: Icon, color }) => (
          <div key={label} className="grid content-start gap-x-3 gap-y-1.5 rounded-xl border bg-card p-3 @lg:grid-cols-[minmax(0,1fr)_auto] sm:p-4">
            <Icon className={`size-8 rounded-md p-1.75 @lg:col-start-2 @lg:row-span-2 @lg:row-start-1 @lg:size-9 ${color}`} aria-hidden="true" />
            <dt className="text-xs leading-tight text-muted-foreground @lg:col-start-1 @lg:row-start-1 sm:text-sm">{label}</dt>
            <dd className="text-2xl leading-none font-semibold tracking-tight text-card-foreground tabular-nums @lg:col-start-1 @lg:row-start-2">{value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
