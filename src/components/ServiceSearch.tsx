"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export function ServiceSearch() {
  const router = useRouter();
  const [query, setQuery] = useState("");

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const q = query.trim();
    router.push(q ? `/tasks/new?query=${encodeURIComponent(q)}` : "/tasks/new");
  }

  return (
    <form
      onSubmit={onSubmit}
      className="mx-auto flex w-full max-w-2xl items-center rounded-full border border-slate-200 bg-white p-1 shadow-lg"
    >
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Яка допомога вам потрібна? Наприклад: «повісити телевізор»"
        className="flex-1 bg-transparent px-5 py-3 text-sm outline-none placeholder:text-slate-400"
      />
      <button
        type="submit"
        className="rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white hover:bg-brand-dark"
      >
        Знайти майстра
      </button>
    </form>
  );
}
