import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useAuth } from "@/_core/hooks/useAuth";
import { getLoginUrl } from "@/const";
import { trpc } from "@/lib/trpc";
import { Loader2, ChevronLeft } from "lucide-react";
import { useLocation } from "wouter";

export default function MyRegistrations() {
  const [, setLocation] = useLocation();
  const { user } = useAuth();
  const { data: registrations, isLoading } =
    trpc.activityRegistrations.getUserRegistrations.useQuery(undefined, {
      enabled: !!user,
    });

  if (!user) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4 px-4">
        <p className="text-muted-foreground">请登录查看我的报名</p>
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
          我的报名
        </span>
      </div>

      <div className="max-w-2xl mx-auto px-4 py-6">
        {isLoading ? (
          <div className="flex justify-center py-8">
            <Loader2 className="animate-spin text-[#7a9a65]" size={32} />
          </div>
        ) : registrations && registrations.length > 0 ? (
          <div className="space-y-3">
            {registrations.map((reg: any) => (
              <Card
                key={reg.id}
                className="p-4 cursor-pointer hover:shadow-md transition-shadow"
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h3 className="font-semibold text-sm text-foreground">
                      {reg.title}
                    </h3>
                    <p className="text-xs text-muted-foreground mt-2">
                      {new Date(reg.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        ) : (
          <div className="text-center py-8">
            <p className="text-muted-foreground">暂无报名记录</p>
          </div>
        )}
      </div>
    </div>
  );
}
