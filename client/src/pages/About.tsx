import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ChevronLeft } from "lucide-react";
import { useLocation } from "wouter";

export default function About() {
  const [, setLocation] = useLocation();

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
          关于花芽计划
        </span>
      </div>

      <div className="max-w-2xl mx-auto px-4 py-6 space-y-6">
        <Card className="p-6 bg-gradient-to-r from-[#7a9a65] to-[#a8c090] text-white">
          <h1 className="text-2xl font-bold mb-2">花芽计划</h1>
          <p className="text-sm opacity-90">
            致力于赋能乡村创业者和创意工作者的社区平台
          </p>
        </Card>

        <div className="space-y-4">
          <div>
            <h2 className="text-lg font-semibold text-foreground mb-2">
              我们的使命
            </h2>
            <p className="text-sm text-muted-foreground">
              花芽计划是一个为乡村创业者和创意工作者打造的学习、交流、合作平台。我们相信每个人都有独特的创意和价值，通过分享知识、讲述故事、建立联系，我们帮助更多人实现创业梦想。
            </p>
          </div>

          <div>
            <h2 className="text-lg font-semibold text-foreground mb-2">
              核心功能
            </h2>
            <ul className="text-sm text-muted-foreground space-y-2">
              <li>• 学习资源：精选文章、案例分析、踩坑避雷</li>
              <li>• 社区活动：线下沙龙、在线分享、主题讨论</li>
              <li>• 共创者故事：真实案例、经验分享、灵感启发</li>
              <li>• 个人中心：收藏、历史、报名管理</li>
            </ul>
          </div>

          <div>
            <h2 className="text-lg font-semibold text-foreground mb-2">
              联系我们
            </h2>
            <p className="text-sm text-muted-foreground">
              如有任何问题或建议，欢迎通过意见反馈与我们联系。
            </p>
          </div>
        </div>

        <Button
          onClick={() => setLocation("/feedback")}
          className="w-full bg-[#7a9a65] hover:bg-[#6a8a55]"
        >
          提交反馈
        </Button>
      </div>
    </div>
  );
}
