export const DEMO_EMAIL = "demo@devstash.io";

type DemoItem = { key: string; title: string } & (
  | { type: "snippet"; content: string; language: string }
  | { type: "prompt" | "command"; content: string }
  | { type: "link"; url: string }
);

interface DemoCollection {
  name: string;
  description: string;
  items: DemoItem[];
}

export const demoCollections: DemoCollection[] = [
  {
    name: "React Patterns",
    description: "Reusable React patterns and hooks",
    items: [
      {
        key: "use-debounce",
        title: "useDebounce hook",
        type: "snippet",
        language: "typescript",
        content: `import { useEffect, useState } from "react";

export function useDebounce<T>(value: T, delay: number): T {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(timer);
  }, [value, delay]);
  return debounced;
}`,
      },
      {
        key: "theme-provider",
        title: "Theme context provider",
        type: "snippet",
        language: "tsx",
        content: `import { createContext, type ReactNode } from "react";

type Theme = "light" | "dark";
export const ThemeContext = createContext<Theme>("light");

export function ThemeProvider({ theme, children }: { theme: Theme; children: ReactNode }) {
  return <ThemeContext.Provider value={theme}>{children}</ThemeContext.Provider>;
}`,
      },
      {
        key: "class-names",
        title: "Join conditional class names",
        type: "snippet",
        language: "typescript",
        content: `export function classNames(...values: (string | false | null | undefined)[]): string {
  return values.filter(Boolean).join(" ");
}`,
      },
    ],
  },
  {
    name: "AI Workflows",
    description: "AI prompts and workflow automations",
    items: [
      {
        key: "code-review",
        title: "Review a pull request",
        type: "prompt",
        content: "Review the supplied diff for correctness, failure cases, and missing tests. Report each actionable finding with a file and line, the behavior it breaks, and a focused fix.",
      },
      {
        key: "generate-docs",
        title: "Generate setup documentation",
        type: "prompt",
        content: "Read the supplied repository files and draft onboarding instructions. Include prerequisites, setup commands, environment variables, and a way to verify setup. Flag any details the files leave unclear.",
      },
      {
        key: "refactor-plan",
        title: "Plan a behavior-preserving refactor",
        type: "prompt",
        content: "Trace callers of the supplied module and identify its behavior. Propose small refactoring steps and name the checks that would catch regressions after each step.",
      },
    ],
  },
  {
    name: "DevOps",
    description: "Infrastructure and deployment resources",
    items: [
      {
        key: "node-dockerfile",
        title: "Dockerfile for a Node server",
        type: "snippet",
        language: "dockerfile",
        content: `FROM node:22-alpine
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --omit=dev
COPY --chown=node:node server.js ./
USER node
EXPOSE 3000
CMD ["node", "server.js"]`,
      },
      {
        key: "compose-deploy",
        title: "Deploy updated Compose services",
        type: "command",
        content: "docker compose pull && docker compose up -d --wait",
      },
      {
        key: "docker-build-docs",
        title: "Docker build best practices",
        type: "link",
        url: "https://docs.docker.com/build/building/best-practices/",
      },
      {
        key: "github-actions-docs",
        title: "GitHub Actions documentation",
        type: "link",
        url: "https://docs.github.com/en/actions",
      },
    ],
  },
  {
    name: "Terminal Commands",
    description: "Useful shell commands for everyday development",
    items: [
      { key: "git-history", title: "Show the Git branch graph", type: "command", content: "git log --oneline --graph --decorate --all" },
      { key: "docker-logs", title: "Follow Compose logs", type: "command", content: "docker compose logs --tail=100 --follow" },
      { key: "node-processes", title: "Find running Node processes", type: "command", content: "pgrep -a -x node" },
      { key: "npm-outdated", title: "Check for outdated npm dependencies", type: "command", content: "npm outdated" },
    ],
  },
  {
    name: "Design Resources",
    description: "UI/UX resources and references",
    items: [
      { key: "tailwind-docs", title: "Tailwind CSS documentation", type: "link", url: "https://tailwindcss.com/docs/installation/using-vite" },
      { key: "shadcn-docs", title: "shadcn/ui documentation", type: "link", url: "https://ui.shadcn.com/docs" },
      { key: "material-design", title: "Material Design 3", type: "link", url: "https://m3.material.io/" },
      { key: "lucide-icons", title: "Lucide icon library", type: "link", url: "https://lucide.dev/icons/" },
    ],
  },
];
