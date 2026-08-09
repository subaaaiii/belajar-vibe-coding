import { drizzle } from 'drizzle-orm/mysql2';
import mysql from 'mysql2/promise';
import * as dotenv from 'dotenv';
import * as schema from '../schema/user';

dotenv.config();

const connection = await mysql.createConnection({
  uri: process.env.DATABASE_URL || 'mysql://root:@localhost:3306/belajar_vibe_db',
});

export const db = drizzle(connection, { schema, mode: 'default' });
