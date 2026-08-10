import { mysqlTable, serial, int, varchar, timestamp } from 'drizzle-orm/mysql-core';
import { users } from './user';

export const sessions = mysqlTable('sessions', {
  id: serial('id').primaryKey(),
  userId: int('user_id').notNull().references(() => users.id, { onDelete: 'cascade' }),
  token: varchar('token', { length: 255 }).notNull().unique(),
  expiresAt: timestamp('expires_at').notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export type Session = typeof sessions.$inferSelect;
export type NewSession = typeof sessions.$inferInsert;
