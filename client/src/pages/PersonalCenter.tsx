import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useAuth } from "@/_core/hooks/useAuth";
import { getLoginUrl } from "@/const";
import { trpc } from "@/lib/trpc";
import { Star, Clock, FileText, Info, MessageSquare } from "lucide-react";
import { useLocation } from "wouter";

export default function PersonalCenter() {
  const { user, logout } = useAuth();
  const [, setLocation] = useLocation();
  const { data: stats } = trpc.community.getStats.useQuery();

  const handleMenuClick = (id: string) => {
    switch (id) {
      case "bookmarks":
        setLocation("/bookmarks");
        break;
      case "history":
        setLocation("/history");
        break;
      case "registrations":
        setLocation("/my-registrations");
        break;
      case "about":
        setLocation("/about");
        break;
      case "feedback":
        setLocation("/feedback");
        break;
    }
  };

  const menuItems = [
    { icon: Star, label: "收藏", id: "bookmarks" },
    { icon: Clock, label: "浏览历史", id: "history" },
    { icon: FileText, label: "我的报名", id: "registrations" },
    { icon: Info, label: "关于花芽计划", id: "about" },
    { icon: MessageSquare, label: "意见反馈", id: "feedback" },
  ];

  return (
    <div className="with-bottom-nav">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#7a9a65] to-[#a8c090] text-white py-8 px-4">
        {user ? (
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-white rounded-full"></div>
            <div className="flex-1">
              <h2 className="text-xl font-bold">{user.name}</h2>
              <p className="text-sm opacity-90">花芽计划社区成员</p>
            </div>
          </div>
        ) : (
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-white bg-opacity-30 rounded-full"></div>
            <div className="flex-1">
              <h2 className="text-xl font-bold">点击登录</h2>
              <p className="text-sm opacity-90">微信授权即加入花芽计划</p>
            </div>
          </div>
        )}
      </div>

      <div className="max-w-2xl mx-auto px-4 py-6 space-y-6">
        {/* Stats Card */}
        <Card className="p-4">
          <div className="grid grid-cols-4 gap-4 text-center">
            <div>
              <div className="text-lg font-bold text-[#7a9a65]">
                {stats?.totalArticles || 77}
              </div>
              <p className="text-xs text-muted-foreground">知识内容</p>
            </div>
            <div>
              <div className="text-lg font-bold text-[#7a9a65]">
                {stats?.totalSalons || 5}
              </div>
              <p className="text-xs text-muted-foreground">线下沙龙</p>
            </div>
            <div>
              <div className="text-lg font-bold text-[#7a9a65]">
                {stats?.totalCoCreators || 8}
              </div>
              <p className="text-xs text-muted-foreground">共创者</p>
            </div>
            <div>
              <div className="text-lg font-bold text-[#7a9a65]">240+</div>
              <p className="text-xs text-muted-foreground">社区成员</p>
            </div>
          </div>
        </Card>

        {/* Menu Items */}
        <Card className="overflow-hidden">
          {menuItems.map((item, index) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => handleMenuClick(item.id)}
                className={`w-full flex items-center justify-between px-4 py-4 text-left hover:bg-muted transition-colors ${
                  index !== menuItems.length - 1 ? "border-b" : ""
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon size={20} className="text-[#7a9a65]" />
                  <span className="text-sm font-medium">{item.label}</span>
                </div>
                <span className="text-muted-foreground">›</span>
              </button>
            );
          })}
        </Card>

        {/* Auth Button */}
        {user ? (
          <Button
            onClick={logout}
            variant="outline"
            className="w-full"
          >
            退出登录
          </Button>
        ) : (
          <Button
            onClick={() => (window.location.href = getLoginUrl())}
            className="w-full bg-[#7a9a65] hover:bg-[#6a8a55]"
          >
            微信登录
          </Button>
        )}
      </div>
    </div>
  );
}
