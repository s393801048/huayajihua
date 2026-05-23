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
      <div className="bg-gradient-to-r from-[#7a9a65] to-[#a8c090] text-white py-12 px-4">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold mb-2">花芽使者</h1>
          <p className="text-lg opacity-95 mb-4">
            不是老师，而是正在一线创业、实践和共创的学长学姐
          </p>
          <p className="text-sm opacity-90 mb-6 leading-relaxed">
            花芽使者中，既有扎根乡村的一线创业者，也有真实操盘过项目的文旅策划者、青年创业者和AI专家。他们不是站在远处讲道理的人，而是自己就在创业现场、运营现场和工具现场里摸爬滚打的人。
          </p>
          <p className="text-xs opacity-85">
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
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredAmbassadors.map((ambassador) => (
              <Card
                key={ambassador.id}
                className="overflow-hidden hover:shadow-lg transition-shadow duration-300 cursor-pointer"
              >
                {/* Avatar */}
                <div className="h-48 bg-gray-200 overflow-hidden">
                  <img
                    src={ambassador.image}
                    alt={ambassador.name}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.currentTarget.src =
                        "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Crect fill='%23e5e7eb' width='300' height='300'/%3E%3Ctext x='50%25' y='50%25' font-size='14' fill='%239ca3af' text-anchor='middle' dy='.3em'%3E图片加载失败%3C/text%3E%3C/svg%3E";
                    }}
                  />
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-lg font-bold text-gray-900 mb-1">{ambassador.name}</h3>
                  <p className="text-sm text-green-600 font-medium mb-3">{ambassador.title}</p>

                  {/* Category Badge */}
                  <div className="mb-3">
                    <Badge variant="secondary" className="text-xs">
                      {ambassador.category}
                    </Badge>
                  </div>

                  {/* Bio */}
                  <p className="text-sm text-gray-600 line-clamp-3 leading-relaxed mb-4">
                    {ambassador.bio}
                  </p>

                  {/* Tags */}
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
