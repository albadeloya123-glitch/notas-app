import { borrarNotaAction, editarNotaAction } from '@/app/notas/actions';
import { obtenerSesion } from '@/lib/auth';
import { obtenerNota } from '@/lib/notas';
import Link from 'next/link';
import { notFound, redirect } from 'next/navigation';

export default async function DetalleNotaPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const sesion = await obtenerSesion();
  if (!sesion) {
    redirect('/login');
  }

  const { id } = await params;
  const notaId = Number(id);
  if (Number.isNaN(notaId)) {
    notFound();
  }

  const nota = await obtenerNota(notaId, sesion.id);
  if (!nota) {
    notFound();
  }

  const editarConId = editarNotaAction.bind(null, nota.id);
  const borrarConId = borrarNotaAction.bind(null, nota.id);

  return (
    <main className="mx-auto max-w-2xl p-4 md:p-8">
      <Link href="/notas" className="text-sm text-zinc-400 hover:text-white">
        ← Volver a mis notas
      </Link>

      <h1 className="mt-4 text-3xl font-bold">{nota.titulo}</h1>
      <p className="mt-2 whitespace-pre-wrap text-zinc-300">{nota.contenido}</p>

      {nota.latitud !== null && nota.longitud !== null && (
        <div className="mt-3 rounded-lg border border-zinc-800 bg-zinc-900/60 p-3 text-sm">
          <p className="text-emerald-400">
            📍 Coordenadas: {nota.latitud}, {nota.longitud}
          </p>
          <a
            href={`https://www.google.com/maps?q=${nota.latitud},${nota.longitud}`}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-1 inline-block text-xs text-blue-400 underline hover:text-blue-300"
          >
            Ver en Google Maps ↗
          </a>
        </div>
      )}

      <p className="mt-3 text-xs text-zinc-500">
        Creada el {new Date(nota.creadaEn).toLocaleDateString('es-MX')}
      </p>

      <hr className="my-6 border-zinc-800" />

      <h2 className="text-xl font-semibold">Editar nota</h2>
      <form action={editarConId} className="mt-4 flex flex-col gap-4">
        <div>
          <label htmlFor="titulo" className="block text-sm font-medium">
            Título
          </label>
          <input
            id="titulo"
            name="titulo"
            type="text"
            required
            defaultValue={nota.titulo}
            className="mt-1 w-full rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-2 text-sm focus:border-white focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="contenido" className="block text-sm font-medium">
            Contenido
          </label>
          <textarea
            id="contenido"
            name="contenido"
            rows={4}
            required
            defaultValue={nota.contenido}
            className="mt-1 w-full rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-2 text-sm focus:border-white focus:outline-none"
          />
        </div>

        <button
          type="submit"
          className="w-fit rounded-lg bg-white px-4 py-2 text-sm font-medium text-black hover:bg-zinc-200"
        >
          Guardar cambios
        </button>
      </form>

      <form action={borrarConId} className="mt-4">
        <button
          type="submit"
          className="rounded-lg border border-red-800 px-4 py-2 text-sm text-red-400 hover:bg-red-950/60"
        >
          Eliminar nota
        </button>
      </form>
    </main>
  );
}