import type { Category } from "./types";

// Fallback list used for the landing page so the UI renders without a DB round-trip.
export const DEFAULT_CATEGORIES: Category[] = [
  { id: 1, slug: "furniture", name: "Збірка меблів", icon: "🛠️" },
  { id: 2, slug: "cleaning", name: "Прибирання", icon: "✨" },
  { id: 3, slug: "handyman", name: "Дрібний ремонт", icon: "🔧" },
  { id: 4, slug: "moving", name: "Переїзд", icon: "📦" },
  { id: 5, slug: "mounting", name: "Монтаж техніки", icon: "📺" },
  { id: 6, slug: "plumbing", name: "Сантехніка", icon: "🚿" },
  { id: 7, slug: "electric", name: "Електрика", icon: "⚡" },
  { id: 8, slug: "painting", name: "Фарбування", icon: "🎨" },
];
