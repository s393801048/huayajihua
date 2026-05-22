import { desc, eq, or, like, and } from "drizzle-orm";
import { drizzle } from "drizzle-orm/mysql2";
import {
  InsertUser,
  users,
  articles,
  activities,
  coCreators,
  bookmarks,
  browsingHistory,
  activityRegistrations,
  coCreatorApplications,
  communityStats,
  stewards,
  stewardApplications,
  InsertStewardApplication,
} from "../drizzle/schema";
import { ENV } from "./_core/env";

let _db: ReturnType<typeof drizzle> | null = null;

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

    const textFields = ["name", "email", "loginMethod", "avatar"] as const;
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
      values.role = "admin";
      updateSet.role = "admin";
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

  const result = await db
    .select()
    .from(users)
    .where(eq(users.openId, openId))
    .limit(1);

  return result.length > 0 ? result[0] : undefined;
}

// ============ ARTICLES ============

export async function getFeaturedArticles(limit = 5) {
  const db = await getDb();
  if (!db) return [];

  return db
    .select()
    .from(articles)
    .where(eq(articles.isFeatured, true))
    .orderBy(desc(articles.publishedAt))
    .limit(limit);
}

export async function getArticlesByCategory(
  category: string,
  limit = 10,
  offset = 0
) {
  const db = await getDb();
  if (!db) return [];

  return db
    .select()
    .from(articles)
    .where(eq(articles.category, category as any))
    .orderBy(desc(articles.publishedAt))
    .limit(limit)
    .offset(offset);
}

export async function getSerializedChapters(bookTitle: string) {
  const db = await getDb();
  if (!db) return [];

  return db
    .select()
    .from(articles)
    .where(
      and(
        eq(articles.isSerializedChapter, true),
        eq(articles.bookTitle, bookTitle)
      )
    )
    .orderBy(articles.chapterNumber);
}

export async function getArticleBySlug(slug: string) {
  const db = await getDb();
  if (!db) return null;

  const result = await db
    .select()
    .from(articles)
    .where(eq(articles.slug, slug))
    .limit(1);

  return result.length > 0 ? result[0] : null;
}

export async function getArticleById(id: number) {
  const db = await getDb();
  if (!db) return null;

  const result = await db
    .select()
    .from(articles)
    .where(eq(articles.id, id))
    .limit(1);

  return result.length > 0 ? result[0] : null;
}

export async function getLatestContent(limit = 10) {
  const db = await getDb();
  if (!db) return [];

  return db
    .select()
    .from(articles)
    .orderBy(desc(articles.publishedAt))
    .limit(limit);
}

export async function searchArticles(query: string, limit = 20) {
  const db = await getDb();
  if (!db) return [];

  const searchQuery = `%${query}%`;
  return db
    .select()
    .from(articles)
    .where(
      or(
        like(articles.title, searchQuery),
        like(articles.excerpt, searchQuery),
        like(articles.content, searchQuery)
      )
    )
    .orderBy(desc(articles.publishedAt))
    .limit(limit);
}

export async function insertArticle(data: typeof articles.$inferInsert) {
  const db = await getDb();
  if (!db) return null;

  try {
    const result = await db.insert(articles).values(data);
    return result;
  } catch (error) {
    console.error("Error inserting article:", error);
    return null;
  }
}

export async function getKnowledgeBase() {
  const db = await getDb();
  if (!db) return [];

  return db
    .select({
      id: articles.id,
      title: articles.title,
      slug: articles.slug,
      category: articles.category,
      content: articles.content,
      excerpt: articles.excerpt,
    })
    .from(articles)
    .orderBy(desc(articles.createdAt));
}

export async function getArticleTitles() {
  const db = await getDb();
  if (!db) return [];

  const result = await db
    .select({
      title: articles.title,
    })
    .from(articles);

  return result.map((r) => r.title);
}

// ============ ACTIVITIES ============

export async function getUpcomingActivity() {
  const db = await getDb();
  if (!db) return null;

  const result = await db
    .select()
    .from(activities)
    .where(eq(activities.eventType, "upcoming"))
    .orderBy(activities.startDate)
    .limit(1);

  return result.length > 0 ? result[0] : null;
}

export async function getPastEventReplays(limit = 10) {
  const db = await getDb();
  if (!db) return [];

  return db
    .select()
    .from(activities)
    .where(eq(activities.eventType, "past"))
    .orderBy(desc(activities.startDate))
    .limit(limit);
}

