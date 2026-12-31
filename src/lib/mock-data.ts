interface ItemType {
  id: string;
  slug: string;
  name: string;
  pluralName: string;
  icon: string;
  color: string;
  kind: "text" | "url" | "file";
}

export const itemTypes = [
  { id: "snippet", slug: "snippets", name: "Snippet", pluralName: "Snippets", icon: "Code", color: "#3B82F6", kind: "text" },
  { id: "prompt", slug: "prompts", name: "Prompt", pluralName: "Prompts", icon: "Sparkles", color: "#8B5CF6", kind: "text" },
  { id: "note", slug: "notes", name: "Note", pluralName: "Notes", icon: "StickyNote", color: "#FDE047", kind: "text" },
  { id: "command", slug: "commands", name: "Command", pluralName: "Commands", icon: "Terminal", color: "#F97316", kind: "text" },
  { id: "link", slug: "links", name: "Link", pluralName: "Links", icon: "Link", color: "#10B981", kind: "url" },
  { id: "file", slug: "files", name: "File", pluralName: "Files", icon: "File", color: "#6B7280", kind: "file" },
  { id: "image", slug: "images", name: "Image", pluralName: "Images", icon: "Image", color: "#EC4899", kind: "file" },
] as const satisfies readonly ItemType[];

export type ItemTypeId = (typeof itemTypes)[number]["id"];

export interface Collection {
  id: string;
  name: string;
  defaultTypeId: ItemTypeId;
  isFavorite: boolean;
  updatedAt: string;
  coverImage?: string;
}

export const collections = [
  {
    id: "react-patterns",
    name: "React Patterns",
    defaultTypeId: "snippet",
    isFavorite: true,
    updatedAt: "2026-12-29T14:58:00Z",
    coverImage: "/collection-covers/react-patterns.webp",
  },
  {
    id: "ai-prompts",
    name: "AI Prompts",
    defaultTypeId: "prompt",
    isFavorite: true,
    updatedAt: "2026-12-29T14:45:00Z",
    coverImage: "/collection-covers/ai-prompts.webp",
  },
  {
    id: "dev-resources",
    name: "Dev Resources",
    defaultTypeId: "link",
    isFavorite: false,
    updatedAt: "2026-12-29T13:00:00Z",
    coverImage: "/collection-covers/dev-resources.webp",
  },
  {
    id: "terminal-kit",
    name: "Terminal Kit",
    defaultTypeId: "command",
    isFavorite: false,
    updatedAt: "2026-12-29T14:00:00Z",
    coverImage: "/collection-covers/terminal-kit.webp",
  },
] as const satisfies readonly Collection[];

type CollectionId = (typeof collections)[number]["id"];

export interface Item {
  id: string;
  title: string;
  itemTypeId: ItemTypeId;
  collectionIds: CollectionId[];
  tags: string[];
  isFavorite: boolean;
  isPinned: boolean;
  updatedAt: string;
  content?: string;
  description?: string;
  language?: string;
  url?: string;
  fileName?: string;
}

export const items: Item[] = [
  {
    id: "use-debounce-hook",
    title: "useDebounce Hook",
    itemTypeId: "snippet",
    collectionIds: ["react-patterns"],
    tags: ["react", "hooks"],
    isFavorite: true,
    isPinned: true,
    updatedAt: "2026-12-29T14:58:00Z",
    language: "javascript",
    content: `function useDebounce(value, delay) {
  const [debounced, setDebounced] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(timer);
  }, [value, delay]);

  return debounced;
}`,
  },
  {
    id: "code-review-assistant",
    title: "Code Review Assistant",
    itemTypeId: "prompt",
    collectionIds: ["ai-prompts"],
    tags: ["review", "ai"],
    isFavorite: false,
    isPinned: true,
    updatedAt: "2026-12-29T14:45:00Z",
    content:
      "Review the code for bugs, performance issues, and readability. List the highest-impact findings first and suggest a fix for each.",
  },
  {
    id: "docker-overview",
    title: "Docker Overview",
    itemTypeId: "command",
    collectionIds: ["terminal-kit"],
    tags: ["docker", "devops"],
    isFavorite: true,
    isPinned: false,
    updatedAt: "2026-12-29T14:00:00Z",
    language: "bash",
    content: "docker ps -a\ndocker stats --no-stream\ndocker system df",
  },
  {
    id: "tailwind-css-docs",
    title: "Tailwind CSS Docs",
    itemTypeId: "link",
    collectionIds: ["dev-resources"],
    tags: ["css", "docs"],
    isFavorite: true,
    isPinned: false,
    updatedAt: "2026-12-29T13:00:00Z",
    description: "Utility-first CSS framework for building websites.",
    url: "https://tailwindcss.com/docs",
  },
  {
    id: "api-design-principles",
    title: "API Design Principles",
    itemTypeId: "note",
    collectionIds: ["dev-resources"],
    tags: ["api", "backend"],
    isFavorite: false,
    isPinned: false,
    updatedAt: "2026-12-29T12:00:00Z",
    content:
      "Use nouns for resource names, keep endpoints consistent, and return HTTP status codes that match the outcome.",
  },
  {
    id: "fetch-with-retry",
    title: "Fetch with Retry",
    itemTypeId: "snippet",
    collectionIds: ["react-patterns", "dev-resources"],
    tags: ["javascript", "fetch"],
    isFavorite: false,
    isPinned: false,
    updatedAt: "2026-12-29T10:00:00Z",
    language: "javascript",
    content: `async function fetchWithRetry(url, retries = 2) {
  for (let attempt = 0; ; attempt++) {
    try {
      return await fetch(url);
    } catch (error) {
      if (attempt >= retries) throw error;
    }
  }
}`,
  },
  {
    id: "write-unit-tests",
    title: "Write Unit Tests",
    itemTypeId: "prompt",
    collectionIds: ["ai-prompts", "react-patterns"],
    tags: ["testing", "ai"],
    isFavorite: false,
    isPinned: false,
    updatedAt: "2026-12-29T09:00:00Z",
    content:
      "Identify the important input cases and write one focused test for each expected behavior.",
  },
  {
    id: "shell-aliases",
    title: "Shell Aliases",
    itemTypeId: "file",
    collectionIds: ["terminal-kit"],
    tags: ["shell", "config"],
    isFavorite: false,
    isPinned: false,
    updatedAt: "2026-12-28T16:00:00Z",
    fileName: "aliases.sh",
  },
  {
    id: "dashboard-wireframe",
    title: "Dashboard Wireframe",
    itemTypeId: "image",
    collectionIds: ["dev-resources"],
    tags: ["design", "dashboard"],
    isFavorite: false,
    isPinned: false,
    updatedAt: "2026-12-28T14:00:00Z",
    fileName: "dashboard-wireframe.png",
  },
  {
    id: "release-checklist",
    title: "Release Checklist",
    itemTypeId: "note",
    collectionIds: ["dev-resources"],
    tags: ["deploy", "release"],
    isFavorite: false,
    isPinned: false,
    updatedAt: "2026-12-28T10:00:00Z",
    content:
      "Confirm the migration order and rollback plan. Run a smoke test against the deployed build before announcing the release.",
  },
];

interface User {
  id: string;
  name: string;
  email: string;
  isPro: boolean;
}

export const currentUser: User = {
  id: "alex-morgan",
  name: "Alex Morgan",
  email: "alex@example.com",
  isPro: true,
};
