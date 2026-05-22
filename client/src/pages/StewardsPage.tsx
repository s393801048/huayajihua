import { useState, useMemo } from "react";
import { Button } from "@/components/ui/button";
import { StewardCard } from "@/components/StewardCard";
import { stewardsMockData, stewardTypes } from "@/const/stewardsMockData";
import { Sparkles } from "lucide-react";

export default function StewardsPage() {
  const [selectedType, setSelectedType] = useState("全部");

  const filteredStewards = useMemo(() => {
    if (selectedType === "全部") {
      return stewardsMockData;
    }
    return stewardsMockData.filter((s) => s.type === selectedType);
  }, [selectedType]);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header Section */}
      <div className="bg-gradient-to-br from-green-600 to-green-700 text-white py-8 px-4">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-3xl md:text-4xl font-bold mb-2">成为主理人</h1>
          <p className="text-green-100 text-lg mb-4">
            用更轻的方式，进入真实的乡村创业现场
          </p>
          <p className="text-green-50 text-sm leading-relaxed mb-6">
            这里汇集了一批正在招募主理人的乡村项目。它们可能是一家已经建好的民宿、一片正在运营的农场、一个文创小店、一个乡村品牌、一处营地或研学空间。你不需要一开始投入大量资金，而是可以先以主理人、联合运营者、驻地运营者、项目合伙人的方式参与进去，在真实经营中学习、验证和成长。
          </p>
          <Button className="bg-white text-green-600 hover:bg-gray-100 font-semibold">
            <Sparkles className="w-4 h-4 mr-2" />
            申请成为主理人
          </Button>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Category Filter */}
        <div className="mb-8">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">分类筛选</h2>
          <div className="flex flex-wrap gap-2">
            {stewardTypes.map((type) => (
              <Button
                key={type}
                onClick={() => setSelectedType(type)}
                variant={selectedType === type ? "default" : "outline"}
                className={`${
                  selectedType === type
                    ? "bg-green-600 hover:bg-green-700 text-white"
                    : "border-gray-300 text-gray-700 hover:bg-gray-50"
                }`}
              >
                {type}
              </Button>
            ))}
          </div>
        </div>

        {/* Results Count */}
        <div className="mb-6">
          <p className="text-gray-600">
            共找到 <span className="font-semibold text-gray-900">{filteredStewards.length}</span> 个项目
          </p>
        </div>

        {/* Stewards Grid */}
        {filteredStewards.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredStewards.map((steward) => (
              <StewardCard key={steward.id} {...steward} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">暂无该分类的项目</p>
          </div>
        )}
      </div>

      {/* Inspirational Quote */}
      <div className="bg-white border-t border-gray-200 py-8 px-4 mt-12">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-gray-700 text-lg leading-relaxed mb-4">
            "乡村创业不是从重资产投入开始，也可以从一次真实的主理人实践开始。"
          </p>
          <p className="text-gray-600 text-sm">
            成为主理人，不是简单来乡村打工，而是在一个已有基础的项目里，学习经营、参与共创、验证自己的创业能力。
          </p>
        </div>
      </div>
    </div>
  );
}
