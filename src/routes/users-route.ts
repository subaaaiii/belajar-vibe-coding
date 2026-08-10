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
        name: t.String({ minLength: 1, maxLength: 255 }),
        email: t.String({ format: 'email', maxLength: 255 }),
        password: t.String({ minLength: 6, maxLength: 255 }),
      }),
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
        email: t.String({ format: 'email', maxLength: 255 }),
        password: t.String({ minLength: 1, maxLength: 255 }),
      }),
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
    }
  );
