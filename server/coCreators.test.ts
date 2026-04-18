import { describe, expect, it } from "vitest";
import { appRouter } from "./routers";
import type { TrpcContext } from "./_core/context";

type AuthenticatedUser = NonNullable<TrpcContext["user"]>;

function createAuthContext(userId: number = 1): { ctx: TrpcContext; notifyOwnerCalls: any[] } {
  const notifyOwnerCalls: any[] = [];

  const user: AuthenticatedUser = {
    id: userId,
    openId: `test-user-${userId}`,
    email: `test${userId}@example.com`,
    name: `Test User ${userId}`,
    loginMethod: "manus",
    role: "user",
    createdAt: new Date(),
    updatedAt: new Date(),
    lastSignedIn: new Date(),
  };

  const ctx: TrpcContext = {
    user,
    req: {
      protocol: "https",
      headers: {},
    } as TrpcContext["req"],
    res: {
      clearCookie: () => {},
    } as TrpcContext["res"],
  };

  return { ctx, notifyOwnerCalls };
}

describe("co-creators", () => {
  it("getAll returns co-creators list", async () => {
    const caller = appRouter.createCaller({} as TrpcContext);
    const result = await caller.coCreators.getAll();
    
    expect(Array.isArray(result)).toBe(true);
    expect(result.length).toBeGreaterThan(0);
  });

  it("getByIndustry filters co-creators by industry", async () => {
    const caller = appRouter.createCaller({} as TrpcContext);
    const result = await caller.coCreators.getByIndustry({ industry: "农场" });
    
    expect(Array.isArray(result)).toBe(true);
    // All results should have the specified industry
    result.forEach(creator => {
      expect(creator.industry).toBe("农场");
    });
  });

  it("getBySlug retrieves specific co-creator", async () => {
    const caller = appRouter.createCaller({} as TrpcContext);
    // First get all to find a valid slug
    const allCreators = await caller.coCreators.getAll();
    if (allCreators.length > 0) {
      const slug = allCreators[0].slug;
      const result = await caller.coCreators.getBySlug({ slug });
      
      expect(result).toBeDefined();
      expect(result?.slug).toBe(slug);
    }
  });
});

describe("bookmarks", () => {
  it("addBookmark adds a bookmark for authenticated user", async () => {
    const { ctx } = createAuthContext(1);
    const caller = appRouter.createCaller(ctx);
    
    const result = await caller.bookmarks.addBookmark({
      contentType: "article",
      contentId: 1,
    });
    
    expect(result.success).toBe(true);
  });

  it("isBookmarked checks if content is bookmarked", async () => {
    const { ctx } = createAuthContext(2);
    const caller = appRouter.createCaller(ctx);
    
    // Add a bookmark first
    await caller.bookmarks.addBookmark({
      contentType: "article",
      contentId: 2,
    });
    
    // Check if it's bookmarked
    const isBookmarked = await caller.bookmarks.isBookmarked({
      contentType: "article",
      contentId: 2,
    });
    
    expect(isBookmarked).toBe(true);
  });

  it("removeBookmark removes a bookmark", async () => {
    const { ctx } = createAuthContext(3);
    const caller = appRouter.createCaller(ctx);
    
    // Add a bookmark
    await caller.bookmarks.addBookmark({
      contentType: "activity",
      contentId: 1,
    });
    
    // Remove it
    const result = await caller.bookmarks.removeBookmark({
      contentType: "activity",
      contentId: 1,
    });
    
    expect(result.success).toBe(true);
    
    // Verify it's removed
    const isBookmarked = await caller.bookmarks.isBookmarked({
      contentType: "activity",
      contentId: 1,
    });
    
    expect(isBookmarked).toBe(false);
  });

  it("getBookmarks retrieves user bookmarks", async () => {
    const { ctx } = createAuthContext(4);
    const caller = appRouter.createCaller(ctx);
    
    // Add some bookmarks
    await caller.bookmarks.addBookmark({
      contentType: "article",
      contentId: 1,
    });
    await caller.bookmarks.addBookmark({
      contentType: "article",
      contentId: 2,
    });
    
    // Get bookmarks
    const bookmarks = await caller.bookmarks.getBookmarks({
      contentType: "article",
    });
    
    expect(Array.isArray(bookmarks)).toBe(true);
    expect(bookmarks.length).toBeGreaterThanOrEqual(2);
  });
});

describe("activity registrations", () => {
  it("register adds user to activity", async () => {
    const { ctx } = createAuthContext(5);
    const caller = appRouter.createCaller(ctx);
    
    const result = await caller.activityRegistrations.register({
      activityId: 1,
    });
    
    expect(result.success).toBe(true);
  });

  it("getUserRegistrations retrieves user registrations", async () => {
    const { ctx } = createAuthContext(6);
    const caller = appRouter.createCaller(ctx);
    
    // Register for an activity
    await caller.activityRegistrations.register({
      activityId: 1,
    });
    
    // Get registrations
    const registrations = await caller.activityRegistrations.getUserRegistrations();
    
    expect(Array.isArray(registrations)).toBe(true);
  });
});

describe("learning content", () => {
  it("getFeaturedArticles returns featured content", async () => {
    const caller = appRouter.createCaller({} as TrpcContext);
    const result = await caller.learning.getFeaturedArticles();
    
    expect(Array.isArray(result)).toBe(true);
    expect(result.length).toBeGreaterThan(0);
  });

  it("getArticlesByCategory filters articles", async () => {
    const caller = appRouter.createCaller({} as TrpcContext);
    const result = await caller.learning.getArticlesByCategory({
      category: "项目策划",
      limit: 10,
      offset: 0,
    });
    
    expect(Array.isArray(result)).toBe(true);
  });

  it("getLatestContent returns recent articles", async () => {
    const caller = appRouter.createCaller({} as TrpcContext);
    const result = await caller.learning.getLatestContent({ limit: 5 });
    
    expect(Array.isArray(result)).toBe(true);
  });
});

describe("activities", () => {
  it("getUpcomingActivity returns next event", async () => {
    const caller = appRouter.createCaller({} as TrpcContext);
    const result = await caller.activities.getUpcomingActivity();
    
    // May be null if no upcoming activity
    if (result) {
      expect(result.title).toBeDefined();
      expect(result.startDate).toBeDefined();
    }
  });

  it("getPastEventReplays returns past events", async () => {
    const caller = appRouter.createCaller({} as TrpcContext);
    const result = await caller.activities.getPastEventReplays({ limit: 5 });
    
    expect(Array.isArray(result)).toBe(true);
  });

  it("getFutureEventPreviews returns upcoming events", async () => {
    const caller = appRouter.createCaller({} as TrpcContext);
    const result = await caller.activities.getFutureEventPreviews({ limit: 5 });
    
    expect(Array.isArray(result)).toBe(true);
  });
});

describe("community stats", () => {
  it("getStats returns community statistics", async () => {
    const caller = appRouter.createCaller({} as TrpcContext);
    const result = await caller.community.getStats();
    
    // Result may be null if no stats are available
    if (result) {
      expect(typeof result.totalArticles).toBe("number");
      expect(typeof result.totalActivities).toBe("number");
      expect(typeof result.totalCoCreators).toBe("number");
    } else {
      expect(result).toBeNull();
    }
  });
});
