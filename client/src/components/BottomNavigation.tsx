import { useLocation } from "wouter";
import { Book, Calendar, Users, User, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

const TABS = [
  { id: "learning", label: "学习", icon: Book, path: "/learning" },
  { id: "activities", label: "活动", icon: Calendar, path: "/activities" },
  { id: "ai", label: "AI助手", icon: Sparkles, path: "/ai-assistant" },
  { id: "coCreators", label: "共创者", icon: Users, path: "/co-creators" },
  { id: "personal", label: "我的", icon: User, path: "/personal" },
];

// Ensure co-creator detail pages don't show bottom nav
const HIDE_NAV_ROUTES = ["/co-creator/", "/article/", "/activity/"];

export default function BottomNavigation() {
  const [location, setLocation] = useLocation();

  const getCurrentTab = () => {
    if (location === "/" || location === "/learning") return "learning";
    if (location.startsWith("/activities")) return "activities";
    if (location.startsWith("/ai-assistant")) return "ai";
    if (location.startsWith("/co-creators")) return "coCreators";
    if (location.startsWith("/personal")) return "personal";
    return "learning";
  };

  const currentTab = getCurrentTab();

  return (
    <nav className="fixed bottom-0 left-0 right-0 border-t bg-background md:hidden z-50">
      <div className="flex justify-around">
        {TABS.map((tab) => {
          const Icon = tab.icon;
          const isActive = currentTab === tab.id;

          return (
            <button
              key={tab.id}
              onClick={() => setLocation(tab.path)}
              className={cn(
                "flex-1 flex flex-col items-center justify-center py-3 px-2 transition-colors",
                isActive
                  ? "text-[#7a9a65] border-t-2 border-[#7a9a65]"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              <Icon size={24} className="mb-1" />
              <span className="text-xs font-medium">{tab.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
