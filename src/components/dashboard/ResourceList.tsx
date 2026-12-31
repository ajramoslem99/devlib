interface ResourceListProps {
  items: { id: string; title: string }[];
}

export function ResourceList({ items }: ResourceListProps) {
  if (items.length === 0) {
    return <p className="text-sm text-muted-foreground">No items yet.</p>;
  }

  return (
    <ul className="max-w-2xl divide-y overflow-hidden rounded-lg border bg-card text-sm text-card-foreground">
      {items.map(({ id, title }) => (
        <li key={id} className="px-4 py-3">{title}</li>
      ))}
    </ul>
  );
}
