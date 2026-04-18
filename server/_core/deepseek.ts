import { ENV } from "./env";

export interface Message {
  role: "system" | "user" | "assistant";
  content: string;
}

export interface DeepSeekResponse {
  id: string;
  object: string;
  created: number;
  model: string;
  choices: Array<{
    index: number;
    message: {
      role: string;
      content: string;
    };
    finish_reason: string;
  }>;
  usage: {
    prompt_tokens: number;
    completion_tokens: number;
    total_tokens: number;
  };
}

const DEEPSEEK_API_BASE = "https://api.deepseek.com";
const DEEPSEEK_API_KEY = process.env.DEEPSEEK_API_KEY;

export async function validateDeepSeekKey(): Promise<boolean> {
  if (!DEEPSEEK_API_KEY) {
    console.error("[DeepSeek] API key not configured");
    return false;
  }

  try {
    const response = await fetch(`${DEEPSEEK_API_BASE}/chat/completions`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${DEEPSEEK_API_KEY}`,
      },
      body: JSON.stringify({
        model: "deepseek-chat",
        messages: [
          {
            role: "user",
            content: "Say 'OK' to confirm connection",
          },
        ],
        max_tokens: 10,
      }),
    });

    if (!response.ok) {
      console.error(
        "[DeepSeek] API validation failed:",
        response.status,
        await response.text()
      );
      return false;
    }

    return true;
  } catch (error) {
    console.error("[DeepSeek] API validation error:", error);
    return false;
  }
}

export async function queryKnowledgeBase(
  userQuery: string,
  knowledgeContext: string
): Promise<string> {
  if (!DEEPSEEK_API_KEY) {
    throw new Error("DeepSeek API key not configured");
  }

  const systemPrompt = `你是花芽计划的AI智能助手。你的职责是基于花芽计划的知识库内容，为返乡创业者、文旅项目运营者提供专业的建议和指导。

回答原则：
1. 【重要】只基于知识库内容回答，不要编造信息
2. 知识库中没有的内容，请明确说明
3. 在回答中引用文章标题和具体内容
4. 使用清晰的格式：标题、列表、引用
5. 提供具体、可操作的建议
6. 鼓励用户阅读完整文章

知识库内容：
${knowledgeContext}`;

  try {
    const response = await fetch(`${DEEPSEEK_API_BASE}/chat/completions`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${DEEPSEEK_API_KEY}`,
      },
      body: JSON.stringify({
        model: "deepseek-chat",
        messages: [
          {
            role: "system",
            content: systemPrompt,
          },
          {
            role: "user",
            content: userQuery,
          },
        ],
        temperature: 0.7,
        max_tokens: 2000,
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(
        `DeepSeek API error: ${response.status} - ${errorText}`
      );
    }

    const data = (await response.json()) as DeepSeekResponse;

    if (
      !data.choices ||
      data.choices.length === 0 ||
      !data.choices[0].message
    ) {
      throw new Error("Invalid response from DeepSeek API");
    }

    return data.choices[0].message.content;
  } catch (error) {
    console.error("[DeepSeek] Query error:", error);
    throw error;
  }
}

export async function generateSuggestedQuestions(
  articleTitles: string[]
): Promise<string[]> {
  if (!DEEPSEEK_API_KEY) {
    throw new Error("DeepSeek API key not configured");
  }

  const articlesText = articleTitles.join("\n- ");

  try {
    const response = await fetch(`${DEEPSEEK_API_BASE}/chat/completions`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${DEEPSEEK_API_KEY}`,
      },
      body: JSON.stringify({
        model: "deepseek-chat",
        messages: [
          {
            role: "system",
            content:
              "你是一个提示词生成助手。根据文章标题生成5个用户可能会问的相关问题。每个问题单独一行，以数字编号。",
          },
          {
            role: "user",
            content: `根据以下文章标题生成5个用户可能会问的问题：\n- ${articlesText}`,
          },
        ],
        temperature: 0.7,
        max_tokens: 500,
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(
        `DeepSeek API error: ${response.status} - ${errorText}`
      );
    }

    const data = (await response.json()) as DeepSeekResponse;

    if (
      !data.choices ||
      data.choices.length === 0 ||
      !data.choices[0].message
    ) {
      throw new Error("Invalid response from DeepSeek API");
    }

    const content = data.choices[0].message.content;
    const questions = content
      .split("\n")
      .filter((line) => line.trim().length > 0)
      .map((line) => line.replace(/^\d+\.\s*/, "").trim());

    return questions.slice(0, 5);
  } catch (error) {
    console.error("[DeepSeek] Suggested questions error:", error);
    throw error;
  }
}
