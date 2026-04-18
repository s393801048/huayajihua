import { useRoute } from "wouter";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useAuth } from "@/_core/hooks/useAuth";
import { getLoginUrl } from "@/const";
import { trpc } from "@/lib/trpc";
import { Loader2, ArrowLeft, Bookmark, Share2, Calendar, MapPin } from "lucide-react";
import { useLocation } from "wouter";
import { useState, useEffect } from "react";
import { toast } from "sonner";

export default function ActivityDetail() {
  const [, params] = useRoute("/activity/:slug");
  const [, setLocation] = useLocation();
  const { user } = useAuth();
  const [isBookmarked, setIsBookmarked] = useState(false);

  const { data: activity, isLoading } = trpc.activities.getActivityBySlug.useQuery(
    { slug: params?.slug || "" },
    { enabled: !!params?.slug }
  );

  const registerMutation = trpc.activities.registerForActivity.useMutation({
    onSuccess: () => {
      toast.success("报名成功！");
    },
    onError: () => {
      toast.error("报名失败，请重试");
    },
  });

  const bookmarkMutation = trpc.bookmarks.addBookmark.useMutation({
    onSuccess: () => {
      setIsBookmarked(true);
      toast.success("已收藏");
    },
  });

  const removeBookmarkMutation = trpc.bookmarks.removeBookmark.useMutation({
    onSuccess: () => {
      setIsBookmarked(false);
      toast.success("已取消收藏");
    },
  });

  const checkBookmarkStatus = trpc.bookmarks.isBookmarked.useQuery(
    { contentType: "activity", contentId: activity?.id || 0 },
    { enabled: !!user && !!activity }
  );

  useEffect(() => {
    if (checkBookmarkStatus.data !== undefined) {
      setIsBookmarked(checkBookmarkStatus.data);
    }
  }, [checkBookmarkStatus.data]);

  const handleRegister = () => {
    if (!user) {
      window.location.href = getLoginUrl();
      return;
    }
    if (!activity) return;
    registerMutation.mutate({ activityId: activity.id });
  };

  const handleBookmark = () => {
    if (!user) {
      window.location.href = getLoginUrl();
      return;
    }
    if (!activity) return;

    if (isBookmarked) {
      removeBookmarkMutation.mutate({
        contentType: "activity",
        contentId: activity.id,
      });
    } else {
      bookmarkMutation.mutate({
        contentType: "activity",
        contentId: activity.id,
      });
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
          {activity.coverImage && (
            <img
              src={activity.coverImage}
              alt={activity.title}
              className="w-full h-48 object-cover rounded-lg"
            />
          )}

          <div>
            <h1 className="text-2xl font-bold text-foreground">
              {activity.title}
            </h1>
            <div className="flex items-center gap-4 mt-3 text-sm text-muted-foreground">
              <div className="flex items-center gap-1">
                <Calendar size={16} />
                {activity.startDate ? new Date(activity.startDate).toLocaleDateString() : '日期待定'}
              </div>
              {activity.location && (
                <div className="flex items-center gap-1">
                  <MapPin size={16} />
                  {activity.location}
                </div>
              )}
            </div>
          </div>

          <Card className="p-4 bg-[#e8f0e0]">
            <div className="text-sm">
                  <p className="text-[#5a7a45] font-medium">
                已有 {activity.registrationCount || 0} 人报名
              </p>
            </div>
          </Card>

          <div className="prose prose-sm max-w-none text-foreground">
            {activity.description}
          </div>

          {activity.videoUrl && (
            <div className="space-y-2">
              <h3 className="font-semibold text-foreground">活动回放</h3>
              <video
                src={activity.videoUrl}
                controls
                className="w-full rounded-lg bg-black"
              />
            </div>
          )}

          {activity.transcript && (
            <div className="space-y-2">
              <h3 className="font-semibold text-foreground">文字稿</h3>
              <Card className="p-4">
                <p className="text-sm text-foreground line-clamp-4">
                  {activity.transcript}
                </p>
              </Card>
            </div>
          )}

          {/* Actions */}
          <div className="flex gap-2 pt-4 border-t">
            <Button
              onClick={handleRegister}
              disabled={registerMutation.isPending}
              className="flex-1 bg-[#7a9a65] hover:bg-[#6a8a55]"
            >
              {registerMutation.isPending ? "报名中..." : "立即报名"}
            </Button>
            <Button
              onClick={handleBookmark}
              variant="outline"
              className="gap-2"
              disabled={bookmarkMutation.isPending || removeBookmarkMutation.isPending}
            >
              <Bookmark size={16} fill={isBookmarked ? "currentColor" : "none"} />
            </Button>
            <Button
              onClick={handleShare}
              variant="outline"
              className="gap-2"
            >
              <Share2 size={16} />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
