import { Elysia, t } from 'elysia';
import { registerUser, loginUser, getCurrentUserByToken, logoutUser } from '../services/users-service';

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
        name: t.String(),
        email: t.String(),
        password: t.String(),
      }),
    }
  )
  .get(
    '/api/users/current',
    async ({ headers, set }) => {
      try {
        const authHeader = headers.authorization || headers.Authorization;
        if (!authHeader || typeof authHeader !== 'string' || !authHeader.startsWith('Bearer ')) {
          set.status = 401;
          return { error: 'Unauthorized' };
        }

        const token = authHeader.slice(7).trim();
        if (!token) {
          set.status = 401;
          return { error: 'Unauthorized' };
        }

        const userData = await getCurrentUserByToken(token);
        return { data: userData };
      } catch (error: any) {
        set.status = 401;
        return { error: 'Unauthorized' };
      }
    }
  )
  .post(
    '/api/users/login',
    async ({ body, set }) => {
      try {
        const { name, password } = body;
        const result = await loginUser({ name, password });
        return result;
      } catch (error: any) {
        set.status = 400;
        return { error: error.message || 'Terjadi kesalahan' };
      }
    },
    {
      body: t.Object({
        name: t.String(),
        password: t.String(),
      }),
    }
  )
  .delete(
    '/api/users/logout',
    async ({ headers, set }) => {
      try {
        const authHeader = headers.authorization || headers.Authorization;
        if (!authHeader || typeof authHeader !== 'string' || !authHeader.startsWith('Bearer ')) {
          set.status = 401;
          return { error: 'Unauthorized' };
        }

        const token = authHeader.slice(7).trim();
        if (!token) {
          set.status = 401;
          return { error: 'Unauthorized' };
        }

        const result = await logoutUser(token);
        return result;
      } catch (error: any) {
        set.status = 401;
        return { error: 'Unauthorized' };
      }
    }
  );
