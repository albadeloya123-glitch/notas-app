import { Suspense } from "react";
import Link from "next/link";
import { obtenerNotas } from "@/lib/notas";
import { TablaNotas } from "@/components/TablaNotas";
import { BuscadorNotas } from "@/components/BuscadorNotas";

async function ListaNotas({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q } = await searchParams;
  const busqueda = q?.trim() || "";
  const notas = await obtenerNotas(busqueda);

  if (notas.length === 0 && busqueda) {
    return (
      <p className="mt-4 text-zinc-500">
        No se encontraron notas para «{busqueda}».
      </p>
    );
  }

  return <TablaNotas notas={notas} />;
}

export default function NotasPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  return (
    <main className="p-4 md:p-8">
      <h1 className="text-3xl font-bold">Mis notas</h1>
      <div className="mt-4 flex flex-wrap items-center gap-3">
        <Link
          href="/notas/nueva"
          className="rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
        >
          Nueva nota
        </Link>
        <Suspense fallback={null}>
          <BuscadorNotas />
        </Suspense>
      </div>
      <Suspense fallback={<p className="mt-4">Cargando notas...</p>}>
        <ListaNotas searchParams={searchParams} />
      </Suspense>
    </main>
  );
}