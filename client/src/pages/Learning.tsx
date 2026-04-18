import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { trpc } from "@/lib/trpc";
import { Loader2 } from "lucide-react";
import { useState } from "react";
import { useLocation } from "wouter";

const CATEGORIES = [
  "获客引流",
  "运营提效",
  "踩坑避雷",
  "项目策划",
  "政策补贴",
];

export default function Learning() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [, setLocation] = useLocation();

  const { data: featured, isLoading: featuredLoading } =
    trpc.learning.getFeaturedArticles.useQuery();
  const { data: latest, isLoading: latestLoading } =
    trpc.learning.getLatestContent.useQuery({ limit: 10 });
  const { data: categoryArticles, isLoading: categoryLoading } =
    trpc.learning.getArticlesByCategory.useQuery(
      { category: selectedCategory || "" },
      { enabled: !!selectedCategory }
    );

  const handleArticleClick = (slug: string) => {
    setLocation(`/article/${slug}`);
  };

  return (
    <div className="with-bottom-nav">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#7a9a65] to-[#a8c090] text-white py-6 px-4">
        <h1 className="text-2xl font-bold">学习</h1>
        <p className="text-sm opacity-90 mt-1">乡村创业知识库</p>
      </div>

      <div className="max-w-2xl mx-auto px-4 py-6 space-y-8">
        {/* Featured Section */}
        <section>
          <h2 className="text-lg font-semibold mb-4 text-foreground">
            精选推荐
          </h2>
          {featuredLoading ? (
            <div className="flex justify-center py-8">
              <Loader2 className="animate-spin text-[#7a9a65]" size={32} />
            </div>
          ) : featured && featured.length > 0 ? (
            <div className="space-y-3">
              {featured.map((article) => (
                <Card
                  key={article.id}
                  onClick={() => handleArticleClick(article.slug)}
                  className="p-4 cursor-pointer hover:shadow-md transition-shadow"
                >
                  <div className="flex items-start gap-3">
                    <div className="flex-1">
                      <div className="inline-block px-2 py-1 bg-[#e8f0e0] text-[#5a7a45] text-xs font-medium rounded mb-2">
                        {article.category}
                      </div>
                      <h3 className="font-semibold text-sm text-foreground line-clamp-2">
                        {article.title}
                      </h3>
                      <p className="text-xs text-muted-foreground mt-2">
                        {article.author} · {article.viewCount} 次阅读
                      </p>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          ) : (
            <p className="text-muted-foreground text-sm">暂无精选内容</p>
          )}
        </section>

        {/* Serialized Book Section */}
        <section>
          <h2 className="text-lg font-semibold mb-4 text-foreground">
            连载书籍
          </h2>
          <Card className="p-4 bg-gradient-to-r from-[#7a9a65] to-[#a8c090] text-white cursor-pointer hover:shadow-md transition-shadow">
            <div className="space-y-2">
              <h3 className="font-semibold">乡村文旅运营长期主义</h3>
              <p className="text-sm opacity-90">创始人连载中 · 每周更新</p>
              <Button
                variant="secondary"
                size="sm"
                className="mt-3 bg-white text-[#7a9a65] hover:bg-gray-100"
              >
                开始阅读
              </Button>
            </div>
          </Card>
        </section>

        {/* Category Tabs */}
        <section>
          <h2 className="text-lg font-semibold mb-4 text-foreground">
            分类文章
          </h2>
          <div className="flex gap-2 mb-4 overflow-x-auto pb-2">
            {CATEGORIES.map((category) => (
              <button
                key={category}
                onClick={() =>
                  setSelectedCategory(
                    selectedCategory === category ? null : category
                  )
                }
                className={`chip whitespace-nowrap transition-all ${
                  selectedCategory === category ? "chip-active" : ""
                }`}
              >
                {category}
              </button>
            ))}
          </div>
          <div className="space-y-3">
            {selectedCategory ? (
              categoryLoading ? (
                <div className="flex justify-center py-8">
                  <Loader2 className="animate-spin text-[#7a9a65]" size={32} />
                </div>
              ) : categoryArticles && categoryArticles.length > 0 ? (
                categoryArticles.map((article) => (
                  <Card
                    key={article.id}
                    onClick={() => handleArticleClick(article.slug)}
                    className="p-4 cursor-pointer hover:shadow-md transition-shadow"
                  >
                    <div className="flex items-start gap-3">
                      <div className="flex-1">
                        <h3 className="font-semibold text-sm text-foreground line-clamp-2">
                          {article.title}
                        </h3>
                        <p className="text-xs text-muted-foreground mt-2">
                          {article.author} · {article.viewCount} 次阅读
                        </p>
                      </div>
                    </div>
                  </Card>
                ))
              ) : (
                <p className="text-muted-foreground text-sm text-center py-4">
                  暂无该分类文章
                </p>
              )
            ) : (
              <p className="text-muted-foreground text-sm text-center py-4">
                选择分类查看文章
              </p>
            )}
          </div>
        </section>

        {/* Latest Updates */}
        <section>
          <h2 className="text-lg font-semibold mb-4 text-foreground">
            最新动态
          </h2>
          {latestLoading ? (
            <div className="flex justify-center py-8">
              <Loader2 className="animate-spin text-[#7a9a65]" size={32} />
            </div>
          ) : latest && latest.length > 0 ? (
            <div className="space-y-3">
              {latest.map((item) => (
                <Card
                  key={item.id}
                  onClick={() => handleArticleClick(item.slug)}
                  className="p-4 cursor-pointer hover:shadow-md transition-shadow"
                >
                  <div className="flex items-start gap-3">
                    <div className="flex-1">
                      <div className="inline-block px-2 py-1 bg-[#e8f0e0] text-[#5a7a45] text-xs font-medium rounded mb-2">
                        {item.category}
                      </div>
                      <h3 className="font-semibold text-sm text-foreground line-clamp-2">
                        {item.title}
                      </h3>
                      <p className="text-xs text-muted-foreground mt-2">
                        {new Date(item.publishedAt || item.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          ) : (
            <p className="text-muted-foreground text-sm">暂无最新内容</p>
          )}
        </section>
      </div>
    </div>
  );
}
