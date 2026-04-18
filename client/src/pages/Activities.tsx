import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { trpc } from "@/lib/trpc";
import { Loader2 } from "lucide-react";
import { useLocation } from "wouter";

const ACTIVITY_IMAGES: Record<string, string> = {
  "rural-tourism-full-process": "https://d2xsxph8kpxj0f.cloudfront.net/310519663568673975/9nABVum5pb9K3TJzttd8n8/activity-rural-tourism-kGg3xC3jW8T82KbgCdD9KX.webp",
  "entrepreneurship-pitfalls": "https://d2xsxph8kpxj0f.cloudfront.net/310519663568673975/9nABVum5pb9K3TJzttd8n8/activity-entrepreneurship-pitfalls-ZdfGJya9xT4Rdf3v47Nz4d.webp",
  "tourism-strategy-methodology": "https://d2xsxph8kpxj0f.cloudfront.net/310519663568673975/9nABVum5pb9K3TJzttd8n8/activity-strategy-methodology-5VNUFoXYaFgEw7u69BCNyx.webp",
  "local-culture-monetization": "https://d2xsxph8kpxj0f.cloudfront.net/310519663568673975/9nABVum5pb9K3TJzttd8n8/activity-culture-monetization-ihi2cNAfFuzQi3U5Nq4NTJ.webp",
  "asset-revitalization": "https://d2xsxph8kpxj0f.cloudfront.net/310519663568673975/9nABVum5pb9K3TJzttd8n8/activity-asset-revitalization-b9PGg5NQvjaGTek2sCDwx7.webp",
  "xiaohongshu-viral-process": "https://d2xsxph8kpxj0f.cloudfront.net/310519663568673975/9nABVum5pb9K3TJzttd8n8/activity-xiaohongshu-XfY7yQG3oVyqWBpMCzdxum.webp",
};

