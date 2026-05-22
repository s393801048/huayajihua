import { useParams, Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { stewardsMockData } from "@/const/stewardsMockData";
import {
  MapPin,
  Users,
  Home,
  Zap,
  DollarSign,
  Calendar,
  AlertCircle,
  ChevronLeft,
} from "lucide-react";

export default function StewardDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const steward = stewardsMockData.find((s) => s.slug === slug);

  if (!steward) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">项目未找到</h1>
          <Link href="/stewards">
            <Button className="bg-green-600 hover:bg-green-700">返回列表</Button>
          </Link>
        </div>
      </div>
    );
  }

  const statusTags = steward.statusTags ? JSON.parse(steward.statusTags) : [];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header with Back Button */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <Link href="/stewards">
            <Button variant="ghost" className="text-gray-600 hover:text-gray-900">
              <ChevronLeft className="w-5 h-5 mr-2" />
              返回列表
            </Button>
          </Link>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Cover Image */}
        <div className="rounded-lg overflow-hidden mb-8 h-80 bg-gray-200">
          <img
            src={steward.coverImage}
            alt={steward.projectName}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Title Section */}
        <div className="mb-8">
          <div className="flex items-start justify-between mb-4">
            <div>
              <h1 className="text-4xl font-bold text-gray-900 mb-2">
                {steward.projectName}
              </h1>
              <p className="text-lg text-gray-600">{steward.tagline}</p>
            </div>
            <Badge className="bg-green-600 hover:bg-green-700 text-lg px-3 py-1">
              {steward.type}
            </Badge>
          </div>

          {/* Quick Info */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            <div className="bg-white p-4 rounded-lg border border-gray-200">
              <div className="flex items-center text-gray-600 mb-1">
                <MapPin className="w-4 h-4 mr-2" />
                <span className="text-sm">地点</span>
              </div>
              <p className="font-semibold text-gray-900">{steward.location}</p>
            </div>
            <div className="bg-white p-4 rounded-lg border border-gray-200">
              <div className="flex items-center text-gray-600 mb-1">
                <Users className="w-4 h-4 mr-2" />
                <span className="text-sm">驻留周期</span>
              </div>
              <p className="font-semibold text-gray-900">
                {steward.minResidencePeriod}
              </p>
            </div>
            <div className="bg-white p-4 rounded-lg border border-gray-200">
              <div className="flex items-center text-gray-600 mb-1">
                <Home className="w-4 h-4 mr-2" />
                <span className="text-sm">住宿</span>
              </div>
              <p className="font-semibold text-gray-900">
                {steward.providesAccommodation ? "提供" : "需自理"}
              </p>
            </div>
            <div className="bg-white p-4 rounded-lg border border-gray-200">
              <div className="flex items-center text-gray-600 mb-1">
                <Zap className="w-4 h-4 mr-2" />
                <span className="text-sm">资金投入</span>
              </div>
              <p className="font-semibold text-gray-900">
                {steward.requiresCapitalInvestment ? "需投入" : "无需投入"}
              </p>
            </div>
          </div>

          {/* Status Tags */}
          {statusTags.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {statusTags.map((tag: string, index: number) => (
                <Badge key={index} variant="secondary">
                  {tag}
                </Badge>
              ))}
            </div>
          )}
        </div>

        {/* Content Sections */}
        <div className="space-y-8">
          {/* Project Background */}
          <section className="bg-white p-6 rounded-lg border border-gray-200">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">项目背景</h2>
            <p className="text-gray-700 leading-relaxed">
              {steward.projectBackground}
            </p>
          </section>

          {/* Resources */}
          <section className="bg-white p-6 rounded-lg border border-gray-200">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              空间/资源介绍
            </h2>
            <p className="text-gray-700 leading-relaxed">
              {steward.resourcesDescription}
            </p>
          </section>

          {/* Target Audience */}
          <section className="bg-white p-6 rounded-lg border border-gray-200">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              适合什么样的人
            </h2>
            <p className="text-gray-700 leading-relaxed">
              {steward.targetAudience}
            </p>
          </section>

          {/* Responsibilities */}
          <section className="bg-white p-6 rounded-lg border border-gray-200">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              主理人需要做什么
            </h2>
            <p className="text-gray-700 leading-relaxed">
              {steward.stewardResponsibilities}
            </p>
          </section>

          {/* Benefits */}
          <section className="bg-white p-6 rounded-lg border border-gray-200">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              主理人可以获得什么
            </h2>
            <p className="text-gray-700 leading-relaxed">
              {steward.stewardBenefits}
            </p>
          </section>

          {/* Cooperation Mode */}
          <section className="bg-white p-6 rounded-lg border border-gray-200">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">合作方式</h2>
            <p className="text-lg font-semibold text-green-600 mb-2">
              {steward.cooperationMode}
            </p>
            <p className="text-gray-700 leading-relaxed">
              {steward.incomeAndRevenueSharingDetails}
            </p>
          </section>

          {/* Details Grid */}
          <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded-lg border border-gray-200">
              <h3 className="text-lg font-bold text-gray-900 mb-3">
                住宿和餐食
              </h3>
              <p className="text-gray-700">
                {steward.accommodationAndMealDetails}
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg border border-gray-200">
              <h3 className="text-lg font-bold text-gray-900 mb-3">到岗时间</h3>
              <p className="text-gray-700">{steward.arrivalTime}</p>
            </div>
            <div className="bg-white p-6 rounded-lg border border-gray-200">
              <h3 className="text-lg font-bold text-gray-900 mb-3">
                营业时间/开放时间
              </h3>
              <p className="text-gray-700">{steward.operatingHours}</p>
            </div>
            <div className="bg-white p-6 rounded-lg border border-gray-200">
              <h3 className="text-lg font-bold text-gray-900 mb-3">周边环境</h3>
              <p className="text-gray-700">{steward.surroundingEnvironment}</p>
            </div>
          </section>

          {/* Risk Warning */}
          <section className="bg-yellow-50 border-l-4 border-yellow-400 p-6 rounded">
            <div className="flex items-start">
              <AlertCircle className="w-6 h-6 text-yellow-600 mr-4 flex-shrink-0 mt-1" />
              <div>
                <h3 className="text-lg font-bold text-yellow-900 mb-2">
                  风险提示
                </h3>
                <p className="text-yellow-800 leading-relaxed">
                  {steward.riskWarning}
                </p>
              </div>
            </div>
          </section>

          {/* Contact Info */}
          <section className="bg-white p-6 rounded-lg border border-gray-200">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">联系方式</h2>
            <p className="text-gray-700 mb-4">
              提交申请后由花芽计划协助对接项目方。我们会根据你的经历、兴趣和可投入时间，为你匹配合适的乡村项目。
            </p>
          </section>
        </div>

        {/* Inspirational Quote */}
        <div className="bg-green-50 border border-green-200 rounded-lg p-6 my-8">
          <p className="text-gray-800 text-center leading-relaxed">
            "这里不承诺一夜成功，也不包装田园幻想。我们更希望你在真实的乡村经营现场，看到机会，也看到问题。"
          </p>
        </div>
      </div>

      {/* Floating Action Button */}
      <div className="fixed bottom-6 right-6 md:bottom-8 md:right-8">
        <Link href={`/steward-apply/${steward.slug}?projectId=${steward.slug}`}>
          <Button className="bg-green-600 hover:bg-green-700 text-white rounded-full h-14 px-6 shadow-lg">
            申请成为主理人
          </Button>
        </Link>
      </div>
    </div>
  );
}
