import { sql } from "drizzle-orm";
import { pgTable, text, varchar, timestamp, real, boolean, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const contacts = pgTable("contacts", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  email: text("email").notNull(),
  message: text("message").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const arProducts = pgTable("ar_products", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  description: text("description"),
  modelUrl: text("model_url").notNull(), // 3D model file URL
  thumbnailUrl: text("thumbnail_url"), // Product thumbnail image
  scale: real("scale").default(1.0), // Default scale for AR placement
  category: text("category"),
  isActive: boolean("is_active").default(true),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const labelScans = pgTable("label_scans", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  qrCode: text("qr_code").notNull(), // QR/Barcode content
  productId: varchar("product_id").references(() => arProducts.id),
  productName: text("product_name").notNull(), // At least productName is required
  description: text("description"),
  additionalInfo: jsonb("additional_info"), // Structured metadata for extra product data
  imageUrl: text("image_url"),
  isActive: boolean("is_active").default(true),
  scannedAt: timestamp("scanned_at").defaultNow().notNull(),
});

export const arFilters = pgTable("ar_filters", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(), // Filter display name
  description: text("description"),
  effectType: text("effect_type").notNull(), // "face", "world", "brand", etc.
  assetUrl: text("asset_url").notNull(), // Filter asset/shader URL
  thumbnailUrl: text("thumbnail_url"), // Preview image
  platform: text("platform").array().notNull(), // ["instagram", "tiktok", "web"] compatibility
  brandName: text("brand_name"), // Associated brand
  isActive: boolean("is_active").default(true),
  usageCount: real("usage_count").default(0), // Track popularity
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export const insertContactSchema = createInsertSchema(contacts).pick({
  name: true,
  email: true,
  message: true,
}).extend({
  email: z.string().email("Email inválido"),
  name: z.string().min(2, "Nome deve ter pelo menos 2 caracteres"),
  message: z.string().min(10, "Mensagem deve ter pelo menos 10 caracteres"),
});

export const insertArProductSchema = createInsertSchema(arProducts).pick({
  name: true,
  description: true,
  modelUrl: true,
  thumbnailUrl: true,
  scale: true,
  category: true,
  isActive: true,
}).extend({
  name: z.string().min(2, "Nome do produto deve ter pelo menos 2 caracteres"),
  modelUrl: z.string().url("URL do modelo 3D inválida"),
  scale: z.number().min(0.1).max(10).optional(),
});

export const insertLabelScanSchema = createInsertSchema(labelScans).pick({
  qrCode: true,
  productId: true,
  productName: true,
  description: true,
  additionalInfo: true,
  imageUrl: true,
  isActive: true,
}).extend({
  qrCode: z.string().min(1, "Código QR/Barcode é obrigatório"),
  productName: z.string().min(2, "Nome do produto deve ter pelo menos 2 caracteres"),
  additionalInfo: z.record(z.any()).optional(), // Structured metadata validation
});

export const insertArFilterSchema = createInsertSchema(arFilters).pick({
  name: true,
  description: true,
  effectType: true,
  assetUrl: true,
  thumbnailUrl: true,
  platform: true,
  brandName: true,
  isActive: true,
  usageCount: true,
}).extend({
  name: z.string().min(2, "Nome do filtro deve ter pelo menos 2 caracteres"),
  effectType: z.enum(["face", "world", "brand", "logo"], { message: "Tipo de efeito inválido" }),
  assetUrl: z.string().url("URL do asset do filtro inválida"),
  platform: z.array(z.enum(["instagram", "tiktok", "web", "snapchat"])).min(1, "Pelo menos uma plataforma deve ser selecionada"),
  usageCount: z.number().min(0).optional(),
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;
export type InsertContact = z.infer<typeof insertContactSchema>;
export type Contact = typeof contacts.$inferSelect;
export type InsertArProduct = z.infer<typeof insertArProductSchema>;
export type ArProduct = typeof arProducts.$inferSelect;
export type InsertLabelScan = z.infer<typeof insertLabelScanSchema>;
export type LabelScan = typeof labelScans.$inferSelect;
export type InsertArFilter = z.infer<typeof insertArFilterSchema>;
export type ArFilter = typeof arFilters.$inferSelect;