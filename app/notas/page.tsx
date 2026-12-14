import { obtenerSesion } from '@/lib/auth';
import { obtenerNotas } from '@/lib/notas';
import Link from 'next/link';
import { redirect } from 'next/navigation';

export default async function NotasPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const sesion = await obtenerSesion();
  if (!sesion) {
    redirect('/login');
  }

  const { q } = await searchParams;
  const listaNotas = await obtenerNotas(sesion.id, q);

  return (
    <main className="mx-auto max-w-4xl p-4 md:p-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">Mis notas</h1>
          <p className="mt-1 text-sm text-zinc-400">
            Notas privadas de {sesion.nombre} ({sesion.email})
          </p>
        </div>

        <Link
          href="/notas/nueva"
          className="rounded-lg bg-white px-4 py-2 text-sm font-medium text-black hover:bg-zinc-200"
        >
          + Nueva nota
        </Link>
      </div>

      <form method="GET" className="mt-6 flex gap-2">
        <input
          type="text"
          name="q"
          defaultValue={q ?? ''}
          placeholder="Buscar en tus notas..."
          className="w-full rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-2 text-sm focus:border-white focus:outline-none"
        />
        <button
          type="submit"
          className="rounded-lg border border-zinc-700 px-4 py-2 text-sm hover:bg-zinc-800"
        >
          Buscar
        </button>
      </form>

      {listaNotas.length === 0 ? (
        <div className="mt-8 rounded-xl border border-dashed border-zinc-700 bg-zinc-900/40 p-8 text-center">
          <p className="text-base font-medium text-zinc-200">
            {q
              ? `No se encontraron notas con "${q}".`
              : 'Aún no tienes notas guardadas.'}
          </p>
          <p className="mt-1 text-sm text-zinc-400">
            Cada usuario visualiza únicamente sus propias notas. Crea la primera para comenzar.
          </p>
          <Link
            href="/notas/nueva"
            className="mt-4 inline-block rounded-lg bg-white px-4 py-2 text-sm font-medium text-black hover:bg-zinc-200"
          >
            + Crear mi primera nota
          </Link>
        </div>
      ) : (
        <ul className="mt-6 flex flex-col gap-3">
          {listaNotas.map((nota) => (
            <li
              key={nota.id}
              className="rounded-xl border border-zinc-800 bg-zinc-900/60 p-4 transition hover:border-zinc-600"
            >
              <Link href={`/notas/${nota.id}`} className="block">
                <div className="flex items-start justify-between gap-2">
                  <h2 className="text-lg font-semibold text-white">
                    {nota.titulo}
                  </h2>
                  <span className="text-xs text-zinc-500">
                    {new Date(nota.creadaEn).toLocaleDateString('es-MX')}
                  </span>
                </div>
                <p className="mt-1 line-clamp-2 text-sm text-zinc-400">
                  {nota.contenido}
                </p>
                {nota.latitud !== null && nota.longitud !== null && (
                  <p className="mt-2 text-xs text-emerald-400">
                    📍 Ubicación GPS: {nota.latitud.toFixed(6)}, {nota.longitud.toFixed(6)}
                  </p>
                )}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}