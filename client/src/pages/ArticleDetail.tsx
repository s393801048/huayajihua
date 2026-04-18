import { useRoute } from "wouter";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { trpc } from "@/lib/trpc";
import { Loader2, ArrowLeft } from "lucide-react";
import { useLocation } from "wouter";

export default function ArticleDetail() {
  const [, params] = useRoute("/article/:slug");
  const [, setLocation] = useLocation();

  const { data: article, isLoading } = trpc.learning.getArticleBySlug.useQuery(
    { slug: params?.slug || "" },
    { enabled: !!params?.slug }
  );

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

  return (
    <div className="with-bottom-nav">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="sticky top-0 bg-background border-b z-10 flex items-center gap-3 px-4 py-3">
          <button onClick={() => setLocation("/learning")}>
            <ArrowLeft size={24} />
          </button>
          <h1 className="text-lg font-semibold flex-1 line-clamp-1">
            {article.title}
          </h1>
        </div>

        {/* Content */}
        <div className="px-4 py-6 space-y-4">
          {article.coverImage && (
            <img
              src={article.coverImage}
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
              {article.author} · {new Date(article.publishedAt || article.createdAt).toLocaleDateString()}
            </p>
          </div>

          <div
            className="prose prose-sm max-w-none text-foreground"
            dangerouslySetInnerHTML={{ __html: article.content }}
          />

          {/* Actions */}
          <div className="flex gap-2 pt-4 border-t">
            <Button variant="outline" className="flex-1">
              ⭐ 收藏
            </Button>
            <Button variant="outline" className="flex-1">
              分享
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
