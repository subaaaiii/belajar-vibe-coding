import { Elysia } from 'elysia';
import { db } from './db';
import { users } from './schema/user';
import { usersRoute } from './routes/users-route';

const app = new Elysia()
  .use(usersRoute)
  .get('/', () => ({ message: 'Hello ElysiaJS & Drizzle with MySQL!' }))
  .get('/users', async () => {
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
  });

const port = process.env.PORT || 3000;

if (import.meta.main) {
  app.listen(port);
  console.log(`🦊 Elysia is running at http://${app.server?.hostname}:${app.server?.port}`);
}

export { app };
