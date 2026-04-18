import { CitationCard } from "./CitationCard";

interface Citation {
  articleId: string;
  title: string;
  slug: string;
  excerpt: string;
}

interface CitationsSectionProps {
  citations: Citation[];
}

export function CitationsSection({ citations }: CitationsSectionProps) {
  if (!citations || citations.length === 0) {
    return null;
  }

  return (
    <div className="mt-6 pt-6 border-t border-gray-200">
      <h3 className="text-sm font-semibold text-gray-900 mb-4 flex items-center gap-2">
        <span className="inline-block w-1 h-4 bg-green-600 rounded-full"></span>
        参考文章 ({citations.length})
      </h3>
      <div className="space-y-3">
        {citations.map((citation) => (
          <CitationCard key={citation.articleId} citation={citation} />
        ))}
      </div>
    </div>
  );
}
