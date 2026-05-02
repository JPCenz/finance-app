
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import authApi from "../../lib/authApi";

export default function Login() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    
    try {
      // Usar instancia authApi (proxy /api)
      const res = await authApi.post('/auth/login', { email, password });
      const authData = res.data;
      const { token } = authData;

      // Guardar token en localStorage
      localStorage.setItem('auth_token', token);
      if (remember) {
        localStorage.setItem('auth_remember', 'true');
      }

      // Redirigir a home
      router.push('/');
    } catch (err: any) {
      const message = err?.response?.data?.error || err?.message || 'Error durante login';
      setError(message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-between py-32 px-6 bg-white dark:bg-black sm:items-start">
        <h1 className="max-w-xs text-3xl font-semibold leading-10 tracking-tight text-black dark:text-zinc-50">
          Login Finanzas
        </h1>

        <form onSubmit={handleSubmit} className="mt-8 w-full max-w-md space-y-4">
          <div>
            <label htmlFor="email" className="block mb-2 text-sm font-medium text-zinc-700 dark:text-zinc-200">
              Email
            </label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              placeholder="tu@email.com"
              className="w-full px-3 py-2 border border-zinc-300 rounded-md text-zinc-900 placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-zinc-900 dark:border-zinc-700 dark:text-white"
            />
          </div>

          <div>
            <label htmlFor="password" className="block mb-2 text-sm font-medium text-zinc-700 dark:text-zinc-200">
              Contraseña
            </label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              placeholder="Min 8 caracteres"
              className="w-full px-3 py-2 border border-zinc-300 rounded-md text-zinc-900 placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-zinc-900 dark:border-zinc-700 dark:text-white"
            />
          </div>

          <label className="inline-flex items-center">
            <input
              type="checkbox"
              checked={remember}
              onChange={(e) => setRemember(e.target.checked)}
              className="w-4 h-4 rounded border-zinc-300"
            />
            <span className="ml-2 text-sm text-zinc-700 dark:text-zinc-200">Recuérdame por 7 días</span>
          </label>

          {error && (
            <div className="text-sm text-red-600 bg-red-50 p-3 rounded dark:bg-red-900/20 dark:text-red-400">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-medium py-2 px-4 rounded-md transition"
          >
            {loading ? 'Ingresando...' : 'Ingresar'}
          </button>
        </form>
      </main>
    </div>
  );
}