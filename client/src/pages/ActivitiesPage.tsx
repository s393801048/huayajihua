import { useState, useMemo } from "react";
import { Button } from "@/components/ui/button";
import { ActivityCard } from "@/components/ActivityCard";
import { activitiesMockData, activityTypes, pastActivitiesMockData } from "@/const/activitiesMockData";
import { Link } from "wouter";
import { Sparkles } from "lucide-react";

export default function ActivitiesPage() {
  const [selectedType, setSelectedType] = useState("全部");

  const filteredActivities = useMemo(() => {
    if (selectedType === "全部") {
      return activitiesMockData;
    }
    return activitiesMockData.filter((a) => a.type === selectedType);
  }, [selectedType]);

  const featuredActivities = useMemo(() => {
    return filteredActivities.filter((a) => a.featured).slice(0, 2);
  }, [filteredActivities]);

  const regularActivities = useMemo(() => {
    return filteredActivities.filter((a) => !a.featured);
  }, [filteredActivities]);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header Section */}
      <div className="relative bg-cover bg-center py-20 px-4" style={{
        backgroundImage: 'url("https://d2xsxph8kpxj0f.cloudfront.net/310519663568673975/9nABVum5pb9K3TJzttd8n8/activities-bg-N5mX7xDspchXQfvYwS7iov.webp")',
        backgroundAttachment: 'fixed'
      }}>
        <div className="absolute inset-0 bg-black/35"></div>
        <div className="relative max-w-6xl mx-auto text-white text-center flex flex-col items-center justify-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
            参加活动
          </h1>
          <p className="text-lg md:text-2xl mb-6 leading-relaxed max-w-2xl mx-auto font-light">
            花芽计划的活动，不是把大家聚在一起听道理，而是围绕真实项目一起拆问题、找方法、做连接。
          </p>
          <p className="text-base md:text-lg leading-relaxed max-w-3xl mx-auto opacity-90 font-light">
            我们更关心一场活动结束后，是否留下了可复用的经验、可继续推进的项目，以及愿意继续互相帮助的人。
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Category Filter */}
        <div className="mb-8 bg-[#7a9a65] rounded-lg p-6">
          <h2 className="text-lg font-semibold text-white mb-4">活动类型</h2>
          <div className="flex flex-wrap gap-2">
            {activityTypes.map((type) => (
              <Button
                key={type}
                onClick={() => setSelectedType(type)}
                variant={selectedType === type ? "default" : "outline"}
                className={`${
                  selectedType === type
                    ? "bg-white text-[#7a9a65] hover:bg-gray-100 font-semibold"
                    : "border-white/30 text-white hover:bg-white/10"
                }`}
              >
                {type}
              </Button>
            ))}
          </div>
        </div>

        {/* Featured Activities */}
        {featuredActivities.length > 0 && (
          <div className="mb-12">
            <h2 className="text-lg font-semibold text-gray-900 mb-6 flex items-center">
              <Sparkles className="w-5 h-5 mr-2 text-green-600" />
              推荐活动
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {featuredActivities.map((activity) => (
                <div key={activity.id} className="md:col-span-1">
                  <ActivityCard {...activity} />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Regular Activities */}
        {regularActivities.length > 0 && (
          <div className="mb-12">
            <h2 className="text-lg font-semibold text-gray-900 mb-6">
              {selectedType === "全部" ? "最新活动" : "活动列表"}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {regularActivities.map((activity) => (
                <ActivityCard key={activity.id} {...activity} />
              ))}
            </div>
          </div>
        )}

        {/* No Results */}
        {filteredActivities.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg mb-4">暂无该分类的活动</p>
            <Button
              onClick={() => setSelectedType("全部")}
              variant="outline"
              className="border-green-600 text-green-600 hover:bg-green-50"
            >
              查看所有活动
            </Button>
          </div>
        )}

        {/* Inspirational Quote */}
        <div className="bg-white border-t border-gray-200 py-8 px-4 mt-12 rounded-lg">
          <div className="max-w-3xl mx-auto text-center">
            <p className="text-gray-700 text-lg leading-relaxed mb-4">
              "乡村创业需要现场感。很多问题，只有走进真实空间、见到真实经营者，才会被真正理解。"
            </p>
            <p className="text-gray-600 text-sm">
              这里不制造热闹，也不包装成功故事。我们希望每一次活动，都能让创业者更接近真实。
            </p>
          </div>
        </div>

        {/* Past Activities Section */}
        <div className="mt-16 pt-12 border-t border-gray-200">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">往期活动回顾</h2>
          <p className="text-gray-600 mb-8">
            看看我们之前举办过的活动，以及参与者们的收获和反思
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {pastActivitiesMockData.map((activity) => (
              <div key={activity.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
                {/* Image */}
                <div className="w-full h-40 overflow-hidden bg-gray-200">
                  <img
                    src={activity.image}
                    alt={activity.title}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Content */}
                <div className="p-4">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-2">
                    {activity.title}
                  </h3>
                  <p className="text-sm text-gray-600 mb-3">
                    {activity.date} · {activity.location}
                  </p>
                  <p className="text-sm text-gray-700 mb-3">
                    <span className="font-semibold">成果：</span>
                    {activity.achievements}
                  </p>
                  <p className="text-sm text-gray-600 italic border-l-4 border-green-600 pl-3">
                    "{activity.review}"
                  </p>
                  <p className="text-xs text-gray-500 mt-3">
                    参与人数：{activity.participants} 人
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Co-creation Initiative Section */}
        <div className="mt-16 pt-12 border-t border-gray-200">
          <div className="bg-gradient-to-r from-green-50 to-green-100 rounded-lg p-8 text-center">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              想一起发起一场活动？
            </h2>
            <p className="text-gray-700 mb-6 max-w-2xl mx-auto">
              如果你正在经营一个乡村项目，想发起一次主理人开放日、项目共创会、案例复盘或资源对接活动，欢迎联系花芽计划。我们可以一起设计活动主题、邀请参与者、沉淀内容和共创成果。
            </p>
            <Link href="/activities/initiate">
              <Button className="bg-green-600 hover:bg-green-700 text-white px-8 py-2 h-11">
                发起共创活动
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
