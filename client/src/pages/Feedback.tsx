import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useAuth } from "@/_core/hooks/useAuth";
import { getLoginUrl } from "@/const";
import { trpc } from "@/lib/trpc";
import { ChevronLeft } from "lucide-react";
import { useLocation } from "wouter";
import { useState } from "react";
import { toast } from "sonner";

export default function Feedback() {
  const [, setLocation] = useLocation();
  const { user } = useAuth();
  const [content, setContent] = useState("");
  const [email, setEmail] = useState("");

  const submitFeedback = trpc.system.notifyOwner.useMutation({
    onSuccess: () => {
      toast.success("感谢您的反馈！");
      setContent("");
      setEmail("");
    },
    onError: () => {
      toast.error("提交失败，请重试");
    },
  });

  const handleSubmit = () => {
    if (!content.trim()) {
      toast.error("请输入反馈内容");
      return;
    }
    submitFeedback.mutate({
      title: "用户反馈",
      content: `邮箱: ${email || user?.email || "未提供"}\n\n${content}`,
    });
  };

  if (!user) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4 px-4">
        <p className="text-muted-foreground">请登录提交反馈</p>
        <Button
          onClick={() => (window.location.href = getLoginUrl())}
          className="bg-[#7a9a65] hover:bg-[#6a8a55]"
        >
          微信登录
        </Button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="sticky top-0 z-10 bg-white border-b flex items-center gap-2 px-4 py-3">
        <button
          onClick={() => setLocation("/me")}
          className="p-2 hover:bg-muted rounded-lg transition-colors"
        >
          <ChevronLeft size={24} className="text-foreground" />
        </button>
        <span className="text-lg font-semibold text-foreground flex-1">
          意见反馈
        </span>
      </div>

      <div className="max-w-2xl mx-auto px-4 py-6">
        <Card className="p-6 space-y-4">
          <div>
            <label className="text-sm font-medium text-foreground">
              邮箱地址
            </label>
            <Input
              type="email"
              placeholder="your@email.com"
              value={email || user?.email || ""}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-2"
            />
          </div>

          <div>
            <label className="text-sm font-medium text-foreground">
              反馈内容 *
            </label>
            <Textarea
              placeholder="请告诉我们您的想法或遇到的问题..."
              value={content}
              onChange={(e) => setContent(e.target.value)}
              className="mt-2 min-h-32"
            />
          </div>

          <Button
            onClick={handleSubmit}
            disabled={submitFeedback.isPending}
            className="w-full bg-[#7a9a65] hover:bg-[#6a8a55]"
          >
            {submitFeedback.isPending ? "提交中..." : "提交反馈"}
          </Button>
        </Card>
      </div>
    </div>
  );
}
