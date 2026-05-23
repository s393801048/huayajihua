import { useParams, Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { stewardsMockData } from "@/const/stewardsMockData";
import { realStewardProjects } from "@/const/realStewardProjects";
import {
  MapPin,
  Users,
  Home,
  Zap,
  DollarSign,
  Calendar,
  AlertCircle,
  ChevronLeft,
  Image as ImageIcon,
} from "lucide-react";
import { useParams, Link } from "wouter";

export default function StewardDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  // First check real projects, then mock data
  const realProject = realStewardProjects.find((p) => p.slug === slug);
  const mockSteward = stewardsMockData.find((s) => s.slug === slug);
  const steward = realProject || mockSteward;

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

  // Handle both real projects and mock data
  const statusTags = realProject 
    ? [] 
    : steward?.statusTags 
    ? JSON.parse(steward.statusTags) 
    : [];
  
  // Extract array fields from real projects
  const businessTypes = realProject?.businessType || [];
  const operatingStatus = realProject?.operatingStatus || [];
  const spaceCondition = realProject?.spaceCondition || [];
  const surroundings = realProject?.surroundings || [];
  const facilities = realProject?.facilities || [];
  const desiredRoles = realProject?.desiredRoles || [];
  const coreCapabilities = realProject?.coreCapabilities || [];
  const characterRequirements = realProject?.characterRequirements || [];
  const cooperationModes = realProject?.cooperationModes || [];
  const supportProvided = realProject?.supportProvided || [];
  const projectImages = realProject?.projectImages || [];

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
            src={steward?.coverImage || ""}
            alt={steward?.projectName || ""}
            className="w-full h-full object-cover"
            onError={(e) => {
              e.currentTarget.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='300'%3E%3Crect fill='%23e5e7eb' width='400' height='300'/%3E%3Ctext x='50%25' y='50%25' font-size='16' fill='%239ca3af' text-anchor='middle' dy='.3em'%3E图片加载失败%3C/text%3E%3C/svg%3E";
            }}
          />
        </div>
        
        {/* Project Images Gallery */}
        {projectImages.length > 0 && (
          <div className="mb-8">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">项目照片</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {projectImages.map((img, idx) => (
                <div key={idx} className="rounded-lg overflow-hidden bg-gray-200 h-40">
                  <img
                    src={img}
                    alt={`项目照片 ${idx + 1}`}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.currentTarget.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Crect fill='%23e5e7eb' width='200' height='200'/%3E%3C/svg%3E";
                    }}
                  />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Title Section */}
        <div className="mb-8">
          <div className="flex items-start justify-between mb-4">
            <div>
              <h1 className="text-4xl font-bold text-gray-900 mb-2">
                {steward?.projectName || ""}
              </h1>
              <p className="text-lg text-gray-600">
                {realProject?.shortIntro || steward?.tagline || ""}
              </p>
            </div>
            <Badge className="bg-green-600 hover:bg-green-700 text-lg px-3 py-1">
              {realProject?.businessType?.[0] || steward?.type || ""}
            </Badge>
          </div>

          {/* Quick Info */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            <div className="bg-white p-4 rounded-lg border border-gray-200">
              <div className="flex items-center text-gray-600 mb-1">
                <MapPin className="w-4 h-4 mr-2" />
                <span className="text-sm">地点</span>
              </div>
              <p className="font-semibold text-gray-900">{steward?.location || ""}</p>
            </div>
            <div className="bg-white p-4 rounded-lg border border-gray-200">
              <div className="flex items-center text-gray-600 mb-1">
                <Users className="w-4 h-4 mr-2" />
                <span className="text-sm">驻留周期</span>
              </div>
              <p className="font-semibold text-gray-900">
                {realProject?.minTimeInvestment || steward?.minResidencePeriod || "面议"}
              </p>
            </div>
            <div className="bg-white p-4 rounded-lg border border-gray-200">
              <div className="flex items-center text-gray-600 mb-1">
                <Home className="w-4 h-4 mr-2" />
                <span className="text-sm">住宿</span>
              </div>
              <p className="font-semibold text-gray-900">
                {realProject?.needsResidence || (steward?.providesAccommodation ? "提供" : "需自理") || "面议"}
              </p>
            </div>
            <div className="bg-white p-4 rounded-lg border border-gray-200">
              <div className="flex items-center text-gray-600 mb-1">
                <Zap className="w-4 h-4 mr-2" />
                <span className="text-sm">空间规模</span>
              </div>
              <p className="font-semibold text-gray-900">
                {realProject?.spaceScale || "面议"}
              </p>
            </div>
          </div>

          {/* Business Types / Status Tags */}
          {(businessTypes.length > 0 || statusTags.length > 0) && (
            <div className="flex flex-wrap gap-2">
              {businessTypes.map((type: string, index: number) => (
                <Badge key={`biz-${index}`} variant="secondary">
                  {type}
                </Badge>
              ))}
              {statusTags.map((tag: string, index: number) => (
                <Badge key={`status-${index}`} variant="secondary">
                  {tag}
                </Badge>
              ))}
            </div>
          )}
        </div>

        {/* Content Sections */}
        <div className="space-y-8">
          {/* Project Intro */}
          {realProject?.fullIntro && (
            <section className="bg-white p-6 rounded-lg border border-gray-200">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">项目介绍</h2>
              <p className="text-gray-700 leading-relaxed whitespace-pre-wrap">
                {realProject.fullIntro}
              </p>
            </section>
          )}
          
          {/* Space Info for Real Projects */}
          {realProject && (
            <>
              {/* Space Scale & Capacity */}
              <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white p-6 rounded-lg border border-gray-200">
                  <h3 className="text-lg font-bold text-gray-900 mb-3">空间规模</h3>
                  <p className="text-gray-700">{realProject.spaceScale}</p>
                </div>
                <div className="bg-white p-6 rounded-lg border border-gray-200">
                  <h3 className="text-lg font-bold text-gray-900 mb-3">可接待人数</h3>
                  <p className="text-gray-700">{realProject.capacity}</p>
                </div>
              </section>
              
              {/* Operating Status & Condition */}
              <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white p-6 rounded-lg border border-gray-200">
                  <h3 className="text-lg font-bold text-gray-900 mb-3">当前运营状态</h3>
                  <div className="flex flex-wrap gap-2">
                    {operatingStatus.map((status: string, idx: number) => (
                      <Badge key={idx} variant="outline">{status}</Badge>
                    ))}
                  </div>
                </div>
                <div className="bg-white p-6 rounded-lg border border-gray-200">
                  <h3 className="text-lg font-bold text-gray-900 mb-3">空间现状</h3>
                  <div className="flex flex-wrap gap-2">
                    {spaceCondition.map((condition: string, idx: number) => (
                      <Badge key={idx} variant="outline">{condition}</Badge>
                    ))}
                  </div>
                </div>
              </section>
              
              {/* Surroundings & Facilities */}
              <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white p-6 rounded-lg border border-gray-200">
                  <h3 className="text-lg font-bold text-gray-900 mb-3">周边环境与景观</h3>
                  <div className="flex flex-wrap gap-2">
                    {surroundings.map((item: string, idx: number) => (
                      <Badge key={idx} variant="secondary">{item}</Badge>
                    ))}
                  </div>
                </div>
                <div className="bg-white p-6 rounded-lg border border-gray-200">
                  <h3 className="text-lg font-bold text-gray-900 mb-3">硬件设施</h3>
                  <div className="flex flex-wrap gap-2">
                    {facilities.map((facility: string, idx: number) => (
                      <Badge key={idx} variant="secondary">{facility}</Badge>
                    ))}
                  </div>
                </div>
              </section>
              
              {/* Desired Roles */}
              <section className="bg-white p-6 rounded-lg border border-gray-200">
                <h3 className="text-lg font-bold text-gray-900 mb-4">希望对方承担的角色</h3>
                <ul className="space-y-2">
                  {desiredRoles.map((role: string, idx: number) => (
                    <li key={idx} className="text-gray-700 flex items-start">
                      <span className="text-green-600 mr-3">•</span>
                      <span>{role}</span>
                    </li>
                  ))}
                </ul>
              </section>
              
              {/* Core Capabilities */}
              <section className="bg-white p-6 rounded-lg border border-gray-200">
                <h3 className="text-lg font-bold text-gray-900 mb-4">核心能力要求</h3>
                <ul className="space-y-2">
                  {coreCapabilities.map((cap: string, idx: number) => (
                    <li key={idx} className="text-gray-700 flex items-start">
                      <span className="text-green-600 mr-3">•</span>
                      <span>{cap}</span>
                    </li>
                  ))}
                </ul>
              </section>
              
              {/* Character Requirements */}
              <section className="bg-white p-6 rounded-lg border border-gray-200">
                <h3 className="text-lg font-bold text-gray-900 mb-4">性格/态度要求</h3>
                <ul className="space-y-2">
                  {characterRequirements.map((req: string, idx: number) => (
                    <li key={idx} className="text-gray-700 flex items-start">
                      <span className="text-green-600 mr-3">•</span>
                      <span>{req}</span>
                    </li>
                  ))}
                </ul>
              </section>
              
              {/* Residence & Time */}
              <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white p-6 rounded-lg border border-gray-200">
                  <h3 className="text-lg font-bold text-gray-900 mb-3">是否需要在场驻地</h3>
                  <p className="text-gray-700">{realProject.needsResidence}</p>
                </div>
                <div className="bg-white p-6 rounded-lg border border-gray-200">
                  <h3 className="text-lg font-bold text-gray-900 mb-3">最少投入时间</h3>
                  <p className="text-gray-700">{realProject.minTimeInvestment}</p>
                </div>
              </section>
              
              {/* Cooperation Modes */}
              <section className="bg-white p-6 rounded-lg border border-gray-200">
                <h3 className="text-lg font-bold text-gray-900 mb-4">可接受的合作模式</h3>
                <ul className="space-y-2">
                  {cooperationModes.map((mode: string, idx: number) => (
                    <li key={idx} className="text-gray-700 flex items-start">
                      <span className="text-green-600 mr-3">•</span>
                      <span>{mode}</span>
                    </li>
                  ))}
                </ul>
              </section>
              
              {/* Profit Sharing */}
              <section className="bg-white p-6 rounded-lg border border-gray-200">
                <h3 className="text-lg font-bold text-gray-900 mb-3">利润分配</h3>
                <p className="text-gray-700">{realProject.profitSharing}</p>
              </section>
              
              {/* Support Provided */}
              <section className="bg-white p-6 rounded-lg border border-gray-200">
                <h3 className="text-lg font-bold text-gray-900 mb-4">项目方可提供的支持</h3>
                <ul className="space-y-2">
                  {supportProvided.map((support: string, idx: number) => (
                    <li key={idx} className="text-gray-700 flex items-start">
                      <span className="text-green-600 mr-3">•</span>
                      <span>{support}</span>
                    </li>
                  ))}
                </ul>
              </section>
              
              {/* Exit Mechanism */}
              <section className="bg-white p-6 rounded-lg border border-gray-200">
                <h3 className="text-lg font-bold text-gray-900 mb-3">解约/退出机制</h3>
                <p className="text-gray-700">{realProject.exitMechanism}</p>
              </section>
            </>
          )}
          
          {/* Mock Data Sections */}
          {!realProject && steward && (
            <>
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
            </>
          )}

          {/* Contact Info */}
          <section className="bg-white p-6 rounded-lg border border-gray-200">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">联系方式</h2>
            <p className="text-gray-700 mb-4">
              {realProject?.contactNote || "提交申请后由花芽计划协助对接项目方。我们会根据你的经历、兴趣和可投入时间，为你匹配合适的乡村项目。"}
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
