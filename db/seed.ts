import { db } from './index';
import { notas, usuarios } from './schema';
import bcrypt from 'bcryptjs';

async function seed() {
  const passwordHash = await bcrypt.hash('1234', 10);

  const [demo] = await db
    .insert(usuarios)
    .values({
      nombre: 'Usuario Demo',
      email: 'demo@notas.app',
      password: passwordHash,
    })
    .onConflictDoNothing()
    .returning();

  if (demo) {
    await db.insert(notas).values([
      {
        titulo: 'Comprar café',
        contenido: 'Granos medianos, 1 kg.',
        usuarioId: demo.id,
      },
      {
        titulo: 'Estudiar Next.js',
        contenido: 'Repasar layouts y rutas.',
        usuarioId: demo.id,
      },
    ]);
  }
}

seed()
  .then(() => {
    console.log('Seed completado');
    process.exit(0);
  })
  .catch((err) => {
    console.error(err);
    process.exit(1);
  });