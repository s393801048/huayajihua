import { useState } from "react";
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
import { toast } from "sonner";
import { trpc } from "@/lib/trpc";
import { ChevronLeft, Loader2 } from "lucide-react";

export default function StewardApplicationPage() {
  const { slug } = useParams<{ slug: string }>();
  const [, setLocation] = useLocation();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    wechat: "",
    currentCity: "",
    ageGroup: "",
    desiredProjectType: "",
    specificProjectName: "",
    personalIntroduction: "",
    pastExperience: "",
    skills: [] as string[],
    applicationReason: "",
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
      setLocation("/steward-application-success");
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

    setIsSubmitting(true);

    try {
      // Find steward ID from slug (mock implementation)
      const stewardId = 1; // In real app, fetch from database

      await submitMutation.mutateAsync({
        stewardId,
        ...formData,
      });
    } catch (error) {
      console.error("Error submitting application:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const skillOptions = [
    "运营管理",
    "内容创作",
    "设计",
    "市场营销",
    "财务管理",
    "人力资源",
    "技术开发",
    "摄影",
    "文案写作",
    "社群运营",
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <button
            onClick={() => setLocation("/stewards")}
            className="flex items-center text-gray-600 hover:text-gray-900"
          >
            <ChevronLeft className="w-5 h-5 mr-2" />
            返回列表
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
            请详细填写以下信息，我们会根据您的情况为您匹配合适的项目
          </p>

          <form onSubmit={handleSubmit} className="space-y-8">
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
                  <Label htmlFor="phone">电话 *</Label>
                  <Input
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="请输入您的电话号码"
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="wechat">微信 *</Label>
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
                  <Label htmlFor="currentCity">所在城市 *</Label>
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
                      <SelectItem value="18-25">18-25岁</SelectItem>
                      <SelectItem value="26-35">26-35岁</SelectItem>
                      <SelectItem value="36-45">36-45岁</SelectItem>
                      <SelectItem value="46+">46岁以上</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>

            {/* Section 2: Project Preferences */}
            <div className="border-t pt-8">
              <h2 className="text-xl font-bold text-gray-900 mb-6">
                项目偏好
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <Label htmlFor="desiredProjectType">
                    期望的项目类型 *
                  </Label>
                  <Input
                    id="desiredProjectType"
                    name="desiredProjectType"
                    value={formData.desiredProjectType}
                    onChange={handleInputChange}
                    placeholder="如：民宿、农场、咖啡馆等"
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="specificProjectName">
                    特别感兴趣的项目名称
                  </Label>
                  <Input
                    id="specificProjectName"
                    name="specificProjectName"
                    value={formData.specificProjectName}
                    onChange={handleInputChange}
                    placeholder="可选：如果对某个项目特别感兴趣"
                  />
                </div>
              </div>
            </div>

            {/* Section 3: Personal Background */}
            <div className="border-t pt-8">
              <h2 className="text-xl font-bold text-gray-900 mb-6">
                个人背景
              </h2>
              <div className="space-y-6">
                <div>
                  <Label htmlFor="personalIntroduction">
                    个人介绍（100-500字）
                  </Label>
                  <Textarea
                    id="personalIntroduction"
                    name="personalIntroduction"
                    value={formData.personalIntroduction}
                    onChange={handleInputChange}
                    placeholder="请简要介绍您自己，包括背景、兴趣和为什么想成为主理人"
                    rows={4}
                  />
                </div>

                <div>
                  <Label htmlFor="pastExperience">
                    过往工作经验（可选）
                  </Label>
                  <Textarea
                    id="pastExperience"
                    name="pastExperience"
                    value={formData.pastExperience}
                    onChange={handleInputChange}
                    placeholder="请描述您的工作经历，特别是与运营、管理、创意相关的经验"
                    rows={4}
                  />
                </div>

                <div>
                  <Label>您具备的技能（可多选）</Label>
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

            {/* Section 4: Motivation & Understanding */}
            <div className="border-t pt-8">
              <h2 className="text-xl font-bold text-gray-900 mb-6">
                动机与认知
              </h2>
              <div className="space-y-6">
                <div>
                  <Label htmlFor="applicationReason">
                    为什么想申请成为主理人？
                  </Label>
                  <Textarea
                    id="applicationReason"
                    name="applicationReason"
                    value={formData.applicationReason}
                    onChange={handleInputChange}
                    placeholder="请说明您的动机和期望"
                    rows={4}
                  />
                </div>

                <div>
                  <Label htmlFor="understandingOfRuralEntrepreneurship">
                    您对乡村创业的理解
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

            {/* Section 5: Availability & Conditions */}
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
                      <SelectItem value="1-3个月">1-3个月</SelectItem>
                      <SelectItem value="3-6个月">3-6个月</SelectItem>
                      <SelectItem value="6-12个月">6-12个月</SelectItem>
                      <SelectItem value="12个月以上">12个月以上</SelectItem>
                      <SelectItem value="远程协作">远程协作</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="acceptVillageLife">
                    您能接受乡村生活吗？ *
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
                      <SelectItem value="完全接受">完全接受</SelectItem>
                      <SelectItem value="基本接受">基本接受</SelectItem>
                      <SelectItem value="需要适应">需要适应</SelectItem>
                      <SelectItem value="不太确定">不太确定</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="acceptSubsidyAndRevenueSharingModel">
                    您能接受补贴+分成模式吗？ *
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
                      <SelectItem value="完全接受">完全接受</SelectItem>
                      <SelectItem value="基本接受">基本接受</SelectItem>
                      <SelectItem value="需要商议">需要商议</SelectItem>
                      <SelectItem value="不太确定">不太确定</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="capitalInvestmentWillingness">
                    您愿意投入启动资金吗？ *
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
                      <SelectItem value="不愿意">不愿意</SelectItem>
                      <SelectItem value="可投入少量">可投入少量（1-5万）</SelectItem>
                      <SelectItem value="可投入中等">可投入中等（5-10万）</SelectItem>
                      <SelectItem value="可投入较多">可投入较多（10万以上）</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="needsAccommodation">
                    需要协助安排住宿吗？ *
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
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>

            {/* Section 6: Additional Info */}
            <div className="border-t pt-8">
              <h2 className="text-xl font-bold text-gray-900 mb-6">
                补充信息
              </h2>
              <div className="space-y-6">
                <div>
                  <Label htmlFor="portfolioLinks">
                    作品集或个人链接（可选）
                  </Label>
                  <Input
                    id="portfolioLinks"
                    name="portfolioLinks"
                    value={formData.portfolioLinks}
                    onChange={handleInputChange}
                    placeholder="如：小红书账号、个人网站、作品链接等"
                  />
                </div>

                <div>
                  <Label htmlFor="additionalNotes">
                    其他想说的话（可选）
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
