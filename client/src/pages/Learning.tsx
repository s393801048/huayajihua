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

  // Helper function to strip HTML tags and count characters
  const getContentLength = (content: string | undefined): number => {
    if (!content) return 0;
    // Remove HTML tags
    const plainText = content.replace(/<[^>]*>/g, "");
    return plainText.length;
  };

  return (
    <div>
      {/* Hero Section */}
      <HeroSection />

      <div className="max-w-2xl mx-auto px-4 py-8 space-y-8 pb-8">
        {/* AI Assistant Card */}
        <AIAssistantCard />

        {/* Search Bar */}
        <div className="relative">
          <Search className="absolute left-3 top-3 text-muted-foreground" size={18} />
          <Input
            placeholder="搜索文章..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 pr-10"
          />
          {searchQuery && (
            <button
              onClick={handleClearSearch}
              className="absolute right-3 top-3 text-muted-foreground hover:text-foreground"
            >
              <X size={18} />
            </button>
          )}
        </div>

        {/* Search Results */}
        {isSearching && (
          <section>
            <h2 className="text-lg font-semibold mb-4 text-foreground">
              搜索结果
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
                        <div className="flex items-center justify-between mb-2">
                          <div className="inline-block bg-[#7a9a65] text-white text-xs px-2 py-1 rounded">
                            {article.category}
                          </div>
                          <span className="text-xs bg-[#e8f0e0] text-[#5a7a45] px-2 py-1 rounded whitespace-nowrap ml-2">
                            {getContentLength(article.content)}字
                          </span>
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
                          <div className="flex items-center justify-between mb-2">
                            <div className="inline-block bg-[#7a9a65] text-white text-xs px-2 py-1 rounded">
                              {article.category}
                            </div>
                            <span className="text-xs bg-[#e8f0e0] text-[#5a7a45] px-2 py-1 rounded whitespace-nowrap ml-2">
                              {getContentLength(article.content)}字
                            </span>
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
                <button
                  onClick={() => setSelectedCategory(null)}
                  className={`px-4 py-2 rounded text-sm font-medium transition-colors ${
                    selectedCategory === null
                      ? "bg-[#7a9a65] text-white hover:bg-[#6b8856]"
                      : "border border-border hover:bg-accent"
                  }`}
                >
                  全部
                </button>
                {CATEGORIES.map((category) => (
                  <button
                    key={category}
                    onClick={() => setSelectedCategory(category)}
                    className={`px-4 py-2 rounded text-sm font-medium transition-colors ${
                      selectedCategory === category
                        ? "bg-[#7a9a65] text-white hover:bg-[#6b8856]"
                        : "border border-border hover:bg-accent"
                    }`}
                  >
                    {category}
                  </button>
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
                            <div className="flex items-center justify-between mb-2">
                              <div className="inline-block bg-[#7a9a65] text-white text-xs px-2 py-1 rounded">
                                {article.category}
                              </div>
                              <span className="text-xs bg-[#e8f0e0] text-[#5a7a45] px-2 py-1 rounded whitespace-nowrap ml-2">
                                {getContentLength(article.content)}字
                              </span>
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
                            <div className="flex items-center justify-between mb-2">
                              <div className="inline-block bg-[#7a9a65] text-white text-xs px-2 py-1 rounded">
                                {article.category}
                              </div>
                              <span className="text-xs bg-[#e8f0e0] text-[#5a7a45] px-2 py-1 rounded whitespace-nowrap ml-2">
                                {getContentLength(article.content)}字
                              </span>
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
