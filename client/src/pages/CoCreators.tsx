import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { trpc } from "@/lib/trpc";
import { Loader2 } from "lucide-react";
import { useState } from "react";
import { useLocation } from "wouter";

const INDUSTRIES = [
  "全部",
  "农场",
  "民宿",
  "营地",
  "村咖",
  "非遗手作",
  "策划运营",
  "技术AI",
];

export default function CoCreators() {
  const [selectedIndustry, setSelectedIndustry] = useState("全部");
  const [, setLocation] = useLocation();
  
  const { data: allCoCreators, isLoading: isLoadingAll } = trpc.coCreators.getAll.useQuery();
  const { data: industryCoCreators, isLoading: isLoadingIndustry } = trpc.coCreators.getByIndustry.useQuery(
    { industry: selectedIndustry },
    { enabled: selectedIndustry !== "全部" }
  );
  
  const coCreators = selectedIndustry === "全部" ? allCoCreators : industryCoCreators;
  const isLoading = selectedIndustry === "全部" ? isLoadingAll : isLoadingIndustry;

  const handleCoCreatorClick = (slug: string) => {
    setLocation(`/co-creator/${slug}`);
  };
  
  const handleCoCreatorCardClick = (creator: any) => {
    setLocation(`/co-creator/${creator.slug}`);
  };

  const handleApplyClick = () => {
    setLocation("/co-creator-apply");
  };

  return (
    <div className="with-bottom-nav">
      <div className="bg-gradient-to-r from-[#7a9a65] to-[#a8c090] text-white py-6 px-4">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold">共创者</h1>
          <Button
            onClick={handleApplyClick}
            variant="outline"
            size="sm"
            className="border-white text-white hover:bg-white hover:text-[#7a9a65]"
          >
            + 我也想加入
          </Button>
        </div>
        <p className="text-sm opacity-90 mt-2">
          他们是花芽计划的共创者，愿意把自己的创业经验毫无保留地分享出来
        </p>
      </div>

      <div className="max-w-2xl mx-auto px-4 py-6 space-y-6">
        {/* Industry Filter */}
        <div className="flex gap-2 overflow-x-auto pb-2">
          {INDUSTRIES.map((industry) => (
            <button
              key={industry}
              onClick={() => setSelectedIndustry(industry)}
              className={`chip ${
                selectedIndustry === industry ? "chip-active" : ""
              } whitespace-nowrap`}
            >
              {industry}
            </button>
          ))}
        </div>

        {/* Co-creators List */}
        {isLoading || !coCreators ? (
          <div className="flex justify-center py-8">
            <Loader2 className="animate-spin text-[#7a9a65]" size={32} />
          </div>
        ) : coCreators.length > 0 ? (
          <div className="space-y-4">
            {coCreators && coCreators.map((creator: any) => (
              <Card
                key={creator.id}
                onClick={() => handleCoCreatorCardClick(creator)}
                className="p-4 cursor-pointer hover:shadow-md transition-shadow"
              >
                <div className="space-y-3">
                  {creator.projectPhoto && (
                    <img src={creator.projectPhoto} alt={creator.name} className="w-full h-32 object-cover rounded-lg" />
                  )}
                  <div className="flex gap-3">
                    {creator.avatar && (
                      <img src={creator.avatar} alt={creator.name} className="w-10 h-10 rounded-full flex-shrink-0 object-cover" />
                    )}
                    <div className="flex-1">
                      <h3 className="font-semibold text-sm text-foreground">
                        {creator.name}
                      </h3>
                      <p className="text-xs text-[#7a9a65]">{creator.title}</p>
                      <p className="text-xs text-muted-foreground mt-1 line-clamp-2">
                        {creator.tagline}
                      </p>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        ) : (
          <p className="text-muted-foreground text-sm text-center py-8">
            暂无该行业的共创者
          </p>
        )}
      </div>
    </div>
  );
}
