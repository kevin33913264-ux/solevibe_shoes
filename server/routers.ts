import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router } from "./_core/trpc";
import { z } from "zod";

export const appRouter = router({
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  products: router({
    getAll: publicProcedure.query(async () => {
      const { getProducts } = await import('./db');
      return await getProducts();
    }),
    getByCategory: publicProcedure
      .input(z.object({ category: z.string() }))
      .query(async (opts) => {
        const { getProducts } = await import('./db');
        return await getProducts(opts.input.category);
      }),
    getById: publicProcedure
      .input(z.object({ id: z.number() }))
      .query(async (opts) => {
        const { getProductById } = await import('./db');
        return await getProductById(opts.input.id);
      }),
    getFeatured: publicProcedure.query(async () => {
      const { getFeaturedProducts } = await import('./db');
      return await getFeaturedProducts(6);
    }),
  }),

  cart: router({
    getItems: publicProcedure.query(async (opts) => {
      if (!opts.ctx.user) throw new Error('Not authenticated');
      const { getCartItems } = await import('./db');
      return await getCartItems(opts.ctx.user.id);
    }),
    addItem: publicProcedure
      .input(z.object({
        productId: z.number(),
        quantity: z.number().min(1),
        selectedSize: z.string(),
      }))
      .mutation(async (opts) => {
        if (!opts.ctx.user) throw new Error('Not authenticated');
        const { addToCart } = await import('./db');
        await addToCart(
          opts.ctx.user.id,
          opts.input.productId,
          opts.input.quantity,
          opts.input.selectedSize
        );
        return { success: true };
      }),
    removeItem: publicProcedure
      .input(z.object({ cartItemId: z.number() }))
      .mutation(async (opts) => {
        if (!opts.ctx.user) throw new Error('Not authenticated');
        const { removeFromCart } = await import('./db');
        await removeFromCart(opts.input.cartItemId);
        return { success: true };
      }),
    updateQuantity: publicProcedure
      .input(z.object({
        cartItemId: z.number(),
        quantity: z.number().min(1),
      }))
      .mutation(async (opts) => {
        if (!opts.ctx.user) throw new Error('Not authenticated');
        const { updateCartItemQuantity } = await import('./db');
        await updateCartItemQuantity(opts.input.cartItemId, opts.input.quantity);
        return { success: true };
      }),
    clear: publicProcedure.mutation(async (opts) => {
      if (!opts.ctx.user) throw new Error('Not authenticated');
      const { clearCart } = await import('./db');
      await clearCart(opts.ctx.user.id);
      return { success: true };
    }),
  }),

  contact: router({
    submit: publicProcedure
      .input(z.object({
        name: z.string().min(1),
        email: z.string().email(),
        phone: z.string().optional(),
        subject: z.string().min(1),
        message: z.string().min(1),
      }))
      .mutation(async (opts) => {
        const { submitContactMessage } = await import('./db');
        await submitContactMessage(
          opts.input.name,
          opts.input.email,
          opts.input.subject,
          opts.input.message,
          opts.input.phone
        );
        return { success: true };
      }),
  }),
});

export type AppRouter = typeof appRouter;
