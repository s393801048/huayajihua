import { describe, it, expect } from "vitest";
import { validateDeepSeekKey } from "./_core/deepseek";

describe("DeepSeek API Integration", () => {
  it(
    "should validate DeepSeek API key by making a simple request",
    async () => {
      const result = await validateDeepSeekKey();
      expect(result).toBe(true);
    },
    { timeout: 15000 }
  );
});
