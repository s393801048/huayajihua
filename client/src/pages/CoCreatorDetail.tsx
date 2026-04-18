import { useRoute } from "wouter";
import { Button } from "@/components/ui/button";
import { trpc } from "@/lib/trpc";
import { Loader2, ArrowLeft } from "lucide-react";
import { useLocation } from "wouter";

export default function CoCreatorDetail() {
  const [, params] = useRoute("/co-creator/:slug");
  const [, setLocation] = useLocation();

  const { data: coCreator, isLoading } = trpc.coCreators.getBySlug.useQuery(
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

  if (!coCreator) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen">
        <p className="text-muted-foreground">共创者未找到</p>
        <Button
          onClick={() => setLocation("/co-creators")}
          className="mt-4"
        >
          返回共创者
        </Button>
      </div>
    );
  }

  return (
    <div className="with-bottom-nav">
      <div className="max-w-2xl mx-auto">
        <div className="sticky top-0 bg-background border-b z-10 flex items-center gap-3 px-4 py-3">
          <button onClick={() => setLocation("/co-creators")}>
            <ArrowLeft size={24} />
          </button>
          <h1 className="text-lg font-semibold flex-1 line-clamp-1">
            {coCreator.name}
          </h1>
        </div>

        <div className="px-4 py-6 space-y-4">
          <h1 className="text-2xl font-bold text-foreground">
            {coCreator.name}
          </h1>
          <p className="text-[#7a9a65]">{coCreator.title}</p>
          <p className="text-muted-foreground">{coCreator.tagline}</p>
          <div className="prose prose-sm max-w-none text-foreground">
            {coCreator.story}
          </div>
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
