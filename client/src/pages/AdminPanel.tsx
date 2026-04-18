import { Button } from "@/components/ui/button";
import { useAuth } from "@/_core/hooks/useAuth";
import { useLocation } from "wouter";

export default function AdminPanel() {
  const { user } = useAuth();
  const [, setLocation] = useLocation();

  if (!user || user.role !== "admin") {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen">
        <p className="text-muted-foreground">无权限访问</p>
        <Button
          onClick={() => setLocation("/")}
          className="mt-4"
        >
          返回首页
        </Button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-6xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-foreground mb-8">
          管理后台
        </h1>
        <p className="text-muted-foreground">
          管理后台功能即将推出...
        </p>
      </div>
    </div>
  );
}
