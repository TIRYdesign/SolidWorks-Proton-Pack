import { LoginForm } from "./LoginForm";

export default function LoginPage() {
  return (
    <div className="mx-auto max-w-md px-6 py-16">
      <h1 className="mb-2 text-3xl font-bold text-slate-900">Вхід</h1>
      <p className="mb-8 text-slate-600">
        Увійдіть через email або Google, щоб створювати завдання та робити ставки.
      </p>
      <LoginForm />
    </div>
  );
}
