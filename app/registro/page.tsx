'use client';

import { registrarUsuarioAction, type EstadoAuth } from '@/app/auth/actions';
import Link from 'next/link';
import { useActionState } from 'react';

const estadoInicial: EstadoAuth = { error: null };

export default function RegistroPage() {
  const [estado, formAction, pendiente] = useActionState(
    registrarUsuarioAction,
    estadoInicial
  );

  return (
    <main className="mx-auto max-w-md p-6">
      <h1 className="text-3xl font-bold">Crear cuenta</h1>
      <p className="mt-2 text-sm text-zinc-400">
        Regístrate para guardar tus notas de forma privada.
      </p>

      <form action={formAction} className="mt-6 flex flex-col gap-4">
        {estado.error && (
          <div className="rounded-lg border border-red-700 bg-red-950/60 px-4 py-3 text-sm text-red-200">
            {estado.error}
          </div>
        )}

        <div>
          <label htmlFor="nombre" className="block text-sm font-medium">
            Nombre
          </label>
          <input
            id="nombre"
            name="nombre"
            type="text"
            required
            placeholder="Ej. Luis Mario"
            className="mt-1 w-full rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-2 text-sm focus:border-white focus:outline-none"
          />
        </div>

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
            placeholder="Mínimo 4 caracteres"
            className="mt-1 w-full rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-2 text-sm focus:border-white focus:outline-none"
          />
        </div>

        <button
          type="submit"
          disabled={pendiente}
          className="mt-2 rounded-lg bg-white px-4 py-2 text-sm font-medium text-black hover:bg-zinc-200 disabled:opacity-50"
        >
          {pendiente ? 'Registrando...' : 'Registrarme'}
        </button>
      </form>

      <p className="mt-6 text-center text-sm text-zinc-400">
        ¿Ya tienes cuenta?{' '}
        <Link href="/login" className="text-white underline hover:text-zinc-300">
          Inicia sesión
        </Link>
      </p>
    </main>
  );
}