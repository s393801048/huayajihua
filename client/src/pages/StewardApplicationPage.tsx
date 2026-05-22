import { useState, useEffect } from "react";
import { useParams, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { toast } from "sonner";
import { trpc } from "@/lib/trpc";
import { stewardsMockData } from "@/const/stewardsMockData";
import { ChevronLeft, Loader2, AlertCircle } from "lucide-react";

export default function StewardApplicationPage() {
  const { slug } = useParams<{ slug: string }>();
  const [, setLocation] = useLocation();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [currentProject, setCurrentProject] = useState<any>(null);
  const [projectNotFound, setProjectNotFound] = useState(false);

  // Find project from mock data
  useEffect(() => {
    if (slug) {
      const project = stewardsMockData.find((p) => p.slug === slug);
      if (project) {
        setCurrentProject(project);
        setProjectNotFound(false);
      } else {
        setProjectNotFound(true);
      }
    }
  }, [slug]);

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    wechat: "",
    currentCity: "",
    ageGroup: "",
    personalIntroduction: "",
    pastExperience: "",
    skills: [] as string[],
    applicationReason: "",
    understandingOfProject: "",
    understandingOfRuralEntrepreneurship: "",
    availableArrivalTime: "",
    residencePeriod: "",
    acceptVillageLife: "",
    acceptSubsidyAndRevenueSharingModel: "",
    capitalInvestmentWillingness: "",
    needsAccommodation: "",
    portfolioLinks: "",
    additionalNotes: "",
  });

  const submitMutation = trpc.stewards.submitApplication.useMutation({
    onSuccess: () => {
      setLocation(`/steward-application-success?projectId=${slug}`);
    },
    onError: (error) => {
      toast.error(error.message || "申请提交失败，请重试");
    },
  });

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSelectChange = (name: string, value: string) => {
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleCheckboxChange = (skill: string, checked: boolean) => {
    setFormData((prev) => ({
      ...prev,
      skills: checked
        ? [...prev.skills, skill]
        : prev.skills.filter((s) => s !== skill),
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Validation
    if (!formData.name || !formData.phone || !formData.wechat) {
      toast.error("请填写姓名、电话和微信");
      return;
    }

    if (!formData.currentCity || !formData.ageGroup) {
      toast.error("请选择所在城市和年龄段");
      return;
    }

    if (!formData.residencePeriod) {
      toast.error("请选择可驻留周期");
      return;
    }

    if (!formData.applicationReason || !formData.understandingOfProject) {
      toast.error("请填写申请理由和对项目的理解");
      return;
    }

    setIsSubmitting(true);

    try {
      await submitMutation.mutateAsync({
        stewardId: currentProject?.id || 1,
        ...formData,
      });
    } catch (error) {
      console.error("Error submitting application:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const skillOptions = [
    "内容运营",
    "短视频",
    "小红书",
    "活动策划",
    "民宿接待",
    "餐饮咖啡",
    "农产品销售",
    "品牌设计",
    "课程开发",
    "社群运营",
    "摄影剪辑",
    "直播带货",
    "空间运营",
    "其他",
  ];

  // Show error if project not found
  if (projectNotFound) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 py-8">
          <div className="bg-white rounded-lg shadow-md p-8 text-center">
            <AlertCircle className="w-16 h-16 text-red-500 mx-auto mb-4" />
            <h1 className="text-2xl font-bold text-gray-900 mb-2">
              项目不存在
            </h1>
            <p className="text-gray-600 mb-6">
              请先选择一个你想申请的主理人项目。
            </p>
            <Button
              onClick={() => setLocation("/stewards")}
              className="bg-green-600 hover:bg-green-700 text-white"
            >
              返回主理人项目列表
            </Button>
          </div>
        </div>
      </div>
    );
  }

  if (!currentProject) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-8 h-8 animate-spin text-green-600 mx-auto mb-2" />
          <p className="text-gray-600">加载中...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <button
            onClick={() => setLocation(`/stewards/${slug}`)}
            className="flex items-center text-gray-600 hover:text-gray-900"
          >
            <ChevronLeft className="w-5 h-5 mr-2" />
            返回项目详情
          </button>
        </div>
      </div>

      {/* Form Container */}
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="bg-white rounded-lg shadow-md p-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            申请成为主理人
          </h1>
          <p className="text-gray-600 mb-8">
            请填写以下信息，帮助我们更好地了解你
          </p>

          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Section 0: Project Info Card */}
            <div className="border-t pt-8">
              <h2 className="text-lg font-bold text-gray-900 mb-4">
                你正在申请
              </h2>
              <p className="text-sm text-gray-600 mb-4">
                请确认以下项目信息无误，再填写你的个人申请资料。
              </p>
              <Card className="border-green-200 bg-green-50">
                <CardContent className="pt-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <p className="text-xs text-gray-500 uppercase tracking-wide mb-1">
                        申请项目
                      </p>
                      <p className="text-lg font-semibold text-gray-900">
                        {currentProject.name}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 uppercase tracking-wide mb-1">
                        项目类型
                      </p>
                      <p className="text-lg font-semibold text-gray-900">
                        {currentProject.type}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 uppercase tracking-wide mb-1">
                        项目地点
                      </p>
                      <p className="text-lg font-semibold text-gray-900">
                        {currentProject.location}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 uppercase tracking-wide mb-1">
                        招募角色
                      </p>
                      <p className="text-lg font-semibold text-gray-900">
                        {currentProject.recruitmentRole}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 uppercase tracking-wide mb-1">
                        合作方式
                      </p>
                      <p className="text-lg font-semibold text-gray-900">
                        {currentProject.cooperationMethod}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 uppercase tracking-wide mb-1">
                        最低驻留周期
                      </p>
                      <p className="text-lg font-semibold text-gray-900">
                        {currentProject.minimumResidencePeriod}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Section 1: Basic Info */}
            <div className="border-t pt-8">
              <h2 className="text-xl font-bold text-gray-900 mb-6">
                基本信息
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <Label htmlFor="name">姓名 *</Label>
                  <Input
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="请输入您的姓名"
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="phone">手机号 *</Label>
                  <Input
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="请输入您的手机号码"
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="wechat">微信号 *</Label>
                  <Input
                    id="wechat"
                    name="wechat"
                    value={formData.wechat}
                    onChange={handleInputChange}
                    placeholder="请输入您的微信号"
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="currentCity">当前所在城市 *</Label>
                  <Input
                    id="currentCity"
                    name="currentCity"
                    value={formData.currentCity}
                    onChange={handleInputChange}
                    placeholder="请输入您所在的城市"
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="ageGroup">年龄段 *</Label>
                  <Select
                    value={formData.ageGroup}
                    onValueChange={(value) =>
                      handleSelectChange("ageGroup", value)
                    }
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="请选择年龄段" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="18-24">18-24岁</SelectItem>
                      <SelectItem value="25-30">25-30岁</SelectItem>
                      <SelectItem value="31-40">31-40岁</SelectItem>
                      <SelectItem value="40+">40岁以上</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>

            {/* Section 2: Personal Background */}
            <div className="border-t pt-8">
              <h2 className="text-xl font-bold text-gray-900 mb-6">
                个人背景
              </h2>
              <div className="space-y-6">
                <div>
                  <Label htmlFor="personalIntroduction">
                    个人介绍 *
                  </Label>
                  <Textarea
                    id="personalIntroduction"
                    name="personalIntroduction"
                    value={formData.personalIntroduction}
                    onChange={handleInputChange}
                    placeholder="请简要介绍您自己，包括背景、兴趣和经历"
                    rows={4}
                    required
                  />
                </div>

                <div>
                  <Label htmlFor="pastExperience">
                    过往经历
                  </Label>
                  <Textarea
                    id="pastExperience"
                    name="pastExperience"
                    value={formData.pastExperience}
                    onChange={handleInputChange}
                    placeholder="可以填写工作经历、创业经历、运营经历、内容创作经历、乡村经历等"
                    rows={4}
                  />
                </div>

                <div>
                  <Label>你擅长的能力（可多选）</Label>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mt-3">
                    {skillOptions.map((skill) => (
                      <div key={skill} className="flex items-center">
                        <Checkbox
                          id={skill}
                          checked={formData.skills.includes(skill)}
                          onCheckedChange={(checked) =>
                            handleCheckboxChange(skill, checked as boolean)
                          }
                        />
                        <label
                          htmlFor={skill}
                          className="ml-2 text-sm cursor-pointer"
                        >
                          {skill}
                        </label>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Section 3: Project-Specific Questions */}
            <div className="border-t pt-8">
              <h2 className="text-xl font-bold text-gray-900 mb-6">
                关于这个项目
              </h2>
              <div className="space-y-6">
                <div>
                  <Label htmlFor="applicationReason">
                    申请理由 *
                  </Label>
                  <p className="text-sm text-gray-500 mb-2">
                    请说说你为什么想申请这个项目。你可以结合项目类型、地点、经营内容、自己的经历和能力来说明。
                  </p>
                  <Textarea
                    id="applicationReason"
                    name="applicationReason"
                    value={formData.applicationReason}
                    onChange={handleInputChange}
                    placeholder="例如：我对民宿运营很感兴趣，之前在酒店工作过3年，很喜欢与人交流..."
                    rows={4}
                    required
                  />
                </div>

                <div>
                  <Label htmlFor="understandingOfProject">
                    你对这个项目的理解 *
                  </Label>
                  <p className="text-sm text-gray-500 mb-2">
                    你可以说说你看到了这个项目的哪些机会、问题或改进空间。比如内容传播、客户体验、活动策划、产品设计、空间运营、社群经营等方面。
                  </p>
                  <Textarea
                    id="understandingOfProject"
                    name="understandingOfProject"
                    value={formData.understandingOfProject}
                    onChange={handleInputChange}
                    placeholder="例如：我觉得这个项目可以通过小红书分享民宿日常来吸引年轻游客..."
                    rows={4}
                    required
                  />
                </div>

                <div>
                  <Label htmlFor="understandingOfRuralEntrepreneurship">
                    你对乡村创业的理解
                  </Label>
                  <Textarea
                    id="understandingOfRuralEntrepreneurship"
                    name="understandingOfRuralEntrepreneurship"
                    value={formData.understandingOfRuralEntrepreneurship}
                    onChange={handleInputChange}
                    placeholder="请分享您对乡村创业的看法和理解"
                    rows={4}
                  />
                </div>
              </div>
            </div>

            {/* Section 4: Availability & Conditions */}
            <div className="border-t pt-8">
              <h2 className="text-xl font-bold text-gray-900 mb-6">
                可用性与条件
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <Label htmlFor="availableArrivalTime">
                    可到岗时间
                  </Label>
                  <Input
                    id="availableArrivalTime"
                    name="availableArrivalTime"
                    type="date"
                    value={formData.availableArrivalTime}
                    onChange={handleInputChange}
                  />
                </div>

                <div>
                  <Label htmlFor="residencePeriod">
                    可驻留周期 *
                  </Label>
                  <Select
                    value={formData.residencePeriod}
                    onValueChange={(value) =>
                      handleSelectChange("residencePeriod", value)
                    }
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="请选择可驻留周期" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="1个月以内">1个月以内</SelectItem>
                      <SelectItem value="1-3个月">1-3个月</SelectItem>
                      <SelectItem value="3-6个月">3-6个月</SelectItem>
                      <SelectItem value="6个月以上">6个月以上</SelectItem>
                      <SelectItem value="可长期">可长期</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="acceptVillageLife">
                    是否接受驻村生活？ *
                  </Label>
                  <Select
                    value={formData.acceptVillageLife}
                    onValueChange={(value) =>
                      handleSelectChange("acceptVillageLife", value)
                    }
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="请选择" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="是">是</SelectItem>
                      <SelectItem value="否">否</SelectItem>
                      <SelectItem value="需要进一步了解">需要进一步了解</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="acceptSubsidyAndRevenueSharingModel">
                    是否接受基础补贴 + 分成模式？ *
                  </Label>
                  <Select
                    value={formData.acceptSubsidyAndRevenueSharingModel}
                    onValueChange={(value) =>
                      handleSelectChange("acceptSubsidyAndRevenueSharingModel", value)
                    }
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="请选择" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="是">是</SelectItem>
                      <SelectItem value="否">否</SelectItem>
                      <SelectItem value="视项目而定">视项目而定</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="capitalInvestmentWillingness">
                    是否有资金投入意愿？ *
                  </Label>
                  <Select
                    value={formData.capitalInvestmentWillingness}
                    onValueChange={(value) =>
                      handleSelectChange("capitalInvestmentWillingness", value)
                    }
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="请选择" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="无投入">无投入</SelectItem>
                      <SelectItem value="可少量投入">可少量投入</SelectItem>
                      <SelectItem value="可作为合伙人投入">可作为合伙人投入</SelectItem>
                      <SelectItem value="需要进一步沟通">需要进一步沟通</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="needsAccommodation">
                    是否需要住宿？ *
                  </Label>
                  <Select
                    value={formData.needsAccommodation}
                    onValueChange={(value) =>
                      handleSelectChange("needsAccommodation", value)
                    }
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="请选择" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="需要">需要</SelectItem>
                      <SelectItem value="不需要">不需要</SelectItem>
                      <SelectItem value="视项目而定">视项目而定</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>

            {/* Section 5: Additional Info */}
            <div className="border-t pt-8">
              <h2 className="text-xl font-bold text-gray-900 mb-6">
                补充信息
              </h2>
              <div className="space-y-6">
                <div>
                  <Label htmlFor="portfolioLinks">
                    作品或账号链接
                  </Label>
                  <p className="text-sm text-gray-500 mb-2">
                    小红书、公众号、视频号、抖音、作品集等
                  </p>
                  <Input
                    id="portfolioLinks"
                    name="portfolioLinks"
                    value={formData.portfolioLinks}
                    onChange={handleInputChange}
                    placeholder="请输入您的作品或账号链接"
                  />
                </div>

                <div>
                  <Label htmlFor="additionalNotes">
                    其他想补充的话
                  </Label>
                  <Textarea
                    id="additionalNotes"
                    name="additionalNotes"
                    value={formData.additionalNotes}
                    onChange={handleInputChange}
                    placeholder="如有其他想补充的信息，请在此填写"
                    rows={4}
                  />
                </div>
              </div>
            </div>

            {/* Submit Button */}
            <div className="border-t pt-8">
              <Button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-green-600 hover:bg-green-700 text-white h-12 text-lg"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                    提交中...
                  </>
                ) : (
                  "提交申请"
                )}
              </Button>
              <p className="text-sm text-gray-500 text-center mt-4">
                提交后，我们会在3-5个工作日内审核您的申请
              </p>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
