import { Input } from "@/components/ui/input";
import { Loader2, Search, X } from "lucide-react";
import { useState, useMemo } from "react";
import { useLocation } from "wouter";
import HeroSection from "@/components/HeroSection";
import { AIAssistantCard } from "@/components/AIAssistantCard";
import { Card } from "@/components/ui/card";
import articlesData from "@/const/articlesData.json";
import { DEFAULT_ARTICLE_COVER } from "@/const/articleCoverMap";

const CATEGORIES = [
  "获客引流",
  "运营提效",
  "踩坑避雷",
  "项目策划",
  "政策补贴",
  "创业方法",
  "文旅观察",
  "乡村调研",
  "合伙创业",
  "真实案例",
];

export default function Learning() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [, setLocation] = useLocation();
  const [failedImages, setFailedImages] = useState<Set<string>>(new Set());

  const handleArticleClick = (slug: string) => {
    setLocation(`/article/${slug}`);
  };

  const handleClearSearch = () => {
    setSearchQuery("");
  };

  const handleImageError = (slug: string) => {
    setFailedImages((prev) => new Set([...prev, slug]));
  };

  // Get cover image with fallback
  const getCoverImage = (article: any): string => {
    if (failedImages.has(article.slug)) {
      return DEFAULT_ARTICLE_COVER;
    }
    return article.cover || DEFAULT_ARTICLE_COVER;
  };

  // Filter articles based on search and category
  const filteredArticles = useMemo(() => {
    let result = articlesData;

    // Apply search filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        (article: any) =>
          article.title.toLowerCase().includes(query) ||
          article.summary.toLowerCase().includes(query) ||
          article.tags.some((tag: string) =>
            tag.toLowerCase().includes(query)
          )
      );
    }

    // Apply category filter
    if (selectedCategory && selectedCategory !== "全部") {
      result = result.filter((article: any) => article.category === selectedCategory);
    }

    return result;
  }, [searchQuery, selectedCategory]);

  // Get featured articles (first 3)
  const featured = articlesData.slice(0, 3);

  // Get latest articles
  const latest = articlesData.slice(0, 10);

  // Helper function to strip HTML tags and count characters
  const getContentLength = (content: string | undefined): number => {
    if (!content) return 0;
    // Remove markdown and HTML tags
    const plainText = content
      .replace(/[#*`\[\]()!|]/g, "")
      .replace(/<[^>]*>/g, "")
      .replace(/\s+/g, " ")
      .trim();
    return plainText.length;
  };

  const isSearching = searchQuery.length > 0;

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
              搜索结果 ({filteredArticles.length})
            </h2>
            {filteredArticles.length > 0 ? (
              <div className="space-y-3">
                {filteredArticles.map((article: any) => (
                  <Card
                    key={article.slug}
                    onClick={() => handleArticleClick(article.slug)}
                    className="p-4 cursor-pointer hover:shadow-md transition-shadow"
                  >
                    <div className="flex items-start gap-3">
                      <div className="w-16 h-16 bg-gray-200 rounded flex-shrink-0">
                        <img
                          src={getCoverImage(article)}
                          alt={article.title}
                          onError={() => handleImageError(article.slug)}
                          loading="lazy"
                          decoding="async"
                          className="w-full h-full object-cover rounded"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="inline-block px-2 py-1 bg-[#e8f0e0] text-[#5a7a45] text-xs font-medium rounded mb-2">
                          {article.category}
                        </div>
                        <h3 className="font-semibold text-sm text-foreground line-clamp-2">
                          {article.title}
                        </h3>
                        <p className="text-xs text-muted-foreground mt-2">
                          {article.date} · {article.readingTime} · {getContentLength(article.content)}字
                        </p>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            ) : (
              <p className="text-center text-muted-foreground py-8">
                没有找到匹配的文章
              </p>
            )}
          </section>
        )}

        {/* Featured Articles - Large Image Layout */}
        {!isSearching && !selectedCategory && (
          <section>
            <h2 className="text-lg font-semibold mb-4 text-foreground">
              精选推荐
            </h2>
            <div className="space-y-4">
              {featured.map((article: any) => (
                <Card
                  key={article.slug}
                  onClick={() => handleArticleClick(article.slug)}
                  className="overflow-hidden cursor-pointer hover:shadow-lg transition-shadow"
                >
                  {/* Desktop: Left image, right content */}
                  <div className="hidden sm:flex">
                    {/* Image Section */}
                    <div className="w-56 h-40 flex-shrink-0 bg-gray-200">
                      <img
                        src={getCoverImage(article)}
                        alt={article.title}
                        onError={() => handleImageError(article.slug)}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    {/* Content Section */}
                    <div className="flex-1 p-4 flex flex-col justify-center">
                      <div className="inline-block w-fit px-2 py-1 bg-[#e8f0e0] text-[#5a7a45] text-xs font-medium rounded mb-2">
                        {article.category}
                      </div>
                      <h3 className="font-semibold text-base text-foreground line-clamp-2 mb-2">
                        {article.title}
                      </h3>
                      <p className="text-sm text-muted-foreground line-clamp-2 mb-3">
                        {article.summary}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {article.date} · {article.readingTime} · {getContentLength(article.content)}字
                      </p>
                    </div>
                  </div>

                  {/* Mobile: Top image, bottom content */}
                  <div className="sm:hidden">
                    <div className="w-full h-48 bg-gray-200">
                      <img
                        src={getCoverImage(article)}
                        alt={article.title}
                        onError={() => handleImageError(article.slug)}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="p-4">
                      <div className="inline-block px-2 py-1 bg-[#e8f0e0] text-[#5a7a45] text-xs font-medium rounded mb-2">
                        {article.category}
                      </div>
                      <h3 className="font-semibold text-base text-foreground line-clamp-2 mb-2">
                        {article.title}
                      </h3>
                      <p className="text-sm text-muted-foreground line-clamp-2 mb-3">
                        {article.summary}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {article.date} · {article.readingTime} · {getContentLength(article.content)}字
                      </p>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </section>
        )}

        {/* Category Filter */}
        {!isSearching && (
          <section>
            <h2 className="text-lg font-semibold mb-4 text-foreground">
              分类浏览
            </h2>
            <div className="flex flex-wrap gap-2 mb-6">
              {CATEGORIES.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                    selectedCategory === category
                      ? "bg-[#7a9a65] text-white"
                      : "bg-[#e8f0e0] text-[#5a7a45] hover:bg-[#d4e4c8]"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>

            {/* Category Articles */}
            {selectedCategory && (
              <div>
                <h3 className="text-base font-semibold mb-4 text-foreground">
                  {selectedCategory} ({filteredArticles.length})
                </h3>
                {filteredArticles.length > 0 ? (
                  <div className="space-y-3">
                    {filteredArticles.map((article: any) => (
                      <Card
                        key={article.slug}
                        onClick={() => handleArticleClick(article.slug)}
                        className="p-4 cursor-pointer hover:shadow-md transition-shadow"
                      >
                        <div className="flex items-start gap-3">
                          <div className="w-16 h-16 bg-gray-200 rounded flex-shrink-0">
                        <img
                          src={getCoverImage(article)}
                          alt={article.title}
                          onError={() => handleImageError(article.slug)}
                          loading="lazy"
                          decoding="async"
                          className="w-full h-full object-cover rounded"
                        />
                      </div>
                          <div className="flex-1 min-w-0">
                            <div className="inline-block px-2 py-1 bg-[#e8f0e0] text-[#5a7a45] text-xs font-medium rounded mb-2">
                              {article.category}
                            </div>
                            <h3 className="font-semibold text-sm text-foreground line-clamp-2">
                              {article.title}
                            </h3>
                            <p className="text-xs text-muted-foreground mt-2">
                              {article.date} · {article.readingTime} · {getContentLength(article.content)}字
                            </p>
                          </div>
                        </div>
                      </Card>
                    ))}
                  </div>
                ) : (
                  <p className="text-center text-muted-foreground py-8">
                    该分类暂无文章
                  </p>
                )}
              </div>
            )}
          </section>
        )}

        {/* Latest Articles - Same style as Featured */}
        {!isSearching && !selectedCategory && (
          <section>
            <h2 className="text-lg font-semibold mb-4 text-foreground">
              最新动态
            </h2>
            <div className="space-y-4">
              {latest.map((article: any) => (
                <Card
                  key={article.slug}
                  onClick={() => handleArticleClick(article.slug)}
                  className="overflow-hidden cursor-pointer hover:shadow-lg transition-shadow"
                >
                  {/* Desktop: Left image, right content */}
                  <div className="hidden sm:flex">
                    {/* Image Section */}
                    <div className="w-56 h-40 flex-shrink-0 bg-gray-200">
                      <img
                        src={getCoverImage(article)}
                        alt={article.title}
                        onError={() => handleImageError(article.slug)}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    {/* Content Section */}
                    <div className="flex-1 p-4 flex flex-col justify-center">
                      <div className="inline-block w-fit px-2 py-1 bg-[#e8f0e0] text-[#5a7a45] text-xs font-medium rounded mb-2">
                        {article.category}
                      </div>
                      <h3 className="font-semibold text-base text-foreground line-clamp-2 mb-2">
                        {article.title}
                      </h3>
                      <p className="text-sm text-muted-foreground line-clamp-2 mb-3">
                        {article.summary}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {article.date} · {article.readingTime} · {getContentLength(article.content)}字
                      </p>
                    </div>
                  </div>

                  {/* Mobile: Top image, bottom content */}
                  <div className="sm:hidden">
                    <div className="w-full h-48 bg-gray-200">
                      <img
                        src={getCoverImage(article)}
                        alt={article.title}
                        onError={() => handleImageError(article.slug)}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="p-4">
                      <div className="inline-block px-2 py-1 bg-[#e8f0e0] text-[#5a7a45] text-xs font-medium rounded mb-2">
                        {article.category}
                      </div>
                      <h3 className="font-semibold text-base text-foreground line-clamp-2 mb-2">
                        {article.title}
                      </h3>
                      <p className="text-sm text-muted-foreground line-clamp-2 mb-3">
                        {article.summary}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {article.date} · {article.readingTime} · {getContentLength(article.content)}字
                      </p>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
