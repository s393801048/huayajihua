import { useState, useMemo } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { flowerBudAmbassadors, ambassadorCategories } from "@/const/flowerBudAmbassadors";
import { useLocation } from "wouter";

export default function FlowerBudAmbassadors() {
  const [selectedCategory, setSelectedCategory] = useState("全部");
  const [, setLocation] = useLocation();

  const filteredAmbassadors = useMemo(() => {
    if (selectedCategory === "全部") {
      return flowerBudAmbassadors;
    }
    return flowerBudAmbassadors.filter((a) => a.category === selectedCategory);
  }, [selectedCategory]);

  const handleApplyClick = () => {
    setLocation("/co-creator-apply");
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header Section */}
      <div className="relative bg-cover bg-center py-20 px-4" style={{
        backgroundImage: 'url("https://d2xsxph8kpxj0f.cloudfront.net/310519663568673975/9nABVum5pb9K3TJzttd8n8/flower-bud-ambassadors-bg-jqeU6UJrSjCMGStHBRXwqH.webp")',
        backgroundAttachment: 'fixed'
      }}>
        <div className="absolute inset-0 bg-black/35"></div>
        <div className="relative max-w-4xl mx-auto text-white text-center flex flex-col items-center justify-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">花芽使者</h1>
          <p className="text-lg md:text-xl mb-4 leading-relaxed max-w-2xl mx-auto font-light">
            不是老师，而是正在一线创业、实践和共创的学长学姐
          </p>
          <p className="text-sm md:text-base opacity-90 mb-6 leading-relaxed max-w-3xl mx-auto">
            花芽使者中，既有扎根乡村的一线创业者，也有真实操盘过项目的文旅策划者、青年创业者和AI专家。他们不是站在远处讲道理的人，而是自己就在创业现场、运营现场和工具现场里摸爬滚打的人。
          </p>
          <p className="text-xs md:text-sm opacity-85">
            17位来自不同领域的一线创业者、青年创业者和AI专家，更多花芽使者还在加入中。
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4 py-12">
        {/* Category Filter */}
        <div className="mb-12">
          <div className="flex flex-wrap gap-2">
            {ambassadorCategories.map((category) => (
              <Button
                key={category}
                onClick={() => setSelectedCategory(category)}
                variant={selectedCategory === category ? "default" : "outline"}
                className={`${
                  selectedCategory === category
                    ? "bg-green-600 hover:bg-green-700 text-white"
                    : "border-gray-300 text-gray-700 hover:bg-gray-50"
                }`}
              >
                {category}
              </Button>
            ))}
          </div>
        </div>

        {/* Results Count */}
        <div className="mb-8">
          <p className="text-gray-600">
            共找到 <span className="font-semibold text-gray-900">{filteredAmbassadors.length}</span> 位花芽使者
          </p>
        </div>

        {/* Ambassadors Grid */}
        {filteredAmbassadors.length > 0 ? (
          <div className="space-y-4 md:space-y-6">
            {filteredAmbassadors.map((ambassador) => (
              <Card
                key={ambassador.id}
                className="overflow-hidden hover:shadow-lg transition-shadow duration-300 cursor-pointer"
              >
                {/* Mobile Layout: Image on top */}
                <div className="md:hidden">
                  <div className="h-56 bg-gray-200 overflow-hidden">
                    <img
                      src={ambassador.image}
                      alt={ambassador.name}
                      className="w-full h-full object-cover object-top"
                      onError={(e) => {
                        e.currentTarget.src =
                          "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Crect fill='%23e5e7eb' width='300' height='300'/%3E%3Ctext x='50%25' y='50%25' font-size='14' fill='%239ca3af' text-anchor='middle' dy='.3em'%3E图片加载失败%3C/text%3E%3C/svg%3E";
                      }}
                    />
                  </div>
                  <div className="p-4">
                    <h3 className="text-lg font-bold text-gray-900 mb-1">{ambassador.name}</h3>
                    <p className="text-sm text-green-600 font-medium mb-2">{ambassador.title}</p>
                    <div className="mb-2">
                      <Badge variant="secondary" className="text-xs">
                        {ambassador.category}
                      </Badge>
                    </div>
                    <p className="text-sm text-gray-600 line-clamp-3 leading-relaxed mb-3">
                      {ambassador.bio}
                    </p>
                    {ambassador.tags && ambassador.tags.length > 0 && (
                      <div className="flex flex-wrap gap-1">
                        {ambassador.tags.slice(0, 3).map((tag, idx) => (
                          <span
                            key={idx}
                            className="inline-block text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                {/* Desktop Layout: Image on left, content on right */}
                <div className="hidden md:flex gap-6 p-6">
                  {/* Left: Avatar */}
                  <div className="flex-shrink-0">
                    <div className="w-28 h-28 lg:w-32 lg:h-32 bg-gray-200 rounded-xl overflow-hidden">
                      <img
                        src={ambassador.image}
                        alt={ambassador.name}
                        className="w-full h-full object-cover object-top"
                        onError={(e) => {
                          e.currentTarget.src =
                            "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Crect fill='%23e5e7eb' width='300' height='300'/%3E%3Ctext x='50%25' y='50%25' font-size='12' fill='%239ca3af' text-anchor='middle' dy='.3em'%3E加载失败%3C/text%3E%3C/svg%3E";
                        }}
                      />
                    </div>
                  </div>

                  {/* Right: Content */}
                  <div className="flex-1 min-w-0">
                    <h3 className="text-xl font-bold text-gray-900 mb-1">{ambassador.name}</h3>
                    <p className="text-sm text-green-600 font-medium mb-3">{ambassador.title}</p>

                    {/* Category Badge */}
                    <div className="mb-3">
                      <Badge variant="secondary" className="text-xs">
                        {ambassador.category}
                      </Badge>
                    </div>

                    {/* Bio */}
                    <p className="text-sm text-gray-600 line-clamp-4 leading-relaxed mb-4">
                      {ambassador.bio}
                    </p>

                    {/* Tags */}
                    {ambassador.tags && ambassador.tags.length > 0 && (
                      <div className="flex flex-wrap gap-2">
                        {ambassador.tags.slice(0, 4).map((tag, idx) => (
                          <span
                            key={idx}
                            className="inline-block text-xs bg-gray-100 text-gray-700 px-2.5 py-1 rounded"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </Card>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">暂无该分类的花芽使者</p>
          </div>
        )}
      </div>

      {/* Inspirational Quote */}
      <div className="bg-white border-t border-gray-200 py-12 px-4 mt-12">
        <div className="max-w-3xl mx-auto text-center space-y-4">
          <p className="text-gray-800 text-lg leading-relaxed">
            "花芽使者不是老师，是自己就在创业的学长学姐。"
          </p>
          <p className="text-gray-600 text-sm leading-relaxed">
            他们来自乡村运营、文旅策划、内容获客、农业科技、AI工具和青年社区等不同领域。我们希望把这些真实经验沉淀下来，成为乡村创业者可以共享的开源资源。
          </p>
        </div>
      </div>
    </div>
  );
}
