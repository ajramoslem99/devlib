import type { ReactNode } from "react";
import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { collections, currentUser, items, itemTypes } from "@/lib/mock-data";

export default function WorkspaceLayout({ children }: { children: ReactNode }) {
  const sidebarItemTypes = itemTypes.map((type) => ({
    id: type.id,
    label: type.pluralName,
    href: `/items/${type.slug}`,
    count: items.filter((item) => item.itemTypeId === type.id).length,
  }));
  const sidebarCollections = collections
    .toSorted((first, second) => second.updatedAt.localeCompare(first.updatedAt))
    .map((collection) => ({
      typeId: collection.defaultTypeId,
      label: collection.name,
      href: `/collections/${collection.id}`,
      isFavorite: collection.isFavorite,
    }));

  return (
    <DashboardShell
      itemTypes={sidebarItemTypes}
      collections={sidebarCollections}
      user={{ name: currentUser.name, email: currentUser.email }}
    >
      {children}
    </DashboardShell>
  );
}
