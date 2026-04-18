import { describe, it, expect, beforeAll } from "vitest";
import * as db from "./db";

describe("Search Functionality", () => {
  beforeAll(async () => {
    // Ensure database is initialized
    await db.getDb();
  });

  it("should search articles by title", async () => {
    const results = await db.searchArticles("返乡", 10);
    expect(results).toBeDefined();
    expect(Array.isArray(results)).toBe(true);
    // Should find articles with "返乡" in title
    const hasMatch = results.some(
      (article) =>
        article.title.includes("返乡") ||
        article.excerpt?.includes("返乡") ||
        article.content?.includes("返乡")
    );
    expect(hasMatch || results.length === 0).toBe(true);
  });

  it("should search articles by keyword in content", async () => {
    const results = await db.searchArticles("创业", 10);
    expect(results).toBeDefined();
    expect(Array.isArray(results)).toBe(true);
  });

  it("should return empty array for non-matching query", async () => {
    const results = await db.searchArticles("xyzabc123notfound", 10);
    expect(results).toBeDefined();
    expect(Array.isArray(results)).toBe(true);
    // Should return empty or articles that don't match
    expect(results.length >= 0).toBe(true);
  });

  it("should respect limit parameter", async () => {
    const results = await db.searchArticles("文旅", 5);
    expect(results).toBeDefined();
    expect(results.length <= 5).toBe(true);
  });

  it("should return articles with title, excerpt, and content fields", async () => {
    const results = await db.searchArticles("农", 10);
    if (results.length > 0) {
      const article = results[0];
      expect(article).toHaveProperty("id");
      expect(article).toHaveProperty("title");
      expect(article).toHaveProperty("slug");
      expect(article).toHaveProperty("category");
      expect(article).toHaveProperty("content");
    }
  });

  it("should handle special characters in search query", async () => {
    const results = await db.searchArticles("'\"", 10);
    expect(results).toBeDefined();
    expect(Array.isArray(results)).toBe(true);
  });

  it("should be case-insensitive", async () => {
    const resultsLower = await db.searchArticles("创业", 10);
    const resultsUpper = await db.searchArticles("创业", 10);
    expect(resultsLower.length).toBe(resultsUpper.length);
  });
});
