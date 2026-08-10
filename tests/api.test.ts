import { describe, it, expect, beforeEach } from 'bun:test';
import { app } from '../src/index';
import { db } from '../src/db';
import { users } from '../src/schema/user';
import { sessions } from '../src/schema/session';

async function cleanup() {
  await db.delete(sessions);
  await db.delete(users);
}

describe('API Integration Tests', () => {
  beforeEach(async () => {
    await cleanup();
  });

  it('GET / should return welcome message', async () => {
    const res = await app.handle(new Request('http://localhost/'));
    expect(res.status).toBe(200);
    const body = await res.json();
    expect(body).toEqual({ message: 'Hello ElysiaJS & Drizzle with MySQL!' });
  });

  it('POST /api/users should register a user successfully', async () => {
    const res = await app.handle(
      new Request('http://localhost/api/users', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: 'John Doe',
          email: 'john@example.com',
          password: 'password123',
        }),
      })
    );
    expect(res.status).toBe(200);
    const body = await res.json();
    expect(body).toEqual({ data: 'OK' });
  });

  it('POST /api/users should fail on duplicate email', async () => {
    // Register first
    await app.handle(
      new Request('http://localhost/api/users', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: 'John Doe',
          email: 'john@example.com',
          password: 'password123',
        }),
      })
    );

    // Register again with same email
    const res = await app.handle(
      new Request('http://localhost/api/users', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: 'Jane Doe',
          email: 'john@example.com',
          password: 'password123',
        }),
      })
    );
    expect(res.status).toBe(400);
    const body = await res.json();
    expect(body.error).toBeDefined();
  });

  it('POST /api/users/login should login successfully and return token', async () => {
    // Register user
    await app.handle(
      new Request('http://localhost/api/users', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: 'John Doe',
          email: 'john@example.com',
          password: 'password123',
        }),
      })
    );

    // Login
    const res = await app.handle(
      new Request('http://localhost/api/users/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: 'john@example.com',
          password: 'password123',
        }),
      })
    );
    expect(res.status).toBe(200);
    const body = await res.json();
    expect(body.data).toBeDefined();
    expect(typeof body.data).toBe('string');
  });

  it('GET /users should return users without password', async () => {
    // Register user
    await app.handle(
      new Request('http://localhost/api/users', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: 'John Doe',
          email: 'john@example.com',
          password: 'password123',
        }),
      })
    );

    const res = await app.handle(new Request('http://localhost/users'));
    expect(res.status).toBe(200);
    const body = await res.json();
    expect(body.success).toBe(true);
    expect(body.data.length).toBe(1);
    expect(body.data[0].password).toBeUndefined();
    expect(body.data[0].email).toBe('john@example.com');
  });

  it('GET /api/users/current should return current user profile with valid token', async () => {
    // Register
    await app.handle(
      new Request('http://localhost/api/users', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: 'John Doe',
          email: 'john@example.com',
          password: 'password123',
        }),
      })
    );

    // Login
    const loginRes = await app.handle(
      new Request('http://localhost/api/users/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: 'john@example.com',
          password: 'password123',
        }),
      })
    );
    const loginBody = await loginRes.json();
    const token = loginBody.data;

    // Get current user
    const res = await app.handle(
      new Request('http://localhost/api/users/current', {
        method: 'GET',
        headers: { Authorization: `Bearer ${token}` },
      })
    );
    expect(res.status).toBe(200);
    const body = await res.json();
    expect(body.data.email).toBe('john@example.com');
    expect(body.data.name).toBe('John Doe');
  });

  it('DELETE /api/users/logout should logout successfully with valid token', async () => {
    // Register
    await app.handle(
      new Request('http://localhost/api/users', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: 'John Doe',
          email: 'john@example.com',
          password: 'password123',
        }),
      })
    );

    // Login
    const loginRes = await app.handle(
      new Request('http://localhost/api/users/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: 'john@example.com',
          password: 'password123',
        }),
      })
    );
    const loginBody = await loginRes.json();
    const token = loginBody.data;

    // Logout
    const res = await app.handle(
      new Request('http://localhost/api/users/logout', {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      })
    );
    expect(res.status).toBe(200);
    const body = await res.json();
    expect(body.data).toBe('OK');

    // Trying to use token again should fail
    const currentRes = await app.handle(
      new Request('http://localhost/api/users/current', {
        method: 'GET',
        headers: { Authorization: `Bearer ${token}` },
      })
    );
    expect(currentRes.status).toBe(401);
  });
});
