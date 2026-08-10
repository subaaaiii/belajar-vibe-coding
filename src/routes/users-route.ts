import { Elysia, t } from 'elysia';
import { registerUser, loginUser, getCurrentUserByToken, logoutUser } from '../services/users-service';

function extractBearerToken(headers: Record<string, string | undefined>): string {
  const authHeader = headers.authorization || headers.Authorization;
  if (!authHeader || typeof authHeader !== 'string' || !authHeader.startsWith('Bearer ')) {
    throw new Error('Unauthorized');
  }
  const token = authHeader.slice(7).trim();
  if (!token) {
    throw new Error('Unauthorized');
  }
  return token;
}

export const usersRoute = new Elysia()
  .post(
    '/api/users',
    async ({ body, set }) => {
      try {
        const { name, email, password } = body;
        const result = await registerUser({ name, email, password });
        return result;
      } catch (error: any) {
        set.status = 400;
        return { error: error.message || 'Terjadi kesalahan' };
      }
    },
    {
      body: t.Object({
        name: t.String({ minLength: 1, maxLength: 255, examples: ['John Doe'] }),
        email: t.String({ format: 'email', maxLength: 255, examples: ['john@example.com'] }),
        password: t.String({ minLength: 6, maxLength: 255, examples: ['password123'] }),
      }),
      detail: {
        summary: 'Register User',
        description: 'Mendaftarkan pengguna baru ke sistem.',
        tags: ['Users'],
      },
      response: {
        200: t.Object({
          data: t.String({ examples: ['OK'] }),
        }),
        400: t.Object({
          error: t.String({ examples: ['email sudah terdaftar'] }),
        }),
      },
    }
  )
  .get(
    '/api/users/current',
    async ({ headers, set }) => {
      try {
        const token = extractBearerToken(headers);
        const userData = await getCurrentUserByToken(token);
        return { data: userData };
      } catch (error: any) {
        if (error.message === 'Unauthorized') {
          set.status = 401;
          return { error: 'Unauthorized' };
        }
        set.status = 500;
        return { error: error.message || 'Internal Server Error' };
      }
    },
    {
      detail: {
        summary: 'Get Current User Profile',
        description: 'Mengambil profil pengguna yang sedang login menggunakan Bearer token.',
        tags: ['Users'],
      },
      response: {
        200: t.Object({
          data: t.Object({
            id: t.Number({ examples: [1] }),
            name: t.String({ examples: ['John Doe'] }),
            email: t.String({ examples: ['john@example.com'] }),
            created_at: t.String({ examples: ['2026-08-11T12:00:00.000Z'] }),
          }),
        }),
        401: t.Object({
          error: t.String({ examples: ['Unauthorized'] }),
        }),
        500: t.Object({
          error: t.String({ examples: ['Internal Server Error'] }),
        }),
      },
    }
  )
  .post(
    '/api/users/login',
    async ({ body, set }) => {
      try {
        const { email, password } = body;
        const result = await loginUser({ email, password });
        return result;
      } catch (error: any) {
        set.status = 400;
        return { error: error.message || 'Terjadi kesalahan' };
      }
    },
    {
      body: t.Object({
        email: t.String({ format: 'email', maxLength: 255, examples: ['john@example.com'] }),
        password: t.String({ minLength: 1, maxLength: 255, examples: ['password123'] }),
      }),
      detail: {
        summary: 'Login User',
        description: 'Autentikasi pengguna dan mengembalikan token sesi aktif.',
        tags: ['Users'],
      },
      response: {
        200: t.Object({
          data: t.String({ examples: ['0d476956-30ab-4783-a63c-a2b3ace9759b'] }),
        }),
        400: t.Object({
          error: t.String({ examples: ['email atau password salah'] }),
        }),
      },
    }
  )
  .delete(
    '/api/users/logout',
    async ({ headers, set }) => {
      try {
        const token = extractBearerToken(headers);
        const result = await logoutUser(token);
        return result;
      } catch (error: any) {
        if (error.message === 'Unauthorized') {
          set.status = 401;
          return { error: 'Unauthorized' };
        }
        set.status = 500;
        return { error: error.message || 'Internal Server Error' };
      }
    },
    {
      detail: {
        summary: 'Logout User',
        description: 'Menghapus sesi aktif berdasarkan Bearer token.',
        tags: ['Users'],
      },
      response: {
        200: t.Object({
          data: t.String({ examples: ['OK'] }),
        }),
        401: t.Object({
          error: t.String({ examples: ['Unauthorized'] }),
        }),
        500: t.Object({
          error: t.String({ examples: ['Internal Server Error'] }),
        }),
      },
    }
  );
