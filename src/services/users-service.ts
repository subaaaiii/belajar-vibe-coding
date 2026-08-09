import { db } from '../db';
import { users } from '../schema/user';
import { eq } from 'drizzle-orm';
import bcrypt from 'bcrypt';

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