export async function getFutureEventPreviews(limit = 5) {
  const db = await getDb();
  if (!db) return [];

  return db
    .select()
    .from(activities)
    .where(eq(activities.eventType, "preview"))
    .orderBy(activities.startDate)
    .limit(limit);
}

export async function getActivityBySlug(slug: string) {
  const db = await getDb();
  if (!db) return null;

  const result = await db
    .select()
    .from(activities)
    .where(eq(activities.slug, slug))
    .limit(1);

  return result.length > 0 ? result[0] : null;
}

export async function getActivityById(id: number) {
  const db = await getDb();
  if (!db) return null;

  const result = await db
    .select()
    .from(activities)
    .where(eq(activities.id, id))
    .limit(1);

  return result.length > 0 ? result[0] : null;
}

// ============ CO-CREATORS ============

export async function getAllCoCreators() {
  const db = await getDb();
  if (!db) return [];

  return db.select().from(coCreators).orderBy(desc(coCreators.createdAt));
}

export async function getCoCreatorsByIndustry(industry: string) {
  const db = await getDb();
  if (!db) return [];

  return db
    .select()
    .from(coCreators)
    .where(eq(coCreators.industry, industry as any))
    .orderBy(desc(coCreators.createdAt));
}

export async function getCoCreatorBySlug(slug: string) {
  const db = await getDb();
  if (!db) return null;

  const result = await db
    .select()
    .from(coCreators)
    .where(eq(coCreators.slug, slug))
    .limit(1);

  return result.length > 0 ? result[0] : null;
}

export async function getCoCreatorById(id: number) {
  const db = await getDb();
  if (!db) return null;

  const result = await db
    .select()
    .from(coCreators)
    .where(eq(coCreators.id, id))
    .limit(1);

  return result.length > 0 ? result[0] : null;
}

// ============ BOOKMARKS ============

export async function getUserBookmarks(userId: number, contentType: string) {
  const db = await getDb();
  if (!db) return [];

  return db
    .select()
    .from(bookmarks)
    .where(
      and(
        eq(bookmarks.userId, userId),
        eq(bookmarks.contentType, contentType as any)
      )
    );
}

export async function addBookmark(
  userId: number,
  contentType: string,
  contentId: number
) {
  const db = await getDb();
  if (!db) return null;

  const result = await db.insert(bookmarks).values({
    userId,
    contentType: contentType as any,
    contentId,
  });

  return result;
}

export async function removeBookmark(
  userId: number,
  contentType: string,
  contentId: number
) {
  const db = await getDb();
  if (!db) return null;

  return db
    .delete(bookmarks)
    .where(
      and(
        eq(bookmarks.userId, userId),
        eq(bookmarks.contentType, contentType as any),
        eq(bookmarks.contentId, contentId)
      )
    );
}

export async function isBookmarked(
  userId: number,
  contentType: string,
  contentId: number
) {
  const db = await getDb();
  if (!db) return false;

  const result = await db
    .select()
    .from(bookmarks)
    .where(
      and(
        eq(bookmarks.userId, userId),
        eq(bookmarks.contentType, contentType as any),
        eq(bookmarks.contentId, contentId)
      )
    )
    .limit(1);

  return result.length > 0;
}

// ============ BROWSING HISTORY ============

export async function addToHistory(
  userId: number,
  contentType: string,
  contentId: number
) {
  const db = await getDb();
  if (!db) return null;

  return db.insert(browsingHistory).values({
    userId,
    contentType: contentType as any,
    contentId,
  });
}

export async function getUserHistory(userId: number, limit = 20) {
  const db = await getDb();
  if (!db) return [];

  return db
    .select()
    .from(browsingHistory)
    .where(eq(browsingHistory.userId, userId))
    .orderBy(desc(browsingHistory.viewedAt))
    .limit(limit);
}

// ============ ACTIVITY REGISTRATIONS ============

export async function registerForActivity(userId: number, activityId: number) {
  const db = await getDb();
  if (!db) return null;

  return db.insert(activityRegistrations).values({
    userId,
    activityId,
  });
}

export async function isRegisteredForActivity(
  userId: number,
  activityId: number
) {
  const db = await getDb();
  if (!db) return false;

  const result = await db
    .select()
    .from(activityRegistrations)
    .where(
      and(
        eq(activityRegistrations.userId, userId),
        eq(activityRegistrations.activityId, activityId)
      )
    )
    .limit(1);

  return result.length > 0;
}

export async function getUserRegistrations(userId: number) {
  const db = await getDb();
  if (!db) return [];

  return db
    .select()
    .from(activityRegistrations)
    .where(eq(activityRegistrations.userId, userId));
}

