import { editarNotaAction } from '@/app/notas/actions';
import { obtenerSesion } from '@/lib/auth';
import { obtenerNota } from '@/lib/notas';
import Link from 'next/link';
import { notFound, redirect } from 'next/navigation';

export default async function EditarNotaPage({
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

  const editarConId = editarNotaAction.bind(null, nota.id);

  return (
    <main className="mx-auto max-w-xl p-4 md:p-8">
      <Link href={`/notas/${nota.id}`} className="text-sm text-zinc-400 hover:text-white">
        ← Volver a la nota
      </Link>
      <h1 className="mt-4 text-2xl font-bold">Editar nota</h1>
      <form action={editarConId} className="mt-4 flex flex-col gap-4">
        <input
          name="titulo"
          type="text"
          required
          defaultValue={nota.titulo}
          className="rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-2 text-sm"
        />
        <textarea
          name="contenido"
          rows={4}
          required
          defaultValue={nota.contenido}
          className="rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-2 text-sm"
        />
        <button
          type="submit"
          className="w-fit rounded-lg bg-white px-4 py-2 text-sm font-medium text-black"
        >
          Guardar cambios
        </button>
      </form>
    </main>
  );
}