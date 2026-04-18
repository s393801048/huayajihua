import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { trpc } from "@/lib/trpc";
import { Loader2 } from "lucide-react";

export default function Activities() {
  const { data: upcoming } = trpc.activities.getUpcomingActivity.useQuery();
  const { data: pastReplays, isLoading: replaysLoading } =
    trpc.activities.getPastEventReplays.useQuery({ limit: 10 });

  return (
    <div className="with-bottom-nav">
      <div className="bg-gradient-to-r from-[#7a9a65] to-[#a8c090] text-white py-6 px-4">
        <h1 className="text-2xl font-bold">活动</h1>
        <p className="text-sm opacity-90 mt-1">社区线下沙龙与在线回放</p>
      </div>

      <div className="max-w-2xl mx-auto px-4 py-6 space-y-8">
        {/* Upcoming Event */}
        {upcoming && (
          <section>
            <h2 className="text-lg font-semibold mb-4 text-foreground">
              下一场活动
            </h2>
            <Card className="p-4 bg-gradient-to-r from-[#7a9a65] to-[#a8c090] text-white">
              <h3 className="font-semibold">{upcoming.title}</h3>
              <p className="text-sm opacity-90 mt-2">{upcoming.description}</p>
              <div className="flex items-center justify-between mt-4">
                <span className="text-sm">
                  已报名 {upcoming.registrationCount} / {upcoming.registrationLimit}
                </span>
                <Button
                  variant="secondary"
                  size="sm"
                  className="bg-white text-[#7a9a65] hover:bg-gray-100"
                >
                  立即报名
                </Button>
              </div>
            </Card>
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
              {pastReplays.map((activity) => (
                <Card
                  key={activity.id}
                  className="p-4 cursor-pointer hover:shadow-md transition-shadow"
                >
                  <div className="flex gap-3">
                    <div className="w-20 h-20 bg-[#e8f0e0] rounded flex items-center justify-center flex-shrink-0">
                      <span className="text-2xl">▶</span>
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-sm text-foreground">
                        {activity.title}
                      </h3>
                      <p className="text-xs text-muted-foreground mt-1">
                        {activity.speaker} · {activity.videoDuration} 分钟
                      </p>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          ) : (
            <p className="text-muted-foreground text-sm">暂无回放内容</p>
          )}
        </section>
      </div>
    </div>
  );
}
