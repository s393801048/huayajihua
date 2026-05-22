import { useRoute } from "wouter";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useAuth } from "@/_core/hooks/useAuth";
import { getLoginUrl } from "@/const";
import { Loader2, ArrowLeft, Bookmark, Share2 } from "lucide-react";
import { useLocation } from "wouter";
import { Streamdown } from "streamdown";
import { useState } from "react";
import { toast } from "sonner";
import articlesData from "@/const/articlesData.json";

// Clean article content by removing duplicate titles and anchors
function cleanArticleContent(content: string, articleTitle: string): string {
  if (!content) return "";

  let cleaned = content;

  // Remove HTML anchors like <a id="article-3"></a>
  cleaned = cleaned.replace(/<a\s+id="article-\d+">\s*<\/a>/g, "");

  // Remove numbered section titles at the start like ## 3. Title
  cleaned = cleaned.replace(/^#+\s*\d+\.\s+[^\n]+\n*/m, "");

  // Remove heading that matches or is very similar to article title
  // This handles both # and ## formats
  const titlePattern = articleTitle
    .replace(/[.*+?^${}()|[\]\\]/g, "\\$&") // Escape special regex chars
    .substring(0, 30); // Use first 30 chars to match similar titles
  
  cleaned = cleaned.replace(
    new RegExp(`^#+\\s*${titlePattern}[^\n]*\\n*`, "m"),
    ""
  );

  // Remove multiple consecutive heading lines at the start
  cleaned = cleaned.replace(/^(#+\s+[^\n]+\n){2,}/m, "");

  // Clean up excessive blank lines at the start
  cleaned = cleaned.replace(/^\n+/, "");

  // Clean up excessive blank lines in general (keep max 2 consecutive)
  cleaned = cleaned.replace(/\n{3,}/g, "\n\n");

  return cleaned.trim();
}

export default function ArticleDetail() {
  const [, params] = useRoute("/article/:slug");
  const [, setLocation] = useLocation();
  const { user } = useAuth();
  const [isBookmarked, setIsBookmarked] = useState(false);

  // Get article from local data
  const article = articlesData.find((a: any) => a.slug === params?.slug);
  const isLoading = false;

  // Get related articles (first 3 excluding current)
  const relatedArticles = articlesData
    .filter((a: any) => a.slug !== params?.slug)
    .slice(0, 3);

  const handleBookmark = () => {
    toast.info("收藏功能开发中");
  };

  const handleShare = () => {
    if (navigator.share && article) {
      navigator.share({
        title: article.title,
        text: article.summary || article.title,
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

  if (!article) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen">
        <p className="text-muted-foreground">文章未找到</p>
        <Button
          onClick={() => setLocation("/learning")}
          className="mt-4"
        >
          返回学习
        </Button>
      </div>
    );
  }

  // Clean the article content
  const cleanedContent = cleanArticleContent(article.content, article.title);

  return (
    <div className="with-bottom-nav">
      <div className="max-w-2xl mx-auto">
        <div className="sticky top-0 bg-background border-b z-10 flex items-center gap-3 px-4 py-3">
          <button onClick={() => setLocation("/learning")}>
            <ArrowLeft size={24} />
          </button>
          <h1 className="text-lg font-semibold flex-1 line-clamp-1">
            {article.title}
          </h1>
        </div>

        <div className="px-4 py-6 space-y-4">
          {article.cover && (
            <img
              src={article.cover}
              alt={article.title}
              className="w-full h-48 object-cover rounded-lg"
            />
          )}

          <div>
            <div className="inline-block px-2 py-1 bg-[#e8f0e0] text-[#5a7a45] text-xs font-medium rounded">
              {article.category}
            </div>
          </div>

          <div>
            <h1 className="text-2xl font-bold text-foreground">
              {article.title}
            </h1>
            <p className="text-sm text-muted-foreground mt-2">
              {article.author} · {article.date}
            </p>
          </div>

          <div
            className="prose prose-sm max-w-none text-foreground"
          >
            {cleanedContent ? (
              <Streamdown>{cleanedContent}</Streamdown>
            ) : (
              <p className="text-muted-foreground">文章内容加载中...</p>
            )}
          </div>

          {/* Actions */}
          <div className="flex gap-2 pt-4 border-t">
            <Button
              onClick={handleBookmark}
              variant="outline"
              className="flex-1 gap-2"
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

          {/* Related Articles */}
          {relatedArticles && relatedArticles.length > 0 && (
            <div className="space-y-4 pt-6 border-t">
              <h2 className="text-lg font-semibold text-foreground">
                相关推荐
              </h2>
              <div className="space-y-3">
                {relatedArticles.map((related: any) => (
                  <Card
                    key={related.slug}
                    onClick={() => setLocation(`/article/${related.slug}`)}
                    className="p-4 cursor-pointer hover:shadow-md transition-shadow"
                  >
                    <div className="flex items-start gap-3">
                      <div className="flex-1">
                        <div className="inline-block px-2 py-1 bg-[#e8f0e0] text-[#5a7a45] text-xs font-medium rounded mb-2">
                          {related.category}
                        </div>
                        <h3 className="font-semibold text-sm text-foreground line-clamp-2">
                          {related.title}
                        </h3>
                        <p className="text-xs text-muted-foreground mt-2">
                          {related.date}
                        </p>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
