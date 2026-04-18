import { useState, useRef, useEffect } from "react";
import { useLocation } from "wouter";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Loader2, Send, Sparkles, Home } from "lucide-react";
import { Streamdown } from "streamdown";
import { CitationsSection } from "./CitationsSection";

interface Citation {
  articleId: string;
  title: string;
  slug: string;
  excerpt: string;
}

interface Message {
  id: string;
  type: "user" | "assistant";
  content: string;
  citations?: Citation[];
  timestamp: Date;
}

export function AIAssistant() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [, setLocation] = useLocation();

  const queryMutation = trpc.aiAssistant.query.useMutation();
  const suggestedQuestionsQuery = trpc.aiAssistant.getSuggestedQuestions.useQuery();

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages]);

  const handleSendMessage = async (text: string = input) => {
    if (!text.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      type: "user",
      content: text,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsLoading(true);

    try {
      const result = await queryMutation.mutateAsync({
        question: text,
      });

      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        type: "assistant",
        content: result.answer,
        citations: result.citations || [],
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, assistantMessage]);
    } catch (error) {
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        type: "assistant",
        content: "抱歉，处理您的问题时出错了。请稍后重试。",
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSuggestedQuestion = (question: string) => {
    handleSendMessage(question);
  };

  return (
    <div className="flex flex-col h-full bg-background">
      {/* Header */}
      <div className="border-b border-border p-4 bg-card">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-primary" />
            <h2 className="text-lg font-semibold text-card-foreground">
              花芽智能助手
            </h2>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setLocation("/learning")}
            className="text-muted-foreground hover:text-foreground"
            title="返回主页"
          >
            <Home className="w-5 h-5" />
          </Button>
        </div>
        <p className="text-sm text-muted-foreground mt-1">
          基于知识库的智能问答助手，为您解答相关问题
        </p>
      </div>

      {/* Messages Area */}
      <ScrollArea className="flex-1 p-4">
        <div className="space-y-4">
          {messages.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full py-12 text-center">
              <Sparkles className="w-12 h-12 text-muted-foreground mb-4" />
              <h3 className="text-lg font-semibold text-foreground mb-2">
                欢迎使用花芽智能助手
              </h3>
              <p className="text-sm text-muted-foreground mb-6 max-w-sm">
                我可以帮助您了解返乡创业、文旅融合、项目策划等相关知识。请提出您的问题。
              </p>

              {/* Suggested Questions */}
              {suggestedQuestionsQuery.data && suggestedQuestionsQuery.data.length > 0 && (
                <div className="w-full mt-6">
                  <p className="text-xs text-muted-foreground mb-3 font-medium">
                    推荐问题：
                  </p>
                  <div className="grid grid-cols-1 gap-2">
                    {suggestedQuestionsQuery.data.map((question, idx) => (
                      <Button
                        key={idx}
                        variant="outline"
                        className="justify-start text-left h-auto py-2 px-3 hover:bg-accent"
                        onClick={() => handleSuggestedQuestion(question)}
                      >
                        <span className="text-sm">{question}</span>
                      </Button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="space-y-4">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex ${
                    message.type === "user" ? "justify-end" : "justify-start"
                  }`}
                >
                  <div
                    className={`max-w-xs lg:max-w-md px-4 py-3 rounded-lg ${
                      message.type === "user"
                        ? "bg-primary text-primary-foreground rounded-br-none"
                        : "bg-card border border-border text-card-foreground rounded-bl-none"
                    }`}
                  >
                    {message.type === "assistant" ? (
                      <div>
                        <Streamdown>{message.content}</Streamdown>
                        {message.citations && message.citations.length > 0 && (
                          <CitationsSection citations={message.citations} />
                        )}
                      </div>
                    ) : (
                      <p className="text-sm">{message.content}</p>
                    )}
                  </div>
                </div>
              ))}

              {isLoading && (
                <div className="flex justify-start">
                  <div className="bg-card border border-border text-card-foreground px-4 py-3 rounded-lg rounded-bl-none flex items-center gap-2">
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span className="text-sm">思考中...</span>
                  </div>
                </div>
              )}

              <div ref={scrollRef} />
            </div>
          )}
        </div>
      </ScrollArea>

      {/* Input Area */}
      <div className="border-t border-border p-4 bg-card">
        <div className="flex gap-2">
          <Input
            ref={inputRef}
            placeholder="输入您的问题..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => {
              if (e.key === "Enter" && !e.shiftKey && !isLoading) {
                handleSendMessage();
              }
            }}
            disabled={isLoading}
            className="flex-1"
          />
          <Button
            onClick={() => handleSendMessage()}
            disabled={isLoading || !input.trim()}
            size="icon"
            className="flex-shrink-0"
          >
            {isLoading ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Send className="w-4 h-4" />
            )}
          </Button>
        </div>
        <p className="text-xs text-muted-foreground mt-2">
          按 Enter 发送消息，Shift + Enter 换行
        </p>
      </div>
    </div>
  );
}
