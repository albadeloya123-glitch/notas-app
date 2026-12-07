import { and, eq, ilike, or } from "drizzle-orm";
import { db } from "@/db";
import { notas } from "@/db/schema";

export type Nota = typeof notas.$inferSelect;

function escaparLike(texto: string) {
  return texto.replace(/[\\%_]/g, "\\$&");
}

export async function obtenerNotas(busqueda?: string): Promise<Nota[]> {
  const texto = busqueda?.trim();

  if (!texto) {
    return db
      .select()
      .from(notas)
      .where(eq(notas.archivada, false))
      .orderBy(notas.id);
  }

  const patron = `%${escaparLike(texto)}%`;

  return db
    .select()
    .from(notas)
    .where(
      and(
        eq(notas.archivada, false),
        or(ilike(notas.titulo, patron), ilike(notas.contenido, patron))
      )
    )
    .orderBy(notas.id);
}

export async function obtenerNota(id: number): Promise<Nota | undefined> {
  if (!Number.isInteger(id)) return undefined;
  const [nota] = await db.select().from(notas).where(eq(notas.id, id));
  return nota;
}

export async function crearNota(datos: {
  titulo: string;
  contenido: string;
  latitud?: number | null;
  longitud?: number | null;
}) {
  await db.insert(notas).values(datos);
}

export async function actualizarNota(
  id: number,
  datos: { titulo: string; contenido: string }
) {
  await db.update(notas).set(datos).where(eq(notas.id, id));
}

export async function borrarNota(id: number) {
  await db.delete(notas).where(eq(notas.id, id));
}