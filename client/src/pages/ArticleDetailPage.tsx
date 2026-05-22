import { useParams, Link } from "wouter";
import { ArrowLeft, Calendar, Clock, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import articlesData from "@/const/articlesData.json";
import { Streamdown } from "streamdown";

export default function ArticleDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const article = articlesData.find((a: any) => a.slug === slug);

  if (!article) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">文章未找到</h1>
          <p className="text-gray-600 mb-6">抱歉，您访问的文章不存在</p>
          <Link href="/learning">
            <Button className="bg-green-600 hover:bg-green-700">
              返回学习中心
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  const relatedArticles = articlesData
    .filter(
      (a: any) =>
        a.category === article.category && a.slug !== article.slug
    )
    .slice(0, 3);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Header */}
      <div className="bg-white border-b sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/learning">
            <Button
              variant="ghost"
              className="text-gray-600 hover:text-gray-900"
            >
              <ArrowLeft className="h-5 w-5 mr-2" />
              返回
            </Button>
          </Link>
          <span className="text-sm font-semibold bg-green-100 text-green-700 px-3 py-1 rounded-full">
            {article.category}
          </span>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Cover Image */}
        <div className="mb-8 rounded-lg overflow-hidden shadow-lg">
          <img
            src={article.cover}
            alt={article.title}
            className="w-full h-96 object-cover"
          />
        </div>

        {/* Title */}
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          {article.title}
        </h1>

        {/* Meta Information */}
        <div className="flex flex-wrap gap-6 mb-8 pb-8 border-b text-gray-600">
          <div className="flex items-center gap-2">
            <User className="h-4 w-4" />
            <span>{article.author}</span>
          </div>
          <div className="flex items-center gap-2">
            <Calendar className="h-4 w-4" />
            <span>{article.date}</span>
          </div>
          <div className="flex items-center gap-2">
            <Clock className="h-4 w-4" />
            <span>{article.readingTime}</span>
          </div>
        </div>

        {/* Tags */}
        <div className="mb-8 flex flex-wrap gap-2">
          {article.tags.map((tag: string) => (
            <span
              key={tag}
              className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm"
            >
              #{tag}
            </span>
          ))}
        </div>

        {/* Article Content */}
        <div className="prose prose-lg max-w-none mb-12">
          <Streamdown>{article.content}</Streamdown>
        </div>

        {/* Related Articles */}
        {relatedArticles.length > 0 && (
          <div className="mt-16 pt-8 border-t">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              相关文章
            </h2>
            <div className="grid gap-6 md:grid-cols-3">
              {relatedArticles.map((relatedArticle: any) => (
                <Link
                  key={relatedArticle.slug}
                  href={`/article/${relatedArticle.slug}`}
                >
                  <a className="group block">
                    <div className="bg-white rounded-lg shadow-sm hover:shadow-lg transition-shadow overflow-hidden">
                      <div className="h-40 overflow-hidden bg-gray-200">
                        <img
                          src={relatedArticle.cover}
                          alt={relatedArticle.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                      <div className="p-4">
                        <h3 className="font-semibold text-gray-900 line-clamp-2 group-hover:text-green-600 transition-colors">
                          {relatedArticle.title}
                        </h3>
                        <p className="text-xs text-gray-500 mt-2">
                          {relatedArticle.date}
                        </p>
                      </div>
                    </div>
                  </a>
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* Back to Learning */}
        <div className="mt-12 text-center">
          <Link href="/learning">
            <Button className="bg-green-600 hover:bg-green-700 text-white px-8">
              返回学习中心
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
