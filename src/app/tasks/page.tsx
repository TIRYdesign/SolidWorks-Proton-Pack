import Link from "next/link";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

export default async function TasksFeedPage() {
  const supabase = createSupabaseServerClient();
  const { data: tasks, error } = await supabase
    .from("tasks")
    .select("id, title, description, budget, address, scheduled_at, created_at, status")
    .eq("status", "open")
    .order("created_at", { ascending: false })
    .limit(50);

  return (
    <div className="mx-auto max-w-4xl px-6 py-12">
      <div className="mb-8 flex items-center justify-between">
        <h1 className="text-3xl font-bold text-slate-900">Відкриті завдання</h1>
        <Link
          href="/tasks/new"
          className="rounded-full bg-brand px-5 py-2 text-sm font-semibold text-white hover:bg-brand-dark"
        >
          + Нове завдання
        </Link>
      </div>

      {error && (
        <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">
          Помилка: {error.message}. Перевірте налаштування Supabase.
        </p>
      )}

      {!error && (!tasks || tasks.length === 0) && (
        <p className="text-slate-600">Поки що немає відкритих завдань.</p>
      )}

      <ul className="space-y-3">
        {tasks?.map((t) => (
          <li
            key={t.id}
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm hover:border-brand"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="text-lg font-semibold text-slate-900">{t.title}</h2>
                <p className="mt-1 line-clamp-2 text-sm text-slate-600">{t.description}</p>
                <div className="mt-2 flex flex-wrap gap-3 text-xs text-slate-500">
                  {t.address && <span>📍 {t.address}</span>}
                  {t.scheduled_at && (
                    <span>🗓 {new Date(t.scheduled_at).toLocaleString("uk-UA")}</span>
                  )}
                </div>
              </div>
              {t.budget != null && (
                <div className="shrink-0 rounded-full bg-brand-light px-3 py-1 text-sm font-semibold text-brand-dark">
                  {t.budget} грн
                </div>
              )}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
