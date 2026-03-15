import { sqliteTable, text, integer } from 'drizzle-orm/sqlite-core';
import { sql } from 'drizzle-orm';

export const visitors = sqliteTable('visitors', {
  id: text('id').primaryKey().$defaultFn(() => crypto.randomUUID()),
  name: text('name').notNull(),
  cpf: text('cpf').notNull().unique(),
  photo: text('photo').notNull(),
  createdAt: integer('created_at', { mode: 'timestamp' }).notNull().default(sql`CURRENT_TIMESTAMP`),
});

export const accessLogs = sqliteTable('access_logs', {
  id: text('id').primaryKey().$defaultFn(() => crypto.randomUUID()),
  visitorId: text('visitor_id').notNull().references(() => visitors.id),
  timestamp: integer('timestamp', { mode: 'timestamp' }).notNull().default(sql`CURRENT_TIMESTAMP`),
});
