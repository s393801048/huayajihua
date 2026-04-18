import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router, protectedProcedure } from "./_core/trpc";
import { z } from "zod";
import * as db from "./db";
import { storagePut } from "./storage";
import { notifyOwner } from "./_core/notification";
import { COOKIE_NAME } from "@shared/const";
import { desc, eq } from "drizzle-orm";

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
    getFutureEventPreviews: publicProcedure
      .input(z.object({ limit: z.number().default(5) }))
      .query(({ input }) =>
        db.getFutureEventPreviews(input.limit)
      ),
    getPastEventReplays: publicProcedure
      .input(z.object({ limit: z.number().default(10) }))
      .query(({ input }) =>
        db.getPastEventReplays(input.limit)
      ),
    getActivityBySlug: publicProcedure
      .input(z.object({ slug: z.string() }))
      .query(({ input }) =>
        db.getActivityBySlug(input.slug)
      ),
  }),

  // Activities Registration
  activityRegistrations: router({
    register: protectedProcedure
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
    submitApplication: protectedProcedure
      .input(z.object({
        name: z.string(),
        industry: z.enum(["农场", "民宿", "营地", "村咖", "非遗手作", "策划运营", "技术AI"]),
        title: z.string(),
        tagline: z.string().optional(),
        story: z.string(),
        proofImageBase64: z.string(),
        proofType: z.enum(["xiaohongshu", "douyin", "meituan", "license"]).default("license"),
      }))
      .mutation(async ({ input, ctx }) => {
        const user = await db.getUserByOpenId(ctx.user.openId);
        if (!user) throw new Error("User not found");
        
        // Upload proof image to S3
        let proofImageUrl = '';
        try {
          const base64Data = input.proofImageBase64.includes(',') 
            ? input.proofImageBase64.split(',')[1] 
            : input.proofImageBase64;
          const buffer = Buffer.from(base64Data, 'base64');
          const { url } = await storagePut(
            `co-creator-applications/${ctx.user.id}-${Date.now()}.png`,
            buffer,
            'image/png'
          );
          proofImageUrl = url;
        } catch (error) {
          console.error('Failed to upload proof image:', error);
          throw new Error('Failed to upload proof image');
        }
        
        // Submit application
        await db.submitCoCreatorApplication({
          userId: ctx.user.id,
          name: input.name,
          email: user.email || '',
          industry: input.industry,
          title: input.title,
          tagline: input.tagline || '',
          story: input.story,
          proofImageUrl,
          proofType: input.proofType,
          status: 'pending',
          createdAt: new Date(),
          updatedAt: new Date(),
        });
        
        // Notify owner
        await notifyOwner({
          title: '新的共创者申请',
          content: `${input.name}（${input.industry}）申请成为共创者，职位：${input.title}。请前往后台审核。`,
        });
        
        return { success: true };
      }),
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
  // Admin Management
  admin: router({
    getAllArticles: protectedProcedure
      .input(z.object({
        limit: z.number().default(100),
        offset: z.number().default(0),
      }))
      .query(async ({ input, ctx }) => {
        if (ctx.user?.role !== 'admin') throw new Error('Unauthorized');
        return db.getAllArticles(input.limit, input.offset);
      }),
    getAllActivities: protectedProcedure
      .input(z.object({
        limit: z.number().default(100),
        offset: z.number().default(0),
      }))
      .query(async ({ input, ctx }) => {
        if (ctx.user?.role !== 'admin') throw new Error('Unauthorized');
        return db.getAllActivities(input.limit, input.offset);
      }),
    getAllCoCreators: protectedProcedure
      .query(async ({ ctx }) => {
        if (ctx.user?.role !== 'admin') throw new Error('Unauthorized');
        return db.getAllCoCreators();
      }),
    deleteArticle: protectedProcedure
      .input(z.object({ id: z.number() }))
      .mutation(async ({ input, ctx }) => {
        if (ctx.user?.role !== 'admin') throw new Error('Unauthorized');
        const success = await db.deleteArticle(input.id);
        return { success };
      }),
    deleteActivity: protectedProcedure
      .input(z.object({ id: z.number() }))
      .mutation(async ({ input, ctx }) => {
        if (ctx.user?.role !== 'admin') throw new Error('Unauthorized');
        const success = await db.deleteActivity(input.id);
        return { success };
      }),
    deleteCoCreator: protectedProcedure
      .input(z.object({ id: z.number() }))
      .mutation(async ({ input, ctx }) => {
        if (ctx.user?.role !== 'admin') throw new Error('Unauthorized');
        const success = await db.deleteCoCreator(input.id);
        return { success };
      }),
  }),
});

export type AppRouter = typeof appRouter;
