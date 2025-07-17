import { relations, sql } from "drizzle-orm";
import {
  pgTable,
  integer,
  text,
  jsonb,
  serial,
  timestamp,
  bigint,
} from "drizzle-orm/pg-core";

const advocates = pgTable("advocates", {
  id: serial("id").primaryKey(),
  firstName: text("first_name").notNull(),
  lastName: text("last_name").notNull(),
  city: text("city").notNull(),
  degree: text("degree").notNull(),
  specialties: jsonb("payload").$type<string[]>().default([]).notNull(), // Note: I would have a separate table of specialties with a relation to this table
  yearsOfExperience: integer("years_of_experience").notNull(),
  phoneNumber: text("phone_number").notNull(),
  createdAt: timestamp("created_at").default(sql`CURRENT_TIMESTAMP`),
});

const advocatesRelations = relations(advocates, ({ many }) => ({
	specialties_list: many(specialties),
}));

const specialties = pgTable("specialties", {
  id: serial("id").primaryKey(),
  advocateId: serial("advocate_id"),
  name: text("name").notNull()
})

const specialtiesRelations = relations(specialties, ({ one }) => ({
	advocate: one(advocates, {
		fields: [specialties.advocateId],
		references: [advocates.id],
	}),
}));

export { advocates, specialties, advocatesRelations, specialtiesRelations };

export type Advocate = typeof advocates.$inferSelect;
