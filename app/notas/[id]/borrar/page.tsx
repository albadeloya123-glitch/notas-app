import { borrarNotaAction } from '@/app/notas/actions';
import { obtenerSesion } from '@/lib/auth';
import { obtenerNota } from '@/lib/notas';
import Link from 'next/link';
import { notFound, redirect } from 'next/navigation';

export default async function BorrarNotaPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const sesion = await obtenerSesion();
  if (!sesion) redirect('/login');

  const { id } = await params;
  const notaId = Number(id);
  if (Number.isNaN(notaId)) notFound();

  const nota = await obtenerNota(notaId, sesion.id);
  if (!nota) notFound();

  const borrarConId = borrarNotaAction.bind(null, nota.id);

  return (
    <main className="mx-auto max-w-xl p-4 md:p-8">
      <h1 className="text-2xl font-bold">Eliminar nota</h1>
      <p className="mt-2 text-zinc-400">
        ¿Seguro que deseas eliminar <strong>{nota.titulo}</strong>?
      </p>
      <div className="mt-6 flex gap-3">
        <form action={borrarConId}>
          <button
            type="submit"
            className="rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-500"
          >
            Sí, eliminar
          </button>
        </form>
        <Link
          href={`/notas/${nota.id}`}
          className="rounded-lg border border-zinc-700 px-4 py-2 text-sm hover:bg-zinc-800"
        >
          Cancelar
        </Link>
      </div>
    </main>
  );
}