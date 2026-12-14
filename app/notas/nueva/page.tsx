import { FormularioCrearNota } from "@/components/FormularioCrearNota";
import { obtenerSesion } from "@/lib/auth";
import { redirect } from "next/navigation";

export default async function NuevaNotaPage() {
  const sesion = await obtenerSesion();
  if (!sesion) {
    redirect("/login");
  }

  return (
    <main className="mx-auto max-w-2xl p-4 md:p-8">
      <h1 className="text-3xl font-bold">Nueva nota</h1>
      <FormularioCrearNota />
    </main>
  );
}