import { useState, useMemo } from "react";
import { Button } from "@/components/ui/button";
import { StewardCard } from "@/components/StewardCard";
import { stewardsMockData, stewardTypes } from "@/const/stewardsMockData";
import { realStewardProjects } from "@/const/realStewardProjects";


export default function StewardsPage() {
  const [selectedType, setSelectedType] = useState("全部");

  const filteredStewards = useMemo(() => {
    // Combine real projects and mock data
    const allStewards = [
      ...realStewardProjects.map((p) => ({
        ...p,
        id: p.id,
        type: p.businessType[0] || "民宿",
      })),
      ...stewardsMockData,
    ];
    
    if (selectedType === "全部") {
      return allStewards;
    }
    return allStewards.filter((s) => s.type === selectedType);
  }, [selectedType]);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header Section with Background Image */}
      <div className="relative bg-cover bg-center py-16 px-4" style={{
        backgroundImage: 'url("https://images.unsplash.com/photo-1511632765486-a01980e01a18?w=1200&h=400&fit=crop")',
        backgroundAttachment: 'fixed'
      }}>
        <div className="absolute inset-0 bg-black/40"></div>
        <div className="relative max-w-6xl mx-auto text-white text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">成为主理人</h1>
          <p className="text-lg md:text-xl mb-4 leading-relaxed max-w-2xl mx-auto">
            用更轻的方式，进入真实的乡村创业现场
          </p>
          <p className="text-sm md:text-base leading-relaxed max-w-3xl mx-auto">
            这里汇集了一批正在招募主理人的乡村项目。它们可能是一家已经建好的民宿、一片正在运营的农场、一个文创小店、一个乡村品牌、一处营地或研学空间。你不需要一开始投入大量资金，而是可以先以主理人、联合运营者、驻地运营者、项目合伙人的方式参与进去，在真实经营中学习、验证和成长。
          </p>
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

        {/* Real Projects Highlight */}
        {selectedType === "全部" && realStewardProjects.length > 0 && (
          <div className="mb-12">
            <div className="flex items-center gap-2 mb-4">
              <h2 className="text-lg font-semibold text-gray-900">🌟 真实项目推荐</h2>
              <span className="text-sm text-green-600 font-medium">优先展示</span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
              {realStewardProjects.map((project) => (
                <StewardCard 
                  key={project.id} 
                  {...project}
                  type={project.businessType[0] || "民宿"}
                />
              ))}
            </div>
            <div className="border-t border-gray-200 pt-8"></div>
          </div>
        )}
        
        {/* Stewards Grid */}
        {filteredStewards.length > 0 ? (
          <div>
            {selectedType === "全部" && realStewardProjects.length > 0 && (
              <h2 className="text-lg font-semibold text-gray-900 mb-4">更多项目</h2>
            )}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredStewards
                .filter((s) => !realStewardProjects.find((p) => p.id === s.id))
                .map((steward) => (
                  <StewardCard key={steward.id} {...steward} />
                ))}
            </div>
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
