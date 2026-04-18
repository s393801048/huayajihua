import { useRoute } from "wouter";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useAuth } from "@/_core/hooks/useAuth";
import { getLoginUrl } from "@/const";
import { trpc } from "@/lib/trpc";
import { Loader2, ArrowLeft, Bookmark, Share2 } from "lucide-react";
import { useLocation } from "wouter";
import { useState, useEffect } from "react";
import { toast } from "sonner";

export default function CoCreatorDetail() {
  const [, params] = useRoute("/co-creator/:slug");
  const [, setLocation] = useLocation();
  const { user } = useAuth();
  const [isBookmarked, setIsBookmarked] = useState(false);

  const { data: coCreator, isLoading } =
    trpc.coCreators.getBySlug.useQuery(
      { slug: params?.slug || "" },
      { enabled: !!params?.slug }
    );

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
    { contentType: "coCreator", contentId: coCreator?.id || 0 },
    { enabled: !!user && !!coCreator }
  );

  useEffect(() => {
    if (checkBookmarkStatus.data !== undefined) {
      setIsBookmarked(checkBookmarkStatus.data);
    }
  }, [checkBookmarkStatus.data]);

  const handleBookmark = () => {
    if (!user) {
      window.location.href = getLoginUrl();
      return;
    }
    if (!coCreator) return;

    if (isBookmarked) {
      removeBookmarkMutation.mutate({
        contentType: "coCreator",
        contentId: coCreator.id,
      });
    } else {
      bookmarkMutation.mutate({
        contentType: "coCreator",
        contentId: coCreator.id,
      });
    }
  };

  const handleShare = () => {
    if (navigator.share && coCreator) {
      navigator.share({
        title: coCreator.name,
        text: coCreator.tagline || coCreator.name,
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

  if (!coCreator) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen">
        <p className="text-muted-foreground">共创者不存在</p>
        <Button
          onClick={() => setLocation("/co-creators")}
          className="mt-4"
        >
          返回共创者
        </Button>
      </div>
    );
  }

  return (
    <div className="with-bottom-nav">
      <div className="max-w-2xl mx-auto">
        <div className="sticky top-0 bg-background border-b z-10 flex items-center gap-3 px-4 py-3">
          <button onClick={() => setLocation("/co-creators")}>
            <ArrowLeft size={24} />
          </button>
          <h1 className="text-lg font-semibold flex-1 line-clamp-1">
            {coCreator.name}
          </h1>
        </div>

        <div className="px-4 py-6 space-y-6">
          {/* Profile */}
          <div className="flex gap-4">
            {coCreator.avatar && (
              <img
                src={coCreator.avatar}
                alt={coCreator.name}
                className="w-16 h-16 rounded-full object-cover flex-shrink-0"
              />
            )}
            <div className="flex-1">
              <h1 className="text-2xl font-bold text-foreground">
                {coCreator.name}
              </h1>
              <p className="text-sm text-[#7a9a65] font-medium">
                {coCreator.title}
              </p>
              <p className="text-sm text-muted-foreground mt-1">
                {coCreator.tagline}
              </p>
            </div>
          </div>

          {/* Story Content */}
          <Card className="p-4">
            <div className="prose prose-sm max-w-none text-foreground">
              {coCreator.story}
            </div>
          </Card>

          {/* Industry Tag */}
          <div className="space-y-2">
            <h3 className="font-semibold text-sm">行业领域</h3>
            <span className="inline-block px-3 py-1 bg-[#e8f0e0] text-[#5a7a45] text-xs rounded-full">
              {coCreator.industry}
            </span>
          </div>

          {/* Actions */}
          <div className="flex gap-2 pt-4 border-t">
            <Button
              onClick={handleBookmark}
              variant="outline"
              className="flex-1 gap-2"
              disabled={bookmarkMutation.isPending || removeBookmarkMutation.isPending}
            >
              <Bookmark size={16} fill={isBookmarked ? "currentColor" : "none"} />
              {isBookmarked ? "已收藏" : "收藏"}
            </Button>
            <Button
              onClick={handleShare}
              variant="outline"
              className="flex-1 gap-2"
            >
              <Share2 size={16} />
              分享
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
