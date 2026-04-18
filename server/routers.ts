import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router, protectedProcedure } from "./_core/trpc";
import { z } from "zod";
import * as db from "./db";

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

  // Learning Tab
  learning: router({
    getFeaturedArticles: publicProcedure.query(() =>
      db.getFeaturedArticles(5)
    ),
    getArticlesByCategory: publicProcedure
      .input(z.object({
        category: z.string(),
        limit: z.number().default(10),
        offset: z.number().default(0),
      }))
      .query(({ input }) =>
        db.getArticlesByCategory(input.category, input.limit, input.offset)
      ),
    getSerializedChapters: publicProcedure
      .input(z.object({ bookTitle: z.string() }))
      .query(({ input }) =>
        db.getSerializedChapters(input.bookTitle)
      ),
    getArticleBySlug: publicProcedure
      .input(z.object({ slug: z.string() }))
      .query(({ input }) =>
        db.getArticleBySlug(input.slug)
      ),
    getLatestContent: publicProcedure
      .input(z.object({ limit: z.number().default(10) }))
      .query(({ input }) =>
        db.getLatestContent(input.limit)
      ),
  }),

  // Activities Tab
  activities: router({
    getUpcomingActivity: publicProcedure.query(() =>
      db.getUpcomingActivity()
    ),
    getPastEventReplays: publicProcedure
      .input(z.object({ limit: z.number().default(10) }))
      .query(({ input }) =>
        db.getPastEventReplays(input.limit)
      ),
    getFutureEventPreviews: publicProcedure
      .input(z.object({ limit: z.number().default(5) }))
      .query(({ input }) =>
        db.getFutureEventPreviews(input.limit)
      ),
    getActivityBySlug: publicProcedure
      .input(z.object({ slug: z.string() }))
      .query(({ input }) =>
        db.getActivityBySlug(input.slug)
      ),
    registerForActivity: protectedProcedure
      .input(z.object({ activityId: z.number() }))
      .mutation(async ({ input, ctx }) => {
        await db.registerForActivity(ctx.user.id, input.activityId);
        return { success: true };
      }),
    getUserRegistrations: protectedProcedure.query(({ ctx }) =>
      db.getUserRegistrations(ctx.user.id)
    ),
  }),

  // Co-creators Tab
  coCreators: router({
    getAll: publicProcedure.query(() =>
      db.getAllCoCreators()
    ),
    getByIndustry: publicProcedure
      .input(z.object({ industry: z.string() }))
      .query(({ input }) =>
        db.getCoCreatorsByIndustry(input.industry)
      ),
    getBySlug: publicProcedure
      .input(z.object({ slug: z.string() }))
      .query(({ input }) =>
        db.getCoCreatorBySlug(input.slug)
      ),
  }),

  // Bookmarks
  bookmarks: router({
    getBookmarks: protectedProcedure
      .input(z.object({ contentType: z.string() }))
      .query(({ input, ctx }) =>
        db.getUserBookmarks(ctx.user.id, input.contentType)
      ),
    addBookmark: protectedProcedure
      .input(z.object({
        contentType: z.string(),
        contentId: z.number(),
      }))
      .mutation(async ({ input, ctx }) => {
        await db.addBookmark(ctx.user.id, input.contentType, input.contentId);
        return { success: true };
      }),
    removeBookmark: protectedProcedure
      .input(z.object({
        contentType: z.string(),
        contentId: z.number(),
      }))
      .mutation(async ({ input, ctx }) => {
        await db.removeBookmark(ctx.user.id, input.contentType, input.contentId);
        return { success: true };
      }),
    isBookmarked: protectedProcedure
      .input(z.object({
        contentType: z.string(),
        contentId: z.number(),
      }))
      .query(async ({ input, ctx }) =>
        db.isBookmarked(ctx.user.id, input.contentType, input.contentId)
      ),
  }),

  // Browsing History
  history: router({
    addToHistory: protectedProcedure
      .input(z.object({
        contentType: z.string(),
        contentId: z.number(),
      }))
      .mutation(async ({ input, ctx }) => {
        await db.addToHistory(ctx.user.id, input.contentType, input.contentId);
        return { success: true };
      }),
    getHistory: protectedProcedure
      .input(z.object({ limit: z.number().default(20) }))
      .query(({ input, ctx }) =>
        db.getUserHistory(ctx.user.id, input.limit)
      ),
  }),

  // Community Stats
  community: router({
    getStats: publicProcedure.query(() =>
      db.getCommunityStats()
    ),
  }),
});

export type AppRouter = typeof appRouter;
