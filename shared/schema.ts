import { pgTable, text, serial, integer, boolean } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const products = pgTable("products", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  description: text("description").notNull(),
  price: integer("price").notNull(),
  imageUrl: text("image_url").notNull(),
  category: text("category").notNull(),
  isNew: boolean("is_new").default(false),
});

export const insertProductSchema = createInsertSchema(products).omit({ id: true });

export type Product = typeof products.$inferSelect;
export type InsertProduct = z.infer<typeof insertProductSchema>;

// Shared contact info
export const CONTACT_INFO = {
  phone1: "90920 60002",
  phone2: "98428 50993",
  brandName: "D.MADHESWARAN TEX",
  tagline: "Premium Quality Check Lungie Manufacturers",
  address: "55. RAMASAMY LANE, near Punjab National Bank, Erode Fort, Erode, Tamil Nadu 638001",
  address2: "52/74, RAMASAMY LANE",
  gstin: "33BRVPM9896F1ZT",
};
