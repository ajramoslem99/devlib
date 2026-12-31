import { Folder, Star } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { Collection } from "@/lib/mock-data";
import { itemTypeStyles } from "./item-type-styles";

interface CollectionCardProps {
  collection: Collection;
  itemCount: number;
}

export function CollectionCard({ collection, itemCount }: CollectionCardProps) {
  const { color } = itemTypeStyles[collection.defaultTypeId];

  return (
    <Link
      href={`/collections/${collection.id}`}
      className={`group relative isolate flex aspect-[3/2] min-h-36 w-full flex-col justify-between overflow-hidden rounded-xl border border-white/12 bg-card p-3.5 before:absolute before:inset-y-0 before:left-0 before:z-10 before:w-0.75 before:bg-current hover:border-current focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-ring sm:p-4 ${color}`}
    >
      {collection.coverImage && (
        <Image
          src={collection.coverImage}
          alt=""
          fill
          sizes="(min-width: 1280px) 25vw, (min-width: 420px) 50vw, 100vw"
          className="-z-20 object-cover motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-105"
        />
      )}
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-t from-black/95 via-black/35 to-black/10" />
      <div className="flex items-start justify-between gap-2">
        <span className="grid size-8 place-items-center rounded-md border border-white/20 bg-black/40 text-white">
          <Folder className="size-4" aria-hidden="true" />
        </span>
        {collection.isFavorite && (
          <span className="grid size-8 place-items-center rounded-md border border-white/20 bg-black/40 text-amber-300">
            <Star className="size-3.5 fill-current" aria-hidden="true" />
            <span className="sr-only">Favorite collection</span>
          </span>
        )}
      </div>
      <div className="text-white">
        <h3 className="text-sm font-semibold wrap-break-word sm:text-base">{collection.name}</h3>
        <p className="mt-0.5 text-xs text-white/80">{itemCount} {itemCount === 1 ? "item" : "items"}</p>
      </div>
    </Link>
  );
}
