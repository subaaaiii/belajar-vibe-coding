import { Elysia, t } from 'elysia';
import { swagger } from '@elysiajs/swagger';
import { db } from './db';
import { users } from './schema/user';
import { usersRoute } from './routes/users-route';

const app = new Elysia()
  .use(
    swagger({
      documentation: {
        info: {
          title: 'Belajar Vibe Coding API Documentation',
          version: '1.0.0',
          description: 'Dokumentasi API lengkap untuk autentikasi user, manajemen sesi, dan operasi backend dengan ElysiaJS dan Drizzle ORM.',
        },
        tags: [
          { name: 'Users', description: 'Endpoint manajemen dan autentikasi pengguna' },
        ],
      },
    })
  )
  .use(usersRoute)
  .get('/', () => ({ message: 'Hello ElysiaJS & Drizzle with MySQL!' }), {
    detail: {
      summary: 'Health Check',
      description: 'Endpoint utama untuk memeriksa apakah API berjalan.',
    },
    response: {
      200: t.Object({
        message: t.String(),
      }),
    },
  })
  .get(
    '/users',
    async () => {
      try {
        const allUsers = await db.select({
          id: users.id,
          name: users.name,
          email: users.email,
          createdAt: users.createdAt,
        }).from(users);
        return { success: true, data: allUsers };
      } catch (error: any) {
        return { success: false, error: error.message };
      }
    },
    {
      detail: {
        summary: 'Get All Users',
        description: 'Mengambil daftar seluruh user terdaftar (tanpa mengekspos password).',
      },
      response: {
        200: t.Object({
          success: t.Boolean(),
          data: t.Array(
            t.Object({
              id: t.Number(),
              name: t.String(),
              email: t.String(),
              createdAt: t.Any(),
            })
          ),
        }),
      },
    }
  );

const port = process.env.PORT || 3000;

if (import.meta.main) {
  app.listen(port);
  console.log(`🦊 Elysia is running at http://${app.server?.hostname}:${app.server?.port}`);
}

export { app };
