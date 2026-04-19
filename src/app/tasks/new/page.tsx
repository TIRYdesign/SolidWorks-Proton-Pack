import { NewTaskForm } from "./NewTaskForm";
import { DEFAULT_CATEGORIES } from "@/lib/categories";

export default function NewTaskPage({
  searchParams,
}: {
  searchParams: { category?: string; query?: string };
}) {
  return (
    <div className="mx-auto max-w-2xl px-6 py-12">
      <h1 className="mb-2 text-3xl font-bold text-slate-900">Створити завдання</h1>
      <p className="mb-8 text-slate-600">
        Опишіть, що потрібно зробити — майстри надішлють пропозиції.
      </p>
      <NewTaskForm
        categories={DEFAULT_CATEGORIES}
        defaultCategory={searchParams.category}
        defaultTitle={searchParams.query}
      />
    </div>
  );
}
