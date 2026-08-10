import { db } from '../db';
import { users } from '../schema/user';
import { sessions } from '../schema/session';
import { eq } from 'drizzle-orm';
import bcrypt from 'bcrypt';

/**
 * Mendaftarkan pengguna baru ke database setelah memvalidasi keunikan email dan mengenkripsi password dengan bcrypt.
 */
export async function registerUser(data: { name: string; email: string; password: string }) {
  // Cek apakah email sudah terdaftar
  const existingUser = await db.select().from(users).where(eq(users.email, data.email)).limit(1);
  if (existingUser.length > 0) {
    throw new Error('email sudah terdaftar');
  }

  // Hash password dengan bcrypt
  const hashedPassword = await bcrypt.hash(data.password, 10);

  // Insert user baru ke database
  await db.insert(users).values({
    name: data.name,
    email: data.email,
    password: hashedPassword,
  });

  return { data: 'OK' };
}

/**
 * Mengambil data profil pengguna yang sedang login berdasarkan token autentikasi aktif yang valid dan belum kedaluwarsa.
 */
export async function getCurrentUserByToken(token: string) {
  const sessionResult = await db.select().from(sessions).where(eq(sessions.token, token)).limit(1);
  const session = sessionResult[0];
  if (!session) {
    throw new Error('Unauthorized');
  }

  if (new Date() > new Date(session.expiresAt)) {
    await db.delete(sessions).where(eq(sessions.token, token));
    throw new Error('Unauthorized');
  }

  const userResult = await db.select().from(users).where(eq(users.id, session.userId)).limit(1);
  const user = userResult[0];
  if (!user) {
    throw new Error('Unauthorized');
  }

  return {
    id: user.id,
    name: user.name,
    email: user.email,
    created_at: user.createdAt instanceof Date ? user.createdAt.toISOString() : user.createdAt,
  };
}

/**
 * Melakukan autentikasi pengguna berdasarkan email dan password, memverifikasi hash bcrypt, serta membuat sesi baru dengan token dan masa berlaku (expiration time).
 */
export async function loginUser(data: { email: string; password: string }) {
  // Cari user berdasarkan email
  const userResult = await db.select().from(users).where(eq(users.email, data.email)).limit(1);
  const user = userResult[0];

  if (!user) {
    throw new Error('email atau password salah');
  }

  // Verifikasi password dengan bcrypt
  const isPasswordValid = await bcrypt.compare(data.password, user.password);
  if (!isPasswordValid) {
    throw new Error('email atau password salah');
  }

  // Generate token UUID
  const token = crypto.randomUUID();
  const expiresAt = new Date(Date.now() + 24 * 60 * 60 * 1000); // 24 hours from now

  // Simpan session ke database
  await db.insert(sessions).values({
    token,
    userId: user.id,
    expiresAt,
  });

  return { data: token };
}

/**
 * Menghapus sesi pengguna dari database berdasarkan token untuk mengakhiri sesi aktif.
 */
export async function logoutUser(token: string) {
  const sessionResult = await db.select().from(sessions).where(eq(sessions.token, token)).limit(1);
  if (sessionResult.length === 0) {
    throw new Error('Unauthorized');
  }

  await db.delete(sessions).where(eq(sessions.token, token));
  return { data: 'OK' };
}
