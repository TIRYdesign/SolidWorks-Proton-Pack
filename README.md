# HandyClone

MVP платформа для замовлення послуг хендімена (клон TaskRabbit).

## Стек

- **Frontend:** Next.js 14 (App Router) + TypeScript + Tailwind CSS
- **Backend / DB:** Supabase (PostgreSQL + Auth)
- **Карти:** Google Maps / Mapbox (додати ключ у `.env.local`)

## Ролі

- **Client** — створює завдання, обирає майстра, платить.
- **Handyman** — переглядає стрічку замовлень, робить ставки (bids), виконує роботу.

## Швидкий старт

```bash
cp .env.example .env.local   # заповнити ключі Supabase
npm install
npm run dev
```

Відкрити http://localhost:3000.

## Налаштування Supabase

1. Створити проєкт на https://supabase.com.
2. У SQL Editor виконати `supabase/schema.sql`.
3. Скопіювати `NEXT_PUBLIC_SUPABASE_URL` та `NEXT_PUBLIC_SUPABASE_ANON_KEY` у `.env.local`.

## Структура

```
src/
  app/                  # Next.js App Router
    page.tsx            # Головна з пошуком послуг
    tasks/
      page.tsx          # Стрічка завдань
      new/page.tsx      # Форма створення завдання
    login/page.tsx      # Вхід / реєстрація
  components/           # React-компоненти
  lib/supabase/         # Клієнти Supabase (browser + server)
supabase/
  schema.sql            # Схема БД (users, tasks, bids, reviews, messages)
```

## Roadmap MVP

- [x] Схема БД (users, tasks, bids, reviews, messages)
- [x] Головна з категоріями та пошуком
- [x] Форма створення завдання
- [ ] Auth (email + Google) через Supabase
- [ ] Стрічка завдань для хендіменів
- [ ] Система ставок (bids)
- [ ] Чат між клієнтом і майстром
- [ ] Рейтинги та відгуки
- [ ] Stripe Connect для виплат
