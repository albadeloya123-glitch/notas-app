import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { obtenerNota } from "@/lib/notas";
import { borrarNotaAction } from "@/app/notas/actions";

async function ConfirmarBorrado({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const nota = await obtenerNota(Number(id));

  if (!nota) {
    notFound();
  }

  const borrarConId = borrarNotaAction.bind(null, nota.id);

  return (
    <div className="mt-4">
      <p>
        ¿Seguro que quieres borrar la nota <strong>{nota.titulo}</strong>? Esta
        acción no se puede deshacer.
      </p>
      <div className="mt-6 flex gap-3">
        <form action={borrarConId}>
          <button
            type="submit"
            className="rounded bg-red-600 px-4 py-2 text-white hover:bg-red-700"
          >
            Sí, borrar
          </button>
        </form>
        <Link href={`/notas/${nota.id}`} className="rounded border px-4 py-2">
          Cancelar
        </Link>
      </div>
    </div>
  );
}

export default function BorrarNotaPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <main className="p-4 md:p-8">
      <h1 className="text-3xl font-bold">Borrar nota</h1>
      <Suspense fallback={<p className="mt-4">Cargando nota...</p>}>
        <ConfirmarBorrado params={params} />
      </Suspense>
    </main>
  );
}