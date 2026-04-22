"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";
import type { Category } from "@/lib/types";

interface Props {
  categories: Category[];
  defaultCategory?: string;
  defaultTitle?: string;
}

export function NewTaskForm({ categories, defaultCategory, defaultTitle }: Props) {
  const router = useRouter();
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    const fd = new FormData(e.currentTarget);
    const supabase = createSupabaseBrowserClient();

    const { data: auth } = await supabase.auth.getUser();
    if (!auth.user) {
      router.push("/login?next=/tasks/new");
      return;
    }

    const categorySlug = String(fd.get("category") || "");
    const category = categories.find((c) => c.slug === categorySlug);

    const { error } = await supabase.from("tasks").insert({
      client_id: auth.user.id,
      category_id: category?.id ?? null,
      title: String(fd.get("title") || ""),
      description: String(fd.get("description") || ""),
      address: String(fd.get("address") || "") || null,
      scheduled_at: (fd.get("scheduled_at") as string) || null,
      budget: fd.get("budget") ? Number(fd.get("budget")) : null,
    });

    setSubmitting(false);
    if (error) {
      setError(error.message);
      return;
    }
    router.push("/tasks");
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5 rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
      <Field label="Категорія">
        <select
          name="category"
          defaultValue={defaultCategory ?? ""}
          required
          className="w-full rounded-lg border border-slate-300 px-3 py-2"
        >
          <option value="" disabled>
            Оберіть категорію
          </option>
          {categories.map((c) => (
            <option key={c.slug} value={c.slug}>
              {c.name}
            </option>
          ))}
        </select>
      </Field>

      <Field label="Короткий заголовок">
        <input
          name="title"
          required
          defaultValue={defaultTitle}
          placeholder="Наприклад: зібрати шафу IKEA PAX"
          className="w-full rounded-lg border border-slate-300 px-3 py-2"
        />
      </Field>

      <Field label="Опис завдання">
        <textarea
          name="description"
          required
          rows={5}
          placeholder="Деталі: розмір, інструменти, особливості доступу…"
          className="w-full rounded-lg border border-slate-300 px-3 py-2"
        />
      </Field>

      <Field label="Адреса">
        <input
          name="address"
          placeholder="Київ, вул. Хрещатик 1"
          className="w-full rounded-lg border border-slate-300 px-3 py-2"
        />
      </Field>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Бажана дата та час">
          <input
            name="scheduled_at"
            type="datetime-local"
            className="w-full rounded-lg border border-slate-300 px-3 py-2"
          />
        </Field>
        <Field label="Бюджет, грн">
          <input
            name="budget"
            type="number"
            min={0}
            step={50}
            placeholder="1000"
            className="w-full rounded-lg border border-slate-300 px-3 py-2"
          />
        </Field>
      </div>

      {error && (
        <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="w-full rounded-full bg-brand py-3 font-semibold text-white hover:bg-brand-dark disabled:opacity-60"
      >
        {submitting ? "Публікуємо…" : "Опублікувати завдання"}
      </button>
    </form>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1 block text-sm font-medium text-slate-700">{label}</span>
      {children}
    </label>
  );
}
