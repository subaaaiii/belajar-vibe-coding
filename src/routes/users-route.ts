import { Elysia, t } from 'elysia';
import { registerUser } from '../services/users-service';

export const usersRoute = new Elysia().post(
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
);
