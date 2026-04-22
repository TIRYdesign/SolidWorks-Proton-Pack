import { CategoryGrid } from "@/components/CategoryGrid";
import { ServiceSearch } from "@/components/ServiceSearch";
import { DEFAULT_CATEGORIES } from "@/lib/categories";

export default function HomePage() {
  return (
    <div>
      <section className="bg-brand-light">
        <div className="mx-auto max-w-6xl px-6 py-20 text-center">
          <h1 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
            Майстер для будь-якої задачі — за годину
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-lg text-slate-700">
            Збірка меблів, дрібний ремонт, прибирання — сотні перевірених хендіменів
            поруч із вами.
          </p>
          <div className="mt-8">
            <ServiceSearch />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16">
        <h2 className="mb-8 text-2xl font-semibold text-slate-900">
          Популярні категорії
        </h2>
        <CategoryGrid categories={DEFAULT_CATEGORIES} />
      </section>

      <section className="border-t border-slate-200 bg-slate-50">
        <div className="mx-auto grid max-w-6xl gap-8 px-6 py-16 sm:grid-cols-3">
          <Step n={1} title="Опишіть задачу">
            Розкажіть, що потрібно зробити, де й коли.
          </Step>
          <Step n={2} title="Отримайте пропозиції">
            Майстри відгукнуться зі своєю ціною та рейтингом.
          </Step>
          <Step n={3} title="Оберіть і оплатіть">
            Безпечна оплата після завершення роботи.
          </Step>
        </div>
      </section>
    </div>
  );
}

function Step({ n, title, children }: { n: number; title: string; children: React.ReactNode }) {
  return (
    <div>
      <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-brand text-white font-semibold">
        {n}
      </div>
      <h3 className="mb-1 text-lg font-semibold text-slate-900">{title}</h3>
      <p className="text-sm text-slate-600">{children}</p>
    </div>
  );
}
