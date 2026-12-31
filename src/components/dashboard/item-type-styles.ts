import {
  Code,
  File,
  Image,
  Link,
  Sparkles,
  StickyNote,
  Terminal,
  type LucideIcon,
} from "lucide-react";
import type { ItemTypeId } from "@/lib/mock-data";

export const itemTypeStyles = {
  snippet: { icon: Code, color: "text-blue-400" },
  prompt: { icon: Sparkles, color: "text-violet-400" },
  note: { icon: StickyNote, color: "text-yellow-300" },
  command: { icon: Terminal, color: "text-orange-400" },
  link: { icon: Link, color: "text-emerald-400" },
  file: { icon: File, color: "text-gray-400" },
  image: { icon: Image, color: "text-pink-400" },
} satisfies Record<ItemTypeId, { icon: LucideIcon; color: string }>;