export default function Activities() {
  const [, setLocation] = useLocation();

  const { data: upcoming } = trpc.activities.getUpcomingActivity.useQuery();
  const { data: futureEvents } = trpc.activities.getFutureEventPreviews.useQuery({
    limit: 5,
  });
  const { data: pastReplays, isLoading: replaysLoading } =
    trpc.activities.getPastEventReplays.useQuery({ limit: 10 });

  const handleActivityClick = (slug: string) => {
    setLocation(`/activity/${slug}`);
  };

  return (
    <div>
      {/* Header with Background Image */}
      <div 
        className="relative bg-cover bg-center text-white py-12 px-4"
        style={{
          backgroundImage: 'url(/manus-storage/flower-bud-desktop-bg_9dff4748.png)',
          backgroundAttachment: 'fixed',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-black/50 via-black/40 to-black/50" />
        <div className="relative z-10 max-w-2xl mx-auto">
          <h1 className="text-3xl md:text-4xl font-bold font-serif">活动</h1>
          <p className="text-sm md:text-base opacity-90 mt-2">社区线下沙龙与在线回放</p>
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-4 py-8 space-y-8 pb-8">
        {/* Upcoming Event */}
        {upcoming && (
          <section>
            <h2 className="text-lg font-semibold mb-4 text-foreground font-serif">
              下一场活动
            </h2>
            <Card className="overflow-hidden cursor-pointer hover:shadow-md transition-shadow"
              onClick={() => handleActivityClick(upcoming.slug)}
            >
              {ACTIVITY_IMAGES[upcoming.slug] && (
                <img src={ACTIVITY_IMAGES[upcoming.slug]} alt={upcoming.title} className="w-full h-40 object-cover" />
              )}
              <div className="p-4 bg-gradient-to-r from-[#7a9a65] to-[#a8c090] text-white">
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold text-lg font-serif">{upcoming.title}</h3>
                  <span className="text-xs bg-white/20 px-2 py-1 rounded whitespace-nowrap ml-2">{upcoming.title.length}字</span>
                </div>
                <p className="text-sm opacity-90 mt-2">{upcoming.description}</p>
                <div className="flex items-center justify-between mt-4 pt-4 border-t border-white border-opacity-30">
                  <span className="text-sm">
                    已报名 {upcoming.registrationCount} / {upcoming.registrationLimit}
                  </span>
                  <Button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleActivityClick(upcoming.slug);
                    }}
                    className="bg-white text-[#7a9a65] hover:bg-gray-100"
                  >
                    立即报名
                  </Button>
                </div>
              </div>
            </Card>
          </section>
        )}

        {/* Future Events Preview */}
        {futureEvents && futureEvents.length > 0 && (
          <section>
            <h2 className="text-lg font-semibold mb-4 text-foreground">
              即将推出
            </h2>
            <div className="space-y-3">
              {futureEvents.map((event: any) => {
                const imageUrl = ACTIVITY_IMAGES[event.slug];
                return (
                  <Card
                    key={event.id}
                    onClick={() => handleActivityClick(event.slug)}
                    className="overflow-hidden cursor-pointer hover:shadow-md transition-shadow"
                  >
                    {imageUrl && (
                      <img src={imageUrl} alt={event.title} className="w-full h-32 object-cover" />
                    )}
                    <div className="p-4">
                      <div className="flex items-center justify-between">
                        <h3 className="font-semibold text-sm text-foreground line-clamp-2">
                          {event.title}
                        </h3>
                        <span className="text-xs bg-[#e8f0e0] text-[#5a7a45] px-2 py-1 rounded whitespace-nowrap ml-2">{event.title.length}字</span>
                      </div>
                      <div className="flex items-center justify-between mt-3">
                        <p className="text-xs text-muted-foreground">
                          {new Date(event.scheduledDate).toLocaleDateString()}
                        </p>
                        <span className="text-xs bg-[#e8f0e0] text-[#5a7a45] px-2 py-1 rounded whitespace-nowrap">
                          敬请期待
                        </span>
                      </div>
                    </div>
                  </Card>
                );
              })}
            </div>
          </section>
        )}

        {/* Past Replays */}
        <section>
          <h2 className="text-lg font-semibold mb-4 text-foreground">
            往期回放
          </h2>
          {replaysLoading ? (
            <div className="flex justify-center py-8">
              <Loader2 className="animate-spin text-[#7a9a65]" size={32} />
            </div>
          ) : pastReplays && pastReplays.length > 0 ? (
            <div className="space-y-3">
              {pastReplays.map((activity) => {
                const imageUrl = ACTIVITY_IMAGES[activity.slug];
                return (
                  <Card
                    key={activity.id}
                    onClick={() => handleActivityClick(activity.slug)}
                    className="overflow-hidden cursor-pointer hover:shadow-md transition-shadow"
                  >
                    <div className="flex gap-3">
                      <div className="w-24 h-24 bg-[#e8f0e0] rounded flex items-center justify-center flex-shrink-0 relative overflow-hidden">
                        {imageUrl ? (
                          <img src={imageUrl} alt={activity.title} className="w-full h-full object-cover" />
                        ) : (
                          <span className="text-2xl">▶</span>
                        )}
                      </div>
                      <div className="flex-1 p-3">
                        <div className="flex items-center justify-between">
                          <h3 className="font-semibold text-sm text-foreground line-clamp-2">
                            {activity.title}
                          </h3>
                          <span className="text-xs bg-[#e8f0e0] text-[#5a7a45] px-2 py-1 rounded whitespace-nowrap ml-2">{activity.title.length}字</span>
                        </div>
                        <p className="text-xs text-muted-foreground mt-1">
                          {activity.speaker} · {activity.videoDuration}
                        </p>
                      </div>
                    </div>
                  </Card>
                );
              })}
            </div>
          ) : (
            <p className="text-muted-foreground text-sm">暂无回放内容</p>
          )}
        </section>
      </div>
    </div>
  );
}
