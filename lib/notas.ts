import { db } from '@/db';
import { notas } from '@/db/schema';
import { and, desc, eq, ilike, or } from 'drizzle-orm';

export type Nota = typeof notas.$inferSelect;

function escaparLike(texto: string): string {
  return texto.replace(/[\\%_]/g, (c) => `\\${c}`);
}

export async function obtenerNotas(
  usuarioId: number,
  busqueda?: string
): Promise<Nota[]> {
  const termino = busqueda?.trim();
  const filtroUsuario = eq(notas.usuarioId, usuarioId);

  if (!termino) {
    return await db
      .select()
      .from(notas)
      .where(filtroUsuario)
      .orderBy(desc(notas.creadaEn));
  }

  const patron = `%${escaparLike(termino)}%`;
  return await db
    .select()
    .from(notas)
    .where(
      and(
        filtroUsuario,
        or(ilike(notas.titulo, patron), ilike(notas.contenido, patron))
      )
    )
    .orderBy(desc(notas.creadaEn));
}

export async function obtenerNota(
  id: number,
  usuarioId: number
): Promise<Nota | undefined> {
  const resultado = await db
    .select()
    .from(notas)
    .where(and(eq(notas.id, id), eq(notas.usuarioId, usuarioId)));
  return resultado[0];
}

export async function crearNota(datos: {
  titulo: string;
  contenido: string;
  latitud?: number | null;
  longitud?: number | null;
  usuarioId: number;
}): Promise<Nota> {
  const [nueva] = await db
    .insert(notas)
    .values({
      titulo: datos.titulo,
      contenido: datos.contenido,
      latitud: datos.latitud ?? null,
      longitud: datos.longitud ?? null,
      usuarioId: datos.usuarioId,
    })
    .returning();
  return nueva;
}

export async function actualizarNota(
  id: number,
  usuarioId: number,
  datos: { titulo: string; contenido: string }
): Promise<Nota | undefined> {
  const [actualizada] = await db
    .update(notas)
    .set({
      titulo: datos.titulo,
      contenido: datos.contenido,
    })
    .where(and(eq(notas.id, id), eq(notas.usuarioId, usuarioId)))
    .returning();
  return actualizada;
}

export async function borrarNota(
  id: number,
  usuarioId: number
): Promise<boolean> {
  const eliminadas = await db
    .delete(notas)
    .where(and(eq(notas.id, id), eq(notas.usuarioId, usuarioId)))
    .returning();
  return eliminadas.length > 0;
}