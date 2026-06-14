import { eq } from "drizzle-orm";
import { drizzle } from "drizzle-orm/mysql2";
import { InsertUser, users } from "../drizzle/schema";
import { ENV } from './_core/env';
import {
  products,
  cartItems,
  orders,
  orderItems,
  contactMessages,
} from '../drizzle/schema';

let _db: ReturnType<typeof drizzle> | null = null;

// Lazily create the drizzle instance so local tooling can run without a DB.
export async function getDb() {
  if (!_db && process.env.DATABASE_URL) {
    try {
      _db = drizzle(process.env.DATABASE_URL);
    } catch (error) {
      console.warn("[Database] Failed to connect:", error);
      _db = null;
    }
  }
  return _db;
}

export async function upsertUser(user: InsertUser): Promise<void> {
  if (!user.openId) {
    throw new Error("User openId is required for upsert");
  }

  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot upsert user: database not available");
    return;
  }

  try {
    const values: InsertUser = {
      openId: user.openId,
    };
    const updateSet: Record<string, unknown> = {};

    const textFields = ["name", "email", "loginMethod"] as const;
    type TextField = (typeof textFields)[number];

    const assignNullable = (field: TextField) => {
      const value = user[field];
      if (value === undefined) return;
      const normalized = value ?? null;
      values[field] = normalized;
      updateSet[field] = normalized;
    };

    textFields.forEach(assignNullable);

    if (user.lastSignedIn !== undefined) {
      values.lastSignedIn = user.lastSignedIn;
      updateSet.lastSignedIn = user.lastSignedIn;
    }
    if (user.role !== undefined) {
      values.role = user.role;
      updateSet.role = user.role;
    } else if (user.openId === ENV.ownerOpenId) {
      values.role = 'admin';
      updateSet.role = 'admin';
    }

    if (!values.lastSignedIn) {
      values.lastSignedIn = new Date();
    }

    if (Object.keys(updateSet).length === 0) {
      updateSet.lastSignedIn = new Date();
    }

    await db.insert(users).values(values).onDuplicateKeyUpdate({
      set: updateSet,
    });
  } catch (error) {
    console.error("[Database] Failed to upsert user:", error);
    throw error;
  }
}

export async function getUserByOpenId(openId: string) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get user: database not available");
    return undefined;
  }

  const result = await db.select().from(users).where(eq(users.openId, openId)).limit(1);

  return result.length > 0 ? result[0] : undefined;
}

// Product queries
export async function getProducts(category?: string) {
  const db = await getDb();
  if (!db) return [];

  if (category) {
    return await db
      .select()
      .from(products)
      .where(eq(products.category, category as any));
  }
  return await db.select().from(products);
}

export async function getProductById(id: number) {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db.select().from(products).where(eq(products.id, id)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

export async function getFeaturedProducts(limit: number = 6) {
  const db = await getDb();
  if (!db) return [];
  return await db
    .select()
    .from(products)
    .where(eq(products.featured, 1))
    .limit(limit);
}

// Cart queries
export async function getCartItems(userId: number) {
  const db = await getDb();
  if (!db) return [];
  return await db
    .select()
    .from(cartItems)
    .where(eq(cartItems.userId, userId));
}

export async function addToCart(
  userId: number,
  productId: number,
  quantity: number,
  selectedSize: string
) {
  const db = await getDb();
  if (!db) throw new Error('Database not available');

  // Check if item already exists in cart
  const existing = await db
    .select()
    .from(cartItems)
    .where(
      eq(cartItems.userId, userId) &&
      eq(cartItems.productId, productId) &&
      eq(cartItems.selectedSize, selectedSize)
    )
    .limit(1);

  if (existing.length > 0) {
    // Update quantity
    await db
      .update(cartItems)
      .set({ quantity: existing[0].quantity + quantity })
      .where(eq(cartItems.id, existing[0].id));
  } else {
    // Insert new item
    await db.insert(cartItems).values({
      userId,
      productId,
      quantity,
      selectedSize,
    });
  }
}

export async function removeFromCart(cartItemId: number) {
  const db = await getDb();
  if (!db) throw new Error('Database not available');
  await db.delete(cartItems).where(eq(cartItems.id, cartItemId));
}

export async function updateCartItemQuantity(cartItemId: number, quantity: number) {
  const db = await getDb();
  if (!db) throw new Error('Database not available');
  if (quantity <= 0) {
    await removeFromCart(cartItemId);
  } else {
    await db.update(cartItems).set({ quantity }).where(eq(cartItems.id, cartItemId));
  }
}

export async function clearCart(userId: number) {
  const db = await getDb();
  if (!db) throw new Error('Database not available');
  await db.delete(cartItems).where(eq(cartItems.userId, userId));
}

// Order queries
export async function getUserOrders(userId: number) {
  const db = await getDb();
  if (!db) return [];
  return await db.select().from(orders).where(eq(orders.userId, userId));
}

export async function createOrder(
  userId: number,
  totalAmount: number,
  shippingAddress?: string,
  shippingPhone?: string,
  notes?: string
) {
  const db = await getDb();
  if (!db) throw new Error('Database not available');

  const result = await db.insert(orders).values({
    userId,
    totalAmount,
    shippingAddress,
    shippingPhone,
    notes,
  });

  return result;
}

export async function addOrderItem(
  orderId: number,
  productId: number,
  quantity: number,
  selectedSize: string,
  priceAtPurchase: number
) {
  const db = await getDb();
  if (!db) throw new Error('Database not available');
  await db.insert(orderItems).values({
    orderId,
    productId,
    quantity,
    selectedSize,
    priceAtPurchase,
  });
}

// Contact queries
export async function submitContactMessage(
  name: string,
  email: string,
  subject: string,
  message: string,
  phone?: string
) {
  const db = await getDb();
  if (!db) throw new Error('Database not available');
  await db.insert(contactMessages).values({
    name,
    email,
    phone,
    subject,
    message,
  });
}


