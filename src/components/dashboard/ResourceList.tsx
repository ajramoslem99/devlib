"use client";

import { useEffect, useRef } from "react";

interface ResourceListProps {
  items: { id: string; title: string }[];
}

export function ResourceList({ items }: ResourceListProps) {
  const list = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const itemId = window.location.hash.slice(1);
    if (!itemId) return;

    const target = document.getElementById(itemId);
    if (target && list.current?.contains(target)) {
      target.focus({ preventScroll: true });
    }
  }, [items]);

  if (items.length === 0) {
    return <p className="text-sm text-muted-foreground">No items yet.</p>;
  }

  return (
    <ul ref={list} className="max-w-2xl divide-y overflow-hidden rounded-lg border bg-card text-sm text-card-foreground">
      {items.map(({ id, title }) => (
        <li
          key={id}
          id={`item-${id}`}
          tabIndex={-1}
          className="scroll-mt-4 px-4 py-3 focus:bg-primary/12 focus:text-primary target:bg-primary/12 target:text-primary"
        >
          {title}
        </li>
      ))}
    </ul>
  );
}
