import { describe, it, expect, vi, beforeEach } from "vitest";
import { queryKnowledgeBase, Citation, QueryResponse } from "./_core/deepseek";

describe("Citation Feature", () => {
  describe("queryKnowledgeBase", () => {
    it("should return a QueryResponse with answer and citations", async () => {
      // Mock articles for testing
      const mockArticles = [
        {
          id: "1",
          title: "返乡创业千万别做农文旅",
          slug: "dont-do-agri-tourism",
          content: "农文旅项目的常见误区...",
        },
        {
          id: "2",
          title: "合伙创业，先把股权写清楚",
          slug: "partnership-equity",
          content: "股权分配的重要性...",
        },
      ];

      const mockKnowledgeContext = mockArticles
        .map((a) => `标题: ${a.title}\n内容:\n${a.content}`)
        .join("\n\n---\n\n");

      // Mock the fetch call
      global.fetch = vi.fn().mockResolvedValueOnce({
        ok: true,
        json: async () => ({
          choices: [
            {
              message: {
                content: `根据知识库，创业者需要注意以下几点：\n1. 避免盲目跟风\n2. 做好市场调研\n\n【参考文章】返乡创业千万别做农文旅、合伙创业，先把股权写清楚`,
              },
            },
          ],
        }),
      });

      const result = await queryKnowledgeBase(
        "如何成功创业？",
        mockKnowledgeContext,
        mockArticles
      );

      expect(result).toHaveProperty("answer");
      expect(result).toHaveProperty("citations");
      expect(Array.isArray(result.citations)).toBe(true);
      expect(result.citations.length).toBeGreaterThan(0);

      // Verify citation structure
      result.citations.forEach((citation: Citation) => {
        expect(citation).toHaveProperty("articleId");
        expect(citation).toHaveProperty("title");
        expect(citation).toHaveProperty("slug");
        expect(citation).toHaveProperty("excerpt");
      });
    });

    it("should extract multiple citations from response", async () => {
      const mockArticles = [
        {
          id: "1",
          title: "文旅融合为什么是时代选择",
          slug: "cultural-tourism-fusion",
          content: "文旅融合的发展趋势...",
        },
        {
          id: "2",
          title: "创始人时代来了",
          slug: "founder-era",
          content: "创始人价值观的重要性...",
        },
      ];

      const mockKnowledgeContext = mockArticles
        .map((a) => `标题: ${a.title}\n内容:\n${a.content}`)
        .join("\n\n---\n\n");

      global.fetch = vi.fn().mockResolvedValueOnce({
        ok: true,
        json: async () => ({
          choices: [
            {
              message: {
                content: `文旅项目的成功需要多个要素的结合。\n\n【参考文章】文旅融合为什么是时代选择、创始人时代来了`,
              },
            },
          ],
        }),
      });

      const result = await queryKnowledgeBase(
        "文旅项目如何成功？",
        mockKnowledgeContext,
        mockArticles
      );

      expect(result.citations.length).toBe(2);
      expect(result.citations[0].title).toBe("文旅融合为什么是时代选择");
      expect(result.citations[1].title).toBe("创始人时代来了");
    });

    it("should handle responses with no citations", async () => {
      const mockArticles = [
        {
          id: "1",
          title: "测试文章",
          slug: "test-article",
          content: "测试内容...",
        },
      ];

      const mockKnowledgeContext = "标题: 测试文章\n内容:\n测试内容...";

      global.fetch = vi.fn().mockResolvedValueOnce({
        ok: true,
        json: async () => ({
          choices: [
            {
              message: {
                content: "这是一个没有引用的回答。",
              },
            },
          ],
        }),
      });

      const result = await queryKnowledgeBase(
        "测试问题",
        mockKnowledgeContext,
        mockArticles
      );

      expect(result.citations).toEqual([]);
      expect(result.answer).toBeTruthy();
    });

    it("should create proper citation excerpts", async () => {
      const mockArticles = [
        {
          id: "1",
          title: "长标题文章",
          slug: "long-article",
          content: "这是一篇很长的文章内容，包含了很多信息和细节。这些内容会被截取作为摘要显示在引用卡片中。",
        },
      ];

      const mockKnowledgeContext = mockArticles
        .map((a) => `标题: ${a.title}\n内容:\n${a.content}`)
        .join("\n\n---\n\n");

      global.fetch = vi.fn().mockResolvedValueOnce({
        ok: true,
        json: async () => ({
          choices: [
            {
              message: {
                content: `回答内容。\n\n【参考文章】长标题文章`,
              },
            },
          ],
        }),
      });

      const result = await queryKnowledgeBase(
        "问题",
        mockKnowledgeContext,
        mockArticles
      );

      expect(result.citations.length).toBe(1);
      const citation = result.citations[0];
      expect(citation.excerpt).toBeTruthy();
      expect(citation.excerpt.length).toBeLessThanOrEqual(160);
      expect(citation.excerpt.endsWith("...")).toBe(true);
    });
  });

  describe("Citation Response Structure", () => {
    it("should return QueryResponse interface", async () => {
      const mockArticles = [
        {
          id: "1",
          title: "示例文章",
          slug: "example",
          content: "示例内容",
        },
      ];

      global.fetch = vi.fn().mockResolvedValueOnce({
        ok: true,
        json: async () => ({
          choices: [
            {
              message: {
                content: "这是一个回答。\n\n【参考文章】示例文章",
              },
            },
          ],
        }),
      });

      const result = await queryKnowledgeBase(
        "问题",
        "知识库内容",
        mockArticles
      );

      // Verify the response matches QueryResponse interface
      expect(typeof result.answer).toBe("string");
      expect(Array.isArray(result.citations)).toBe(true);

      // Verify each citation matches Citation interface
      result.citations.forEach((citation) => {
        expect(typeof citation.articleId).toBe("string");
        expect(typeof citation.title).toBe("string");
        expect(typeof citation.slug).toBe("string");
        expect(typeof citation.excerpt).toBe("string");
      });
    });
  });
});
