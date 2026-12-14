import { db } from '@/db';
import { notas, usuarios } from '@/db/schema';
import { desc } from 'drizzle-orm';

export const dynamic = 'force-dynamic';

export default async function TablaDBPage() {
  const listaUsuarios = await db.select().from(usuarios).orderBy(desc(usuarios.id));
  const listaNotas = await db.select().from(notas).orderBy(desc(notas.id));

  return (
    <main className="mx-auto max-w-4xl p-6">
      <h1 className="text-2xl font-bold">Registros en Base de Datos (PostgreSQL / Neon)</h1>

      <h2 className="mt-6 text-xl font-semibold">Tabla: usuarios</h2>
      <table className="mt-2 w-full border-collapse border border-zinc-700 text-left text-sm">
        <thead>
          <tr className="bg-zinc-900">
            <th className="border border-zinc-700 p-2">ID</th>
            <th className="border border-zinc-700 p-2">Nombre</th>
            <th className="border border-zinc-700 p-2">Email</th>
          </tr>
        </thead>
        <tbody>
          {listaUsuarios.map((u) => (
            <tr key={u.id}>
              <td className="border border-zinc-700 p-2">{u.id}</td>
              <td className="border border-zinc-700 p-2">{u.nombre}</td>
              <td className="border border-zinc-700 p-2">{u.email}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <h2 className="mt-8 text-xl font-semibold">Tabla: notas</h2>
      <table className="mt-2 w-full border-collapse border border-zinc-700 text-left text-sm">
        <thead>
          <tr className="bg-zinc-900">
            <th className="border border-zinc-700 p-2">ID</th>
            <th className="border border-zinc-700 p-2">Usuario ID</th>
            <th className="border border-zinc-700 p-2">Título</th>
            <th className="border border-zinc-700 p-2">Contenido</th>
            <th className="border border-zinc-700 p-2">Ubicación</th>
          </tr>
        </thead>
        <tbody>
          {listaNotas.map((n) => (
            <tr key={n.id}>
              <td className="border border-zinc-700 p-2">{n.id}</td>
              <td className="border border-zinc-700 p-2">{n.usuarioId}</td>
              <td className="border border-zinc-700 p-2">{n.titulo}</td>
              <td className="border border-zinc-700 p-2">{n.contenido}</td>
              <td className="border border-zinc-700 p-2">
                {n.latitud !== null ? `${n.latitud}, ${n.longitud}` : 'Sin GPS'}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </main>
  );
}