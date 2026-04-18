import { useRoute } from "wouter";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useAuth } from "@/_core/hooks/useAuth";
import { getLoginUrl } from "@/const";
import { trpc } from "@/lib/trpc";
import { Loader2, ArrowLeft, Bookmark, Share2 } from "lucide-react";
import { useLocation } from "wouter";

export default function ActivityDetail() {
  const [, params] = useRoute("/activity/:slug");
  const [, setLocation] = useLocation();
  const { user } = useAuth();

  const { data: activity, isLoading } = trpc.activities.getActivityBySlug.useQuery(
    { slug: params?.slug || "" },
    { enabled: !!params?.slug }
  );

  const handleBookmark = () => {
    if (!user) {
      window.location.href = getLoginUrl();
      return;
    }
  };

  const handleShare = () => {
    if (navigator.share && activity) {
      navigator.share({
        title: activity.title,
        text: activity.description || activity.title,
        url: window.location.href,
      });
    }
  };

  const handleRegister = () => {
    if (!user) {
      window.location.href = getLoginUrl();
      return;
    }
  };

  if (isLoading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <Loader2 className="animate-spin text-[#7a9a65]" size={32} />
      </div>
    );
  }

  if (!activity) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen">
        <p className="text-muted-foreground">活动未找到</p>
        <Button
          onClick={() => setLocation("/activities")}
          className="mt-4"
        >
          返回活动
        </Button>
      </div>
    );
  }

  return (
    <div className="with-bottom-nav">
      <div className="max-w-2xl mx-auto">
        <div className="sticky top-0 bg-background border-b z-10 flex items-center gap-3 px-4 py-3">
          <button onClick={() => setLocation("/activities")}>
            <ArrowLeft size={24} />
          </button>
          <h1 className="text-lg font-semibold flex-1 line-clamp-1">
            {activity.title}
          </h1>
        </div>

        <div className="px-4 py-6 space-y-4">
          {activity.videoUrl && (
            <div className="bg-black rounded-lg overflow-hidden mb-4">
              <video
                src={activity.videoUrl}
                controls
                className="w-full"
                style={{ maxHeight: "400px" }}
              />
            </div>
          )}

          <h1 className="text-2xl font-bold text-foreground">
            {activity.title}
          </h1>
          <p className="text-sm text-muted-foreground">
            {activity.speaker} · {activity.videoDuration} 分钟
          </p>
          <p className="text-muted-foreground">{activity.description}</p>

          {activity.transcript && (
            <Card className="p-4 bg-muted">
              <h3 className="font-semibold text-sm mb-2">成稿文本</h3>
              <p className="text-sm text-muted-foreground line-clamp-4">
                {activity.transcript}
              </p>
            </Card>
          )}

          <div className="flex gap-2 pt-4 border-t">
            <Button
              onClick={handleBookmark}
              variant="outline"
              className="flex-1 gap-2"
            >
              <Bookmark size={16} />
              收藏
            </Button>
            <Button
              onClick={handleShare}
              variant="outline"
              className="flex-1 gap-2"
            >
              <Share2 size={16} />
              分享
            </Button>
            <Button
              onClick={handleRegister}
              className="flex-1 bg-[#7a9a65] hover:bg-[#6a8a55]"
            >
              报名
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
