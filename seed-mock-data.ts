import { drizzle } from "drizzle-orm/mysql2";
import { bookmarks, browsingHistory, activityRegistrations } from "./drizzle/schema";

const db = drizzle(process.env.DATABASE_URL!);

async function seedMockData() {
  const userId = 1;

  // Add mock bookmarks
  const mockBookmarks = [
    { userId, contentType: "article" as const, contentId: 1 },
    { userId, contentType: "article" as const, contentId: 2 },
    { userId, contentType: "activity" as const, contentId: 1 },
  ];

  for (const bookmark of mockBookmarks) {
    try {
      await db.insert(bookmarks).values({
        ...bookmark,
        createdAt: new Date(),
      });
    } catch (e) {
      // Ignore duplicate errors
    }
  }

  // Add mock browsing history
  const mockHistory = [
    { userId, contentType: "article" as const, contentId: 1 },
    { userId, contentType: "article" as const, contentId: 3 },
    { userId, contentType: "activity" as const, contentId: 2 },
    { userId, contentType: "coCreator" as const, contentId: 1 },
  ];

  for (const history of mockHistory) {
    try {
      await db.insert(browsingHistory).values({
        ...history,
        viewedAt: new Date(),
      });
    } catch (e) {
      // Ignore duplicate errors
    }
  }

  // Add mock activity registrations
  const mockRegistrations = [
    { userId, activityId: 1 },
    { userId, activityId: 2 },
  ];

  for (const reg of mockRegistrations) {
    try {
      await db.insert(activityRegistrations).values({
        ...reg,
        registeredAt: new Date(),
      });
    } catch (e) {
      // Ignore duplicate errors
    }
  }

  console.log("✅ 模拟数据已添加");
}

seedMockData().catch(console.error);
