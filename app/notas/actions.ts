'use server';

import { obtenerSesion } from '@/lib/auth';
import { actualizarNota, borrarNota, crearNota } from '@/lib/notas';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { z } from 'zod';

const esquemaNota = z.object({
  titulo: z.string().trim().min(1, 'El título no puede estar vacío.'),
  contenido: z.string().trim().min(1, 'El contenido no puede estar vacío.'),
});

export interface EstadoFormulario {
  error: string | null;
}

export async function crearNotaAction(
  _estadoPrevio: EstadoFormulario,
  formData: FormData
): Promise<EstadoFormulario> {
  const sesion = await obtenerSesion();
  if (!sesion) {
    redirect('/login');
  }

  const resultado = esquemaNota.safeParse({
    titulo: formData.get('titulo'),
    contenido: formData.get('contenido'),
  });

  if (!resultado.success) {
    return { error: resultado.error.issues[0].message };
  }

  const latRaw = formData.get('latitud');
  const lonRaw = formData.get('longitud');
  const latitud = latRaw && String(latRaw).trim() !== '' ? Number(latRaw) : null;
  const longitud = lonRaw && String(lonRaw).trim() !== '' ? Number(lonRaw) : null;

  await crearNota({
    titulo: resultado.data.titulo,
    contenido: resultado.data.contenido,
    latitud: latitud !== null && !Number.isNaN(latitud) ? latitud : null,
    longitud: longitud !== null && !Number.isNaN(longitud) ? longitud : null,
    usuarioId: sesion.id,
  });

  revalidatePath('/notas');
  redirect('/notas');
}

export async function editarNotaAction(id: number, formData: FormData) {
  const sesion = await obtenerSesion();
  if (!sesion) {
    redirect('/login');
  }

  const resultado = esquemaNota.safeParse({
    titulo: formData.get('titulo'),
    contenido: formData.get('contenido'),
  });

  if (!resultado.success) {
    throw new Error(resultado.error.issues[0].message);
  }

  await actualizarNota(id, sesion.id, resultado.data);
  revalidatePath('/notas');
  revalidatePath(`/notas/${id}`);
  redirect(`/notas/${id}`);
}

export async function borrarNotaAction(id: number) {
  const sesion = await obtenerSesion();
  if (!sesion) {
    redirect('/login');
  }

  await borrarNota(id, sesion.id);
  revalidatePath('/notas');
  redirect('/notas');
}