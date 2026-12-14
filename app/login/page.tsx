'use client';

import { loginUsuarioAction, type EstadoAuth } from '@/app/auth/actions';
import Link from 'next/link';
import { useActionState } from 'react';

const estadoInicial: EstadoAuth = { error: null };

export default function LoginPage() {
  const [estado, formAction, pendiente] = useActionState(
    loginUsuarioAction,
    estadoInicial
  );

  return (
    <main className="mx-auto max-w-md p-6">
      <h1 className="text-3xl font-bold">Iniciar sesión</h1>
      <p className="mt-2 text-sm text-zinc-400">
        Ingresa con tu cuenta para ver y administrar tus notas personales.
      </p>

      <form action={formAction} className="mt-6 flex flex-col gap-4">
        {estado.error && (
          <div className="rounded-lg border border-red-700 bg-red-950/60 px-4 py-3 text-sm text-red-200">
            {estado.error}
          </div>
        )}

        <div>
          <label htmlFor="email" className="block text-sm font-medium">
            Correo electrónico
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            placeholder="ejemplo@correo.com"
            className="mt-1 w-full rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-2 text-sm focus:border-white focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="password" className="block text-sm font-medium">
            Contraseña
          </label>
          <input
            id="password"
            name="password"
            type="password"
            required
            placeholder="••••••"
            className="mt-1 w-full rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-2 text-sm focus:border-white focus:outline-none"
          />
        </div>

        <button
          type="submit"
          disabled={pendiente}
          className="mt-2 rounded-lg bg-white px-4 py-2 text-sm font-medium text-black hover:bg-zinc-200 disabled:opacity-50"
        >
          {pendiente ? 'Entrando...' : 'Entrar'}
        </button>
      </form>

      <p className="mt-6 text-center text-sm text-zinc-400">
        ¿Aún no tienes cuenta?{' '}
        <Link href="/registro" className="text-white underline hover:text-zinc-300">
          Regístrate aquí
        </Link>
      </p>
    </main>
  );
}