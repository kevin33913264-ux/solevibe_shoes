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

// Product categories
export const productCategories = [
  'casual',
  'formal',
  'accessories',
  'essentials',
  'others',
] as const;

export type ProductCategory = (typeof productCategories)[number];

// Products table
export const products = mysqlTable('products', {
  id: int('id').autoincrement().primaryKey(),
  name: varchar('name', { length: 255 }).notNull(),
  description: text('description'),
  category: mysqlEnum('category', productCategories).notNull(),
  price: int('price').notNull(), // Store in cents to avoid floating point issues
  imageUrl: varchar('imageUrl', { length: 512 }).notNull(),
  sizes: varchar('sizes', { length: 255 }).notNull(), // JSON string of available sizes
  stock: int('stock').notNull().default(0),
  featured: int('featured').default(0), // 1 for featured, 0 for not
  createdAt: timestamp('createdAt').defaultNow().notNull(),
  updatedAt: timestamp('updatedAt').defaultNow().onUpdateNow().notNull(),
});

export type Product = typeof products.$inferSelect;
export type InsertProduct = typeof products.$inferInsert;

// Cart items table
export const cartItems = mysqlTable('cartItems', {
  id: int('id').autoincrement().primaryKey(),
  userId: int('userId').notNull().references(() => users.id, { onDelete: 'cascade' }),
  productId: int('productId').notNull().references(() => products.id, { onDelete: 'cascade' }),
  quantity: int('quantity').notNull().default(1),
  selectedSize: varchar('selectedSize', { length: 50 }).notNull(),
  createdAt: timestamp('createdAt').defaultNow().notNull(),
  updatedAt: timestamp('updatedAt').defaultNow().onUpdateNow().notNull(),
});

export type CartItem = typeof cartItems.$inferSelect;
export type InsertCartItem = typeof cartItems.$inferInsert;

// Orders table
export const orders = mysqlTable('orders', {
  id: int('id').autoincrement().primaryKey(),
  userId: int('userId').notNull().references(() => users.id, { onDelete: 'cascade' }),
  totalAmount: int('totalAmount').notNull(), // In cents
  status: mysqlEnum('status', ['pending', 'completed', 'cancelled']).default('pending').notNull(),
  shippingAddress: text('shippingAddress'),
  shippingPhone: varchar('shippingPhone', { length: 20 }),
  notes: text('notes'),
  createdAt: timestamp('createdAt').defaultNow().notNull(),
  updatedAt: timestamp('updatedAt').defaultNow().onUpdateNow().notNull(),
});

export type Order = typeof orders.$inferSelect;
export type InsertOrder = typeof orders.$inferInsert;

// Order items table (items within an order)
export const orderItems = mysqlTable('orderItems', {
  id: int('id').autoincrement().primaryKey(),
  orderId: int('orderId').notNull().references(() => orders.id, { onDelete: 'cascade' }),
  productId: int('productId').notNull().references(() => products.id),
  quantity: int('quantity').notNull(),
  selectedSize: varchar('selectedSize', { length: 50 }).notNull(),
  priceAtPurchase: int('priceAtPurchase').notNull(), // In cents
  createdAt: timestamp('createdAt').defaultNow().notNull(),
});

export type OrderItem = typeof orderItems.$inferSelect;
export type InsertOrderItem = typeof orderItems.$inferInsert;

// Contact messages table
export const contactMessages = mysqlTable('contactMessages', {
  id: int('id').autoincrement().primaryKey(),
  name: varchar('name', { length: 255 }).notNull(),
  email: varchar('email', { length: 320 }).notNull(),
  phone: varchar('phone', { length: 20 }),
  subject: varchar('subject', { length: 255 }).notNull(),
  message: text('message').notNull(),
  status: mysqlEnum('status', ['new', 'read', 'replied']).default('new').notNull(),
  createdAt: timestamp('createdAt').defaultNow().notNull(),
  updatedAt: timestamp('updatedAt').defaultNow().onUpdateNow().notNull(),
});

export type ContactMessage = typeof contactMessages.$inferSelect;
export type InsertContactMessage = typeof contactMessages.$inferInsert;