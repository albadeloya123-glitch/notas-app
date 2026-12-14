import {
  pgTable,
  serial,
  text,
  timestamp,
  boolean,
  doublePrecision,
  integer,
} from 'drizzle-orm/pg-core';

export const usuarios = pgTable('usuarios', {
  id: serial('id').primaryKey(),
  nombre: text('nombre').notNull(),
  email: text('email').notNull().unique(),
  password: text('password').notNull(),
  creadoEn: timestamp('creado_en').defaultNow().notNull(),
});

export const notas = pgTable('notas', {
  id: serial('id').primaryKey(),
  titulo: text('titulo').notNull(),
  contenido: text('contenido').notNull(),
  creadaEn: timestamp('creada_en').defaultNow().notNull(),
  archivada: boolean('archivada').default(false).notNull(),
  latitud: doublePrecision('latitud'),
  longitud: doublePrecision('longitud'),
  usuarioId: integer('usuario_id')
    .notNull()
    .references(() => usuarios.id, { onDelete: 'cascade' }),
});