import Link from "next/link";

export function Navbar() {
  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <Link href="/" className="text-xl font-bold text-brand">
          HandyClone
        </Link>
        <nav className="flex items-center gap-6 text-sm">
          <Link href="/tasks" className="text-slate-700 hover:text-brand">
            Стрічка завдань
          </Link>
          <Link
            href="/tasks/new"
            className="rounded-full bg-brand px-4 py-2 font-medium text-white hover:bg-brand-dark"
          >
            Створити завдання
          </Link>
          <Link href="/login" className="text-slate-700 hover:text-brand">
            Увійти
          </Link>
        </nav>
      </div>
    </header>
  );
}
