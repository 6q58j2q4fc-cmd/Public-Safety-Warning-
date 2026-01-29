import { int, mysqlEnum, mysqlTable, text, timestamp, varchar } from "drizzle-orm/mysql-core";

/**
 * Core user table backing auth flow.
 * Extend this file with additional tables as your product grows.
 * Columns use camelCase to match both database fields and generated types.
 */
export const users = mysqlTable("users", {
  /**
   * Surrogate primary key. Auto-incremented numeric value managed by the database.
   * Use this for relations between tables.
   */
  id: int("id").autoincrement().primaryKey(),
  /** Manus OAuth identifier (openId) returned from the OAuth callback. Unique per user. */
  openId: varchar("openId", { length: 64 }).notNull().unique(),
  name: text("name"),
  email: varchar("email", { length: 320 }),
  loginMethod: varchar("loginMethod", { length: 64 }),
  role: mysqlEnum("role", ["user", "admin"]).default("user").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  lastSignedIn: timestamp("lastSignedIn").defaultNow().notNull(),
});

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;

/**
 * Sighting reports table - stores anonymous reports from the public
 */
export const sightingReports = mysqlTable("sightingReports", {
  id: int("id").autoincrement().primaryKey(),
  location: text("location").notNull(),
  dateTime: timestamp("dateTime").notNull(),
  details: text("details").notNull(),
  contactInfo: text("contactInfo"), // Optional contact info
  verified: mysqlEnum("verified", ["pending", "verified", "rejected"]).default("pending").notNull(),
  latitude: text("latitude"), // For map display
  longitude: text("longitude"), // For map display
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type SightingReport = typeof sightingReports.$inferSelect;
export type InsertSightingReport = typeof sightingReports.$inferInsert;