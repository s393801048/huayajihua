import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { trpc } from "@/lib/trpc";
import { Loader2, Search, X } from "lucide-react";
import { useState, useCallback, useMemo } from "react";
import { useLocation } from "wouter";
import HeroSection from "@/components/HeroSection";
import { AIAssistantCard } from "@/components/AIAssistantCard";

const CATEGORIES = [
  "获客引流",
  "运营提效",
  "踩坑避雷",
  "项目策划",
  "政策补贴",
];

export default function Learning() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [, setLocation] = useLocation();

  const { data: featured, isLoading: featuredLoading } =
    trpc.learning.getFeaturedArticles.useQuery();
  const { data: latest, isLoading: latestLoading } =
    trpc.learning.getLatestContent.useQuery({ limit: 10 });
  const { data: categoryArticles, isLoading: categoryLoading } =
    trpc.learning.getArticlesByCategory.useQuery(
      { category: selectedCategory || "" },
      { enabled: !!selectedCategory && !searchQuery }
    );
  const { data: searchResults, isLoading: searchLoading } =
    trpc.learning.searchArticles.useQuery(
      { query: searchQuery, limit: 20 },
      { enabled: !!searchQuery }
    );

  const handleArticleClick = (slug: string) => {
    setLocation(`/article/${slug}`);
  };

  const handleClearSearch = () => {
    setSearchQuery("");
  };

  // Determine what to display
  const isSearching = searchQuery.length > 0;
  const displayArticles = isSearching ? searchResults : categoryArticles;
  const isLoading = isSearching ? searchLoading : categoryLoading;

  return (
    <div>
      {/* Hero Section */}
      <HeroSection />

      {/* Header */}
      <div className="bg-gradient-to-r from-[#7a9a65] to-[#a8c090] text-white py-4 sm:py-6 px-3 sm:px-4">
        <h1 className="text-xl sm:text-2xl font-bold font-serif">学习</h1>
        <p className="text-xs sm:text-sm opacity-90 mt-1">乡村创业知识库</p>
      </div>

      <div className="max-w-2xl mx-auto px-3 sm:px-4 py-4 sm:py-6 space-y-6 sm:space-y-8 pb-8">
        {/* AI Assistant Card */}
        <AIAssistantCard />

        {/* Search Bar */}
        <section className="sticky top-0 bg-background z-30 -mx-3 sm:-mx-4 px-3 sm:px-4 py-3 sm:py-4 border-b">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" size={18} />
            <Input
              type="text"
              placeholder="搜索文章标题或关键词..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 pr-10 py-2 sm:py-3 text-sm sm:text-base rounded-lg border border-[#7a9a65]/20 focus:border-[#7a9a65] focus:ring-[#7a9a65]/20"
            />
            {searchQuery && (
              <button
                onClick={handleClearSearch}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground hover:text-foreground"
              >
                <X size={18} />
              </button>
            )}
          </div>
          {/* Search Results Count */}
          {isSearching && searchResults && (
            <div className="text-xs sm:text-sm text-muted-foreground mt-2">
              找到 {searchResults.length} 篇相关文章
            </div>
          )}
        </section>

        {/* Search Results */}
        {isSearching && (
          <section>
            <h2 className="text-lg font-semibold mb-4 text-foreground">
              搜索结果 ({searchResults?.length || 0})
            </h2>
            {searchLoading ? (
              <div className="flex justify-center py-8">
                <Loader2 className="animate-spin text-[#7a9a65]" size={32} />
              </div>
            ) : searchResults && searchResults.length > 0 ? (
              <div className="space-y-3">
                {searchResults.map((article) => (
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
                未找到匹配的文章
              </p>
            )}
          </section>
        )}

        {/* Featured Section */}
        {!isSearching && (
          <>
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
          </>
        )}
      </div>
    </div>
  );
}
