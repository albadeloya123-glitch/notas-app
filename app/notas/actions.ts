"use server";

import { z } from "zod";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { crearNota, actualizarNota, borrarNota } from "@/lib/notas";

const esquemaNota = z.object({
  titulo: z.string().trim().min(1, "El título es obligatorio").max(255),
  contenido: z.string().trim().min(1, "El contenido es obligatorio"),
});

export async function crearNotaAction(
  estado: { error: string | null },
  formData: FormData
): Promise<{ error: string | null }> {
  const resultado = esquemaNota.safeParse({
    titulo: formData.get("titulo"),
    contenido: formData.get("contenido"),
  });

  if (!resultado.success) {
    return { error: resultado.error.issues[0].message };
  }

  await crearNota(resultado.data);
  revalidatePath("/notas");
  redirect("/notas");
}

export async function editarNotaAction(id: number, formData: FormData) {
  if (!Number.isInteger(id)) throw new Error("ID inválido");

  const resultado = esquemaNota.safeParse({
    titulo: formData.get("titulo"),
    contenido: formData.get("contenido"),
  });

  if (!resultado.success) {
    throw new Error(resultado.error.issues[0].message);
  }

  await actualizarNota(id, resultado.data);
  revalidatePath("/notas");
  revalidatePath(`/notas/${id}`);
  redirect(`/notas/${id}`);
}

export async function borrarNotaAction(id: number) {
  if (!Number.isInteger(id)) throw new Error("ID inválido");

  await borrarNota(id);
  revalidatePath("/notas");
  redirect("/notas");
}