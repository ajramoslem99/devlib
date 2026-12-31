import { ArrowUpRight, Pin, Star } from "lucide-react";
import Link from "next/link";
import { itemTypes, type Item } from "@/lib/mock-data";
import { itemTypeStyles } from "./item-type-styles";

const updatedDateFormat = new Intl.DateTimeFormat("en", {
  month: "short",
  day: "numeric",
  timeZone: "UTC",
});

interface DashboardItemCardProps {
  item: Item;
  compact?: boolean;
}

export function DashboardItemCard({ item, compact = false }: DashboardItemCardProps) {
  const type = itemTypes.find(({ id }) => id === item.itemTypeId);
  if (!type) return null;

  const { icon: Icon, color } = itemTypeStyles[type.id];

  return (
    <Link
      href={`/items/${type.slug}#item-${item.id}`}
      aria-label={item.title}
      data-compact={compact || undefined}
      className={`group relative flex h-full min-w-0 flex-col gap-2.5 overflow-hidden rounded-xl border border-border bg-linear-to-br from-current/8 via-card to-card px-4 py-3.5 before:absolute before:inset-y-0 before:left-0 before:w-0.75 before:bg-current hover:border-current focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-ring data-compact:gap-1.5 data-compact:py-3 ${color}`}
    >
      <div className="flex items-center justify-between gap-2 text-xs font-medium">
        <span className="flex items-center gap-2">
          <Icon className="size-4 shrink-0" aria-hidden="true" />
          {type.name}
        </span>
        <span className="flex shrink-0 items-center gap-2.5 text-muted-foreground">
          {item.isPinned && <PinMark />}
          {item.isFavorite && <FavoriteMark />}
          <ArrowUpRight className="size-3.5" aria-hidden="true" />
        </span>
      </div>
      <h3 className="text-sm leading-snug font-semibold wrap-break-word text-card-foreground">{item.title}</h3>
      {!compact && (
        <>
          <ItemPreview item={item} />
          <div className="mt-auto flex items-start justify-between gap-2 pt-0.5">
            <ul aria-label="Tags" className="flex min-w-0 flex-wrap gap-1.5 text-xs text-muted-foreground">
              {item.tags.map((tag) => (
                <li key={tag} className="max-w-full rounded-md bg-muted/75 px-1.5 py-0.5 wrap-break-word">{tag}</li>
              ))}
            </ul>
            <time dateTime={item.updatedAt} className="shrink-0 pt-0.5 text-xs text-muted-foreground">
              {updatedDateFormat.format(new Date(item.updatedAt))}
            </time>
          </div>
        </>
      )}
    </Link>
  );
}

function ItemPreview({ item }: { item: Item }) {
  if (item.content && (item.itemTypeId === "snippet" || item.itemTypeId === "command")) {
    return (
      <pre className="overflow-hidden rounded-md bg-background/80 px-2.5 py-2 text-xs leading-5 text-card-foreground">
        <code className="block overflow-hidden text-ellipsis whitespace-pre">{item.content.trim().split("\n").slice(0, 3).join("\n")}</code>
      </pre>
    );
  }

  const preview = item.description ?? item.content ?? item.url ?? item.fileName;
  return preview && <p className="line-clamp-3 text-sm leading-relaxed wrap-break-word text-muted-foreground">{preview}</p>;
}

function PinMark() {
  return (
    <span className="text-primary">
      <Pin className="size-3.5" aria-hidden="true" />
      <span className="sr-only">Pinned</span>
    </span>
  );
}

function FavoriteMark() {
  return (
    <span className="text-amber-300">
      <Star className="size-3.5 fill-current" aria-hidden="true" />
      <span className="sr-only">Favorite item</span>
    </span>
  );
}
