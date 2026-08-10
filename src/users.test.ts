import { describe, it, expect } from 'bun:test';
import { usersRoute } from './routes/users-route';
import { Elysia } from 'elysia';

describe('Users Route Validation', () => {
  const app = new Elysia().use(usersRoute);

  it('should reject registration with invalid email format', async () => {
    const res = await app.handle(
      new Request('http://localhost/api/users', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: 'Test User',
          email: 'invalid-email',
          password: 'password123',
        }),
      })
    );
    expect(res.status).toBe(422);
  });

  it('should reject registration with short password', async () => {
    const res = await app.handle(
      new Request('http://localhost/api/users', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: 'Test User',
          email: 'test@example.com',
          password: '123',
        }),
      })
    );
    expect(res.status).toBe(422);
  });

  it('should reject login with invalid email format', async () => {
    const res = await app.handle(
      new Request('http://localhost/api/users/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: 'not-an-email',
          password: 'password123',
        }),
      })
    );
    expect(res.status).toBe(422);
  });
});
