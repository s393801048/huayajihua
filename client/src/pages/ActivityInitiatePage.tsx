import { useState } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { ChevronLeft, Loader2 } from "lucide-react";

const activityTypeOptions = [
  "主理人开放日",
  "项目共创会",
  "案例复盘",
  "资源对接",
  "其他",
];

export default function ActivityInitiatePage() {
  const [, setLocation] = useLocation();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    projectName: "",
    projectLocation: "",
    activityType: "",
    problemToSolve: "",
    currentSituation: "",
    estimatedTime: "",
    additionalInfo: "",
  });

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Validation
    if (
      !formData.name ||
      !formData.phone ||
      !formData.projectName ||
      !formData.projectLocation ||
      !formData.activityType
    ) {
      toast.error("请填写所有必填项");
      return;
    }

    setIsSubmitting(true);

    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000));
      setLocation("/activities/initiate-success");
    } catch (error) {
      console.error("Error submitting initiative:", error);
      toast.error("提交失败，请重试");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <button
            onClick={() => setLocation("/activities")}
            className="flex items-center text-gray-600 hover:text-gray-900"
          >
            <ChevronLeft className="w-5 h-5 mr-2" />
            返回活动列表
          </button>
        </div>
      </div>

      {/* Form Container */}
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="bg-white rounded-lg shadow-md p-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            发起共创活动
          </h1>
          <p className="text-gray-600 mb-8">
            如果你正在经营一个乡村项目，想发起一次主理人开放日、项目共创会、案例复盘或资源对接活动，欢迎告诉我们。我们可以一起设计活动主题、邀请参与者、沉淀内容和共创成果。
          </p>

          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Basic Info */}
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
                  <Label htmlFor="phone">联系方式 *</Label>
                  <Input
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="手机号或微信号"
                    required
                  />
                </div>
              </div>
            </div>

            {/* Project Info */}
            <div className="border-t pt-8">
              <h2 className="text-xl font-bold text-gray-900 mb-6">
                项目信息
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <Label htmlFor="projectName">项目名称 *</Label>
                  <Input
                    id="projectName"
                    name="projectName"
                    value={formData.projectName}
                    onChange={handleInputChange}
                    placeholder="请输入您的项目名称"
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="projectLocation">项目所在地 *</Label>
                  <Input
                    id="projectLocation"
                    name="projectLocation"
                    value={formData.projectLocation}
                    onChange={handleInputChange}
                    placeholder="省份/城市/县区"
                    required
                  />
                </div>
              </div>
            </div>

            {/* Activity Details */}
            <div className="border-t pt-8">
              <h2 className="text-xl font-bold text-gray-900 mb-6">
                活动详情
              </h2>
              <div className="space-y-6">
                <div>
                  <Label htmlFor="activityType">想发起的活动类型 *</Label>
                  <select
                    id="activityType"
                    name="activityType"
                    value={formData.activityType}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                    required
                  >
                    <option value="">请选择活动类型</option>
                    {activityTypeOptions.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <Label htmlFor="problemToSolve">
                    活动想解决的问题
                  </Label>
                  <p className="text-sm text-gray-500 mb-2">
                    请说说通过这次活动，你想解决什么问题或实现什么目标
                  </p>
                  <Textarea
                    id="problemToSolve"
                    name="problemToSolve"
                    value={formData.problemToSolve}
                    onChange={handleInputChange}
                    placeholder="例如：想邀请其他民宿主理人分享运营经验，了解如何处理淡旺季"
                    rows={4}
                  />
                </div>

                <div>
                  <Label htmlFor="currentSituation">
                    项目当前情况
                  </Label>
                  <p className="text-sm text-gray-500 mb-2">
                    简要介绍你的项目现状、运营时间、团队规模等
                  </p>
                  <Textarea
                    id="currentSituation"
                    name="currentSituation"
                    value={formData.currentSituation}
                    onChange={handleInputChange}
                    placeholder="请简要介绍项目情况"
                    rows={4}
                  />
                </div>

                <div>
                  <Label htmlFor="estimatedTime">
                    预计活动时间
                  </Label>
                  <Input
                    id="estimatedTime"
                    name="estimatedTime"
                    type="date"
                    value={formData.estimatedTime}
                    onChange={handleInputChange}
                    placeholder="请选择预计活动时间"
                  />
                </div>

                <div>
                  <Label htmlFor="additionalInfo">
                    其他补充
                  </Label>
                  <p className="text-sm text-gray-500 mb-2">
                    还有其他想告诉我们的吗？例如预期参与人数、特殊需求等
                  </p>
                  <Textarea
                    id="additionalInfo"
                    name="additionalInfo"
                    value={formData.additionalInfo}
                    onChange={handleInputChange}
                    placeholder="请填写其他补充信息"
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
                我们会在收到申请后的3-5个工作日内与你联系，讨论活动的具体方案
              </p>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
