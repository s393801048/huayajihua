import { describe, it, expect } from "vitest";
import { queryKnowledgeBase, generateSuggestedQuestions } from "./_core/deepseek";

describe("AI Assistant - DeepSeek Integration", () => {
  it.skip(
    "should query knowledge base with a sample question (skipped - slow API call)",
    async () => {
      const knowledgeContext = `
标题: 2026年还想开村咖的，劝你务必看看这篇文章！
分类: 踩坑避雷
内容: 这是关于村咖创业的文章...

标题: 返乡创业，千万别做农文旅
分类: 踩坑避雷
内容: 农文旅不是产业，它只是产业放大器...
      `;

      const result = await queryKnowledgeBase(
        "开村咖需要注意什么？",
        knowledgeContext,
        []
      );

      expect(result).toBeTruthy();
      expect(result).toHaveProperty("answer");
      expect(result).toHaveProperty("citations");
      expect(typeof result.answer).toBe("string");
      expect(result.answer.length).toBeGreaterThan(0);
    },
    { timeout: 15000 }
  );

  it(
    "should generate suggested questions from article titles",
    async () => {
      const articleTitles = [
        "2026年还想开村咖的，劝你务必看看这篇文章！",
        "返乡创业，千万别做农文旅",
        "合伙创业，先把股权写清楚",
      ];

      const questions = await generateSuggestedQuestions(articleTitles);

      expect(Array.isArray(questions)).toBe(true);
      expect(questions.length).toBeGreaterThan(0);
      expect(questions.length).toBeLessThanOrEqual(5);
      questions.forEach((q) => {
        expect(typeof q).toBe("string");
        expect(q.length).toBeGreaterThan(0);
      });
    },
    { timeout: 15000 }
  );

  it(
    "should handle empty knowledge context gracefully",
    async () => {
      const result = await queryKnowledgeBase(
        "这是一个测试问题",
        "知识库为空",
        []
      );

      expect(result).toBeTruthy();
      expect(result).toHaveProperty("answer");
      expect(result).toHaveProperty("citations");
      expect(typeof result.answer).toBe("string");
    },
    { timeout: 15000 }
  );
});