// ============ CO-CREATOR APPLICATIONS ============

export async function submitCoCreatorApplication(
  data: typeof coCreatorApplications.$inferInsert
) {
  const db = await getDb();
  if (!db) return null;

  const result = await db.insert(coCreatorApplications).values(data);
  return result;
}

export async function getCoCreatorApplications(status?: string) {
  const db = await getDb();
  if (!db) return [];

  if (status) {
    return db
      .select()
      .from(coCreatorApplications)
      .where(eq(coCreatorApplications.status, status as any))
      .orderBy(desc(coCreatorApplications.createdAt));
  }

  return db
    .select()
    .from(coCreatorApplications)
    .orderBy(desc(coCreatorApplications.createdAt));
}

export async function updateApplicationStatus(
  applicationId: number,
  status: string,
  rejectionReason?: string
) {
  const db = await getDb();
  if (!db) return null;

  const updateData: Record<string, any> = {
    status: status as any,
    updatedAt: new Date(),
  };

  if (rejectionReason) {
    updateData.rejectionReason = rejectionReason;
  }

  return db
    .update(coCreatorApplications)
    .set(updateData)
    .where(eq(coCreatorApplications.id, applicationId));
}

// ============ COMMUNITY STATS ============

export async function getCommunityStats() {
  const db = await getDb();
  if (!db) return null;

  const result = await db.select().from(communityStats).limit(1);
  return result.length > 0 ? result[0] : null;
}

export async function updateCommunityStats(data: Partial<typeof communityStats.$inferInsert>) {
  const db = await getDb();
  if (!db) return null;

  const stats = await getCommunityStats();
  if (stats) {
    return db
      .update(communityStats)
      .set({ ...data, updatedAt: new Date() })
      .where(eq(communityStats.id, stats.id));
  } else {
    return db.insert(communityStats).values({
      ...data,
      updatedAt: new Date(),
    });
  }
}


// ============ ADMIN FUNCTIONS ============

export async function getAllArticles(limit = 100, offset = 0) {
  const db = await getDb();
  if (!db) return [];

  return db
    .select()
    .from(articles)
    .orderBy(desc(articles.publishedAt))
    .limit(limit)
    .offset(offset);
}

export async function getAllActivities(limit = 100, offset = 0) {
  const db = await getDb();
  if (!db) return [];

  return db
    .select()
    .from(activities)
    .orderBy(desc(activities.startDate))
    .limit(limit)
    .offset(offset);
}

export async function deleteArticle(id: number) {
  const db = await getDb();
  if (!db) return false;

  try {
    await db.delete(articles).where(eq(articles.id, id));
    return true;
  } catch (error) {
    console.error("Error deleting article:", error);
    return false;
  }
}

export async function deleteActivity(id: number) {
  const db = await getDb();
  if (!db) return false;

  try {
    await db.delete(activities).where(eq(activities.id, id));
    return true;
  } catch (error) {
    console.error("Error deleting activity:", error);
    return false;
  }
}

export async function deleteCoCreator(id: number) {
  const db = await getDb();
  if (!db) return false;

  try {
    await db.delete(coCreators).where(eq(coCreators.id, id));
    return true;
  } catch (error) {
    console.error("Error deleting co-creator:", error);
    return false;
  }
}


// Stewards helpers
export async function getStewards(type?: string) {
  const db = await getDb();
  if (!db) return [];
  
  try {
    if (type) {
      return await db.select().from(stewards).where(eq(stewards.type, type));
    }
    return await db.select().from(stewards);
  } catch (error) {
    console.error("[Database] Error fetching stewards:", error);
    return [];
  }
}

export async function getStewardById(id: number) {
  const db = await getDb();
  if (!db) return null;
  
  try {
    const result = await db.select().from(stewards).where(eq(stewards.id, id));
    return result[0] || null;
  } catch (error) {
    console.error("[Database] Error fetching steward:", error);
    return null;
  }
}

export async function getStewardBySlug(slug: string) {
  const db = await getDb();
  if (!db) return null;
  
  try {
    const result = await db.select().from(stewards).where(eq(stewards.slug, slug));
    return result[0] || null;
  } catch (error) {
    console.error("[Database] Error fetching steward by slug:", error);
    return null;
  }
}

export async function submitStewardApplication(application: InsertStewardApplication) {
  const db = await getDb();
  if (!db) {
    throw new Error("Database not available");
  }
  
  try {
    const result = await db.insert(stewardApplications).values(application);
    return result;
  } catch (error) {
    console.error("[Database] Error submitting steward application:", error);
    throw error;
  }
}
