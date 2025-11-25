
import { pgTable, integer, text } from 'drizzle-orm/pg-core';

export const cadTable = pgTable("cadastro",{
    id: integer().primaryKey().generatedAlwaysAsIdentity(),
    email: text().notNull(),
    senha: text().notNull(),
});

export type Cad = typeof cadTable.$inferSelect
export type NewCad = typeof cadTable.$inferInsert