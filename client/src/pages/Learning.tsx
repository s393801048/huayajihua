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
  // Add padding-top on mobile to account for sticky navigation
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
      <div className="bg-gradient-to-r from-[#7a9a65] to-[#a8c090] text-white py-6 px-4 md:mt-0 mt-20">
        <h1 className="text-2xl font-bold">学习</h1>
        <p className="text-sm opacity-90 mt-1">乡村创业知识库</p>
      </div>

      <div className="max-w-2xl mx-auto px-4 py-6 space-y-8 pb-24 md:pb-8">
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
                      <div className="inline-block bg-[#7a9a65] text-white text-xs px-2 py-1 rounded mb-2">
                        {article.category}
                      </div>
                      <h3 className="font-semibold text-foreground line-clamp-2">
                        {article.title}
                      </h3>
                      <p className="text-xs text-muted-foreground mt-1">
                        {new Date(article.createdAt).toLocaleDateString("zh-CN")}
                      </p>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          ) : (
            <p className="text-muted-foreground text-center py-8">
              暂无精选文章
            </p>
          )}
        </section>

        {/* Category Filter */}
        <section>
          <h2 className="text-lg font-semibold mb-4 text-foreground">
            分类浏览
          </h2>
          <div className="flex flex-wrap gap-2">
            <Button
              onClick={() => setSelectedCategory(null)}
              variant={selectedCategory === null ? "default" : "outline"}
              className={selectedCategory === null ? "bg-[#7a9a65] hover:bg-[#6b8856]" : ""}
            >
              全部
            </Button>
            {CATEGORIES.map((category) => (
              <Button
                key={category}
                onClick={() => setSelectedCategory(category)}
                variant={selectedCategory === category ? "default" : "outline"}
                className={selectedCategory === category ? "bg-[#7a9a65] hover:bg-[#6b8856]" : ""}
              >
                {category}
              </Button>
            ))}
          </div>
        </section>

        {/* Category Articles */}
        {selectedCategory && (
          <section>
            <h2 className="text-lg font-semibold mb-4 text-foreground">
              {selectedCategory} 文章
            </h2>
            {categoryLoading ? (
              <div className="flex justify-center py-8">
                <Loader2 className="animate-spin text-[#7a9a65]" size={32} />
              </div>
            ) : categoryArticles && categoryArticles.length > 0 ? (
              <div className="space-y-3">
                {categoryArticles.map((article) => (
                  <Card
                    key={article.id}
                    onClick={() => handleArticleClick(article.slug)}
                    className="p-4 cursor-pointer hover:shadow-md transition-shadow"
                  >
                    <div className="flex items-start gap-3">
                      <div className="flex-1">
                        <div className="inline-block bg-[#7a9a65] text-white text-xs px-2 py-1 rounded mb-2">
                          {article.category}
                        </div>
                        <h3 className="font-semibold text-foreground line-clamp-2">
                          {article.title}
                        </h3>
                        <p className="text-xs text-muted-foreground mt-1">
                          {new Date(article.createdAt).toLocaleDateString("zh-CN")}
                        </p>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            ) : (
              <p className="text-muted-foreground text-center py-8">
                该分类暂无文章
              </p>
            )}
          </section>
        )}

        {/* Latest Content */}
        {!selectedCategory && (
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
                {latest.map((article) => (
                  <Card
                    key={article.id}
                    onClick={() => handleArticleClick(article.slug)}
                    className="p-4 cursor-pointer hover:shadow-md transition-shadow"
                  >
                    <div className="flex items-start gap-3">
                      <div className="flex-1">
                        <div className="inline-block bg-[#7a9a65] text-white text-xs px-2 py-1 rounded mb-2">
                          {article.category}
                        </div>
                        <h3 className="font-semibold text-foreground line-clamp-2">
                          {article.title}
                        </h3>
                        <p className="text-xs text-muted-foreground mt-1">
                          {new Date(article.createdAt).toLocaleDateString("zh-CN")}
                        </p>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            ) : (
              <p className="text-muted-foreground text-center py-8">
                暂无最新内容
              </p>
            )}
          </section>
        )}
      </div>
    </div>
  );
}
