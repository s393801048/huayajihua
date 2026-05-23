import { useLocation } from "wouter";
import { Book, Calendar, Users, User, Briefcase, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";
import { useEffect, useState } from "react";

const TABS = [
  { id: "learning", label: "学习", icon: Book, path: "/learning" },
  { id: "activities", label: "活动", icon: Calendar, path: "/activities" },
  { id: "stewards", label: "主理人", icon: Briefcase, path: "/stewards" },
  { id: "coCreators", label: "使者", icon: Users, path: "/co-creators", fullLabel: "花芽使者" },
  { id: "personal", label: "我的", icon: User, path: "/personal" },
];

// Ensure co-creator detail pages don't show bottom nav
const HIDE_NAV_ROUTES = ["/co-creator/", "/stewards/", "/article/", "/activity/"];

export default function BottomNavigation() {
  const [location, setLocation] = useLocation();

  const getCurrentTab = () => {
    if (location === "/" || location === "/learning") return "learning";
    if (location.startsWith("/activities")) return "activities";
    if (location.startsWith("/stewards")) return "stewards";
    if (location.startsWith("/co-creators")) return "coCreators";
    if (location.startsWith("/personal") || location.startsWith("/me")) return "personal";
    return "learning";
  };

  const currentTab = getCurrentTab();

  return (
    <>
      {/* Top Navigation Bar */}
      <nav className="sticky top-0 left-0 right-0 bg-gradient-to-r from-[#7a9a65] to-[#6b8856] shadow-md z-50 md:hidden">
        <div className="flex justify-around items-center">
          {TABS.map((tab) => {
            const Icon = tab.icon;
            const isActive = currentTab === tab.id;

            return (
              <button
                key={tab.id}
                onClick={() => setLocation(tab.path)}
                className={cn(
                  "flex-1 flex flex-col items-center justify-center py-4 px-2 transition-all duration-200",
                  isActive
                    ? "text-white bg-[#6b8856] border-b-4 border-white"
                    : "text-white/70 hover:text-white hover:bg-[#6b8856]/50"
                )}
              >
                <Icon size={24} className="mb-1" />
                <span className="text-xs font-bold">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </nav>
      
      {/* Bottom Navigation Bar (kept for desktop compatibility) */}
      <nav className="fixed bottom-0 left-0 right-0 border-t bg-background hidden md:block z-50">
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
    </>
  );
}
