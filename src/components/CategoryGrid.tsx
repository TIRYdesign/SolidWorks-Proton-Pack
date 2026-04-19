import Link from "next/link";
import type { Category } from "@/lib/types";

export function CategoryGrid({ categories }: { categories: Category[] }) {
  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
      {categories.map((c) => (
        <Link
          key={c.slug}
          href={`/tasks/new?category=${c.slug}`}
          className="group flex flex-col items-center justify-center rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-brand hover:shadow-md"
        >
          <span className="mb-2 text-3xl">{c.icon ?? "🔧"}</span>
          <span className="text-sm font-medium text-slate-800 group-hover:text-brand">
            {c.name}
          </span>
        </Link>
      ))}
    </div>
  );
}
