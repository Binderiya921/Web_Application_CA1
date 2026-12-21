import { pgTable, text, integer, doublePrecision } from "drizzle-orm/pg-core";

// IDs keep the original MongoDB ObjectId strings so existing links keep working.
export const categories = pgTable("categories", {
  id: text().primaryKey(),
  name: text().notNull().unique(),
  description: text(),
});

export const yarns = pgTable("yarns", {
  id: text().primaryKey(),
  name: text().notNull().unique(),
  material: text(),
  description: text(),
  pricePer50g: doublePrecision("price_per_50g").notNull(),
});

export const patterns = pgTable("patterns", {
  id: text().primaryKey(),
  name: text().notNull(),
  craftType: text("craft_type").notNull(),
  category: text().notNull(),
  difficulty: text().notNull(),
  yarnType: text("yarn_type").notNull(),
  tools: text().array().notNull().default([]),
  estimatedHours: doublePrecision("estimated_hours").notNull(),
  description: text(),
  image: text(),
  toolSize: doublePrecision("tool_size"),
  yarnQuantity: doublePrecision("yarn_quantity").notNull(),
});
