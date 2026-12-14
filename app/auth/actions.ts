'use server';

import { db } from '@/db';
import { usuarios } from '@/db/schema';
import { cerrarSesion, crearSesion } from '@/lib/auth';
import bcrypt from 'bcryptjs';
import { eq } from 'drizzle-orm';
import { redirect } from 'next/navigation';
import { z } from 'zod';

const esquemaRegistro = z.object({
  nombre: z.string().trim().min(2, 'El nombre debe tener al menos 2 caracteres.'),
  email: z.string().trim().email('Ingresa un correo electrónico válido.'),
  password: z.string().min(4, 'La contraseña debe tener al menos 4 caracteres.'),
});

const esquemaLogin = z.object({
  email: z.string().trim().email('Ingresa un correo electrónico válido.'),
  password: z.string().min(1, 'Ingresa tu contraseña.'),
});

export interface EstadoAuth {
  error: string | null;
}

export async function registrarUsuarioAction(
  _estadoPrevio: EstadoAuth,
  formData: FormData
): Promise<EstadoAuth> {
  const resultado = esquemaRegistro.safeParse({
    nombre: formData.get('nombre'),
    email: formData.get('email'),
    password: formData.get('password'),
  });

  if (!resultado.success) {
    return { error: resultado.error.issues[0].message };
  }

  const emailNormalizado = resultado.data.email.toLowerCase();

  const existente = await db
    .select()
    .from(usuarios)
    .where(eq(usuarios.email, emailNormalizado));

  if (existente.length > 0) {
    return { error: 'Ese correo ya está registrado. Inicia sesión.' };
  }

  const passwordHash = await bcrypt.hash(resultado.data.password, 10);

  const [nuevoUsuario] = await db
    .insert(usuarios)
    .values({
      nombre: resultado.data.nombre,
      email: emailNormalizado,
      password: passwordHash,
    })
    .returning();

  await crearSesion({
    id: nuevoUsuario.id,
    nombre: nuevoUsuario.nombre,
    email: nuevoUsuario.email,
  });

  redirect('/notas');
}

export async function loginUsuarioAction(
  _estadoPrevio: EstadoAuth,
  formData: FormData
): Promise<EstadoAuth> {
  const resultado = esquemaLogin.safeParse({
    email: formData.get('email'),
    password: formData.get('password'),
  });

  if (!resultado.success) {
    return { error: resultado.error.issues[0].message };
  }

  const emailNormalizado = resultado.data.email.toLowerCase();

  const encontrados = await db
    .select()
    .from(usuarios)
    .where(eq(usuarios.email, emailNormalizado));

  const usuario = encontrados[0];
  if (!usuario) {
    return { error: 'Correo o contraseña incorrectos.' };
  }

  const valida = await bcrypt.compare(resultado.data.password, usuario.password);
  if (!valida) {
    return { error: 'Correo o contraseña incorrectos.' };
  }

  await crearSesion({
    id: usuario.id,
    nombre: usuario.nombre,
    email: usuario.email,
  });

  redirect('/notas');
}

export async function logoutAction() {
  await cerrarSesion();
  redirect('/login');
}