import type { Metadata } from 'next';
import Link from 'next/link';
import { logoutAction } from '@/app/auth/actions';
import { obtenerSesion } from '@/lib/auth';
import './globals.css';

export const metadata: Metadata = {
  title: 'Notas App',
  description: 'Aplicación web full-stack de notas personales',
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const sesion = await obtenerSesion();

  return (
    <html lang="es">
      <body className="min-h-screen bg-zinc-950 text-zinc-100 antialiased">
        <nav className="border-b border-zinc-800 bg-zinc-900/60">
          <div className="mx-auto flex max-w-4xl flex-wrap items-center justify-between gap-4 px-4 py-3">
            <div className="flex items-center gap-5 text-sm font-medium">
              <Link href="/" className="hover:text-zinc-300">
                Inicio
              </Link>
              <Link href="/about" className="hover:text-zinc-300">
                Acerca de
              </Link>
              <Link href="/notas" className="hover:text-zinc-300">
                Mis Notas
              </Link>
            </div>

            <div className="flex items-center gap-3 text-sm">
              {sesion ? (
                <>
                  <span className="text-zinc-400">
                    Hola, <strong className="text-white">{sesion.nombre}</strong>
                  </span>
                  <form action={logoutAction}>
                    <button
                      type="submit"
                      className="rounded-md border border-zinc-700 px-3 py-1 text-xs text-zinc-300 hover:bg-zinc-800 hover:text-white"
                    >
                      Cerrar sesión
                    </button>
                  </form>
                </>
              ) : (
                <>
                  <Link
                    href="/login"
                    className="rounded-md border border-zinc-700 px-3 py-1 text-xs hover:bg-zinc-800"
                  >
                    Iniciar sesión
                  </Link>
                  <Link
                    href="/registro"
                    className="rounded-md bg-white px-3 py-1 text-xs font-medium text-black hover:bg-zinc-200"
                  >
                    Registrarse
                  </Link>
                </>
              )}
            </div>
          </div>
        </nav>

        {children}
      </body>
    </html>
  );
}