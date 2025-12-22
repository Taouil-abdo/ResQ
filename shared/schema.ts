import { z } from "zod";
import { sql } from 'drizzle-orm';
import { createInsertSchema } from "drizzle-zod";
import {
  index,
  jsonb,
  pgTable,
  timestamp,
  varchar,
  real,
  text,
  serial,
} from "drizzle-orm/pg-core";

// Session storage table for Replit Auth
export const sessions = pgTable(
  "sessions",
  {
    sid: varchar("sid").primaryKey(),
    sess: jsonb("sess").notNull(),
    expire: timestamp("expire").notNull(),
  },
  (table) => [index("IDX_session_expire").on(table.expire)],
);

// User storage table for Replit Auth
export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  email: varchar("email").unique(),
  firstName: varchar("first_name"),
  lastName: varchar("last_name"),
  profileImageUrl: varchar("profile_image_url"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export type UpsertUser = typeof users.$inferInsert;
export type User = typeof users.$inferSelect;

// Ambulances table
export const ambulances = pgTable("ambulances", {
  id: serial("id").primaryKey(),
  callSign: varchar("call_sign", { length: 50 }).notNull().unique(),
  status: varchar("status", { length: 20 }).notNull().default("available"),
  latitude: real("latitude").notNull(),
  longitude: real("longitude").notNull(),
  equipment: text("equipment").array().notNull().default(sql`'{}'::text[]`),
  crew: varchar("crew", { length: 100 }).notNull(),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const insertAmbulanceSchema = createInsertSchema(ambulances).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export type InsertAmbulance = z.infer<typeof insertAmbulanceSchema>;
export type Ambulance = typeof ambulances.$inferSelect;

// Incidents table
export const incidents = pgTable("incidents", {
  id: serial("id").primaryKey(),
  address: varchar("address", { length: 255 }).notNull(),
  patientName: varchar("patient_name", { length: 100 }).notNull(),
  severity: varchar("severity", { length: 20 }).notNull(),
  status: varchar("status", { length: 20 }).notNull().default("waiting"),
  latitude: real("latitude").notNull(),
  longitude: real("longitude").notNull(),
  assignedAmbulanceId: serial("assigned_ambulance_id").references(() => ambulances.id),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
  completedAt: timestamp("completed_at"),
});

export const insertIncidentSchema = createInsertSchema(incidents).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
  completedAt: true,
});

export type InsertIncident = z.infer<typeof insertIncidentSchema>;
export type Incident = typeof incidents.$inferSelect;
