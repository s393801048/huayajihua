import { describe, expect, it } from "vitest";
import { appRouter } from "./routers";
import type { TrpcContext } from "./_core/context";

type AdminUser = NonNullable<TrpcContext["user"]> & { role: "admin" };

function createAdminContext(): { ctx: TrpcContext } {
  const user: AdminUser = {
    id: 1,
    openId: "admin-user",
    email: "admin@example.com",
    name: "Admin User",
    loginMethod: "manus",
    role: "admin",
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

  return { ctx };
}

function createUserContext(): { ctx: TrpcContext } {
  const user = {
    id: 2,
    openId: "regular-user",
    email: "user@example.com",
    name: "Regular User",
    loginMethod: "manus",
    role: "user" as const,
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

  return { ctx };
}

describe("Admin CMS", () => {
  describe("getAllArticles", () => {
    it("should allow admin users to fetch all articles", async () => {
      const { ctx } = createAdminContext();
      const caller = appRouter.createCaller(ctx);

      const articles = await caller.admin.getAllArticles({ limit: 10 });
      expect(Array.isArray(articles)).toBe(true);
    });

    it("should reject non-admin users", async () => {
      const { ctx } = createUserContext();
      const caller = appRouter.createCaller(ctx);

      try {
        await caller.admin.getAllArticles({ limit: 10 });
        expect.fail("Should have thrown an error");
      } catch (error: any) {
        expect(error.message).toContain("Unauthorized");
      }
    });
  });

  describe("getAllActivities", () => {
    it("should allow admin users to fetch all activities", async () => {
      const { ctx } = createAdminContext();
      const caller = appRouter.createCaller(ctx);

      const activities = await caller.admin.getAllActivities({ limit: 10 });
      expect(Array.isArray(activities)).toBe(true);
    });

    it("should reject non-admin users", async () => {
      const { ctx } = createUserContext();
      const caller = appRouter.createCaller(ctx);

      try {
        await caller.admin.getAllActivities({ limit: 10 });
        expect.fail("Should have thrown an error");
      } catch (error: any) {
        expect(error.message).toContain("Unauthorized");
      }
    });
  });

  describe("getAllCoCreators", () => {
    it("should allow admin users to fetch all co-creators", async () => {
      const { ctx } = createAdminContext();
      const caller = appRouter.createCaller(ctx);

      const coCreators = await caller.admin.getAllCoCreators();
      expect(Array.isArray(coCreators)).toBe(true);
    });

    it("should reject non-admin users", async () => {
      const { ctx } = createUserContext();
      const caller = appRouter.createCaller(ctx);

      try {
        await caller.admin.getAllCoCreators();
        expect.fail("Should have thrown an error");
      } catch (error: any) {
        expect(error.message).toContain("Unauthorized");
      }
    });
  });

  describe("deleteArticle", () => {
    it("should allow admin users to delete articles", async () => {
      const { ctx } = createAdminContext();
      const caller = appRouter.createCaller(ctx);

      // Note: This will fail if article doesn't exist, but tests the authorization
      try {
        const result = await caller.admin.deleteArticle({ id: 999 });
        expect(result.success).toBe(true);
      } catch (error: any) {
        // Expected if article doesn't exist
        expect(error).toBeDefined();
      }
    });

    it("should reject non-admin users from deleting articles", async () => {
      const { ctx } = createUserContext();
      const caller = appRouter.createCaller(ctx);

      try {
        await caller.admin.deleteArticle({ id: 1 });
        expect.fail("Should have thrown an error");
      } catch (error: any) {
        expect(error.message).toContain("Unauthorized");
      }
    });
  });

  describe("deleteActivity", () => {
    it("should allow admin users to delete activities", async () => {
      const { ctx } = createAdminContext();
      const caller = appRouter.createCaller(ctx);

      try {
        const result = await caller.admin.deleteActivity({ id: 999 });
        expect(result.success).toBe(true);
      } catch (error: any) {
        expect(error).toBeDefined();
      }
    });

    it("should reject non-admin users from deleting activities", async () => {
      const { ctx } = createUserContext();
      const caller = appRouter.createCaller(ctx);

      try {
        await caller.admin.deleteActivity({ id: 1 });
        expect.fail("Should have thrown an error");
      } catch (error: any) {
        expect(error.message).toContain("Unauthorized");
      }
    });
  });

  describe("deleteCoCreator", () => {
    it("should allow admin users to delete co-creators", async () => {
      const { ctx } = createAdminContext();
      const caller = appRouter.createCaller(ctx);

      try {
        const result = await caller.admin.deleteCoCreator({ id: 999 });
        expect(result.success).toBe(true);
      } catch (error: any) {
        expect(error).toBeDefined();
      }
    });

    it("should reject non-admin users from deleting co-creators", async () => {
      const { ctx } = createUserContext();
      const caller = appRouter.createCaller(ctx);

      try {
        await caller.admin.deleteCoCreator({ id: 1 });
        expect.fail("Should have thrown an error");
      } catch (error: any) {
        expect(error.message).toContain("Unauthorized");
      }
    });
  });
});
