import { notFound } from "next/navigation";
import { ResourceList } from "@/components/dashboard/ResourceList";
import { collections, items } from "@/lib/mock-data";

export function generateStaticParams() {
  return collections.map(({ id }) => ({ id }));
}

export default async function CollectionPage({ params }: PageProps<"/collections/[id]">) {
  const { id } = await params;
  const collection = collections.find((entry) => entry.id === id);
  if (!collection) notFound();

  return <ResourceList items={items.filter((item) => item.collectionIds.includes(collection.id))} />;
}
