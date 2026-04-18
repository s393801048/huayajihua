import { ExternalLink, BookOpen } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

interface Citation {
  articleId: string;
  title: string;
  slug: string;
  excerpt: string;
}

interface CitationCardProps {
  citation: Citation;
}

export function CitationCard({ citation }: CitationCardProps) {
  const articleUrl = `/learning/${citation.slug}`;

  return (
    <Card className="p-4 bg-gradient-to-r from-green-50 to-emerald-50 border-green-200 hover:shadow-md transition-shadow">
      <div className="flex gap-3">
        <div className="flex-shrink-0 mt-1">
          <BookOpen className="w-5 h-5 text-green-600" />
        </div>
        <div className="flex-1 min-w-0">
          <h4 className="font-semibold text-sm text-gray-900 line-clamp-2 mb-2">
            {citation.title}
          </h4>
          <p className="text-xs text-gray-600 line-clamp-2 mb-3">
            {citation.excerpt}
          </p>
          <Button
            variant="outline"
            size="sm"
            className="text-xs h-8 gap-1.5 border-green-200 hover:bg-green-100 text-green-700"
            onClick={() => window.location.href = articleUrl}
          >
            <span>阅读全文</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </Button>
        </div>
      </div>
    </Card>
  );
}
