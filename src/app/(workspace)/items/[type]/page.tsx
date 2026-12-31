import { notFound } from "next/navigation";
import { ResourceList } from "@/components/dashboard/ResourceList";
import { items, itemTypes } from "@/lib/mock-data";

export function generateStaticParams() {
  return itemTypes.map((type) => ({ type: type.slug }));
}

export default async function ItemTypePage({ params }: PageProps<"/items/[type]">) {
  const { type } = await params;
  const itemType = itemTypes.find(({ slug }) => slug === type);
  if (!itemType) notFound();

  return <ResourceList items={items.filter((item) => item.itemTypeId === itemType.id)} />;
}
