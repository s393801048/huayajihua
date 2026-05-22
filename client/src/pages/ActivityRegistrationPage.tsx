import { useState, useEffect } from "react";
import { useParams, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { toast } from "sonner";
import { activitiesMockData } from "@/const/activitiesMockData";
import { ChevronLeft, Loader2, AlertCircle } from "lucide-react";

export default function ActivityRegistrationPage() {
  const { id } = useParams<{ id: string }>();
  const [, setLocation] = useLocation();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [currentActivity, setCurrentActivity] = useState<any>(null);
  const [activityNotFound, setActivityNotFound] = useState(false);

  useEffect(() => {
    if (id) {
      const activity = activitiesMockData.find((a) => a.id === parseInt(id));
      if (activity) {
        setCurrentActivity(activity);
        setActivityNotFound(false);
      } else {
        setActivityNotFound(true);
      }
    }
  }, [id]);

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    wechat: "",
    email: "",
    currentCity: "",
    background: "",
    expectations: "",
  });

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Validation
    if (!formData.name || !formData.phone || !formData.wechat) {
      toast.error("请填写姓名、电话和微信");
      return;
    }

    if (!formData.currentCity) {
      toast.error("请填写所在城市");
      return;
    }

    setIsSubmitting(true);

    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000));
      setLocation(`/activities/${id}/registration-success`);
    } catch (error) {
      console.error("Error submitting registration:", error);
      toast.error("报名提交失败，请重试");
    } finally {
      setIsSubmitting(false);
    }
  };

  // Show error if activity not found
  if (activityNotFound) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 py-8">
          <div className="bg-white rounded-lg shadow-md p-8 text-center">
            <AlertCircle className="w-16 h-16 text-red-500 mx-auto mb-4" />
            <h1 className="text-2xl font-bold text-gray-900 mb-2">
              活动不存在
            </h1>
            <p className="text-gray-600 mb-6">
              请先选择一个你想报名的活动。
            </p>
            <Button
              onClick={() => setLocation("/activities")}
              className="bg-green-600 hover:bg-green-700 text-white"
            >
              返回活动列表
            </Button>
          </div>
        </div>
      </div>
    );
  }

  if (!currentActivity) {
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
            onClick={() => setLocation(`/activities/${id}`)}
            className="flex items-center text-gray-600 hover:text-gray-900"
          >
            <ChevronLeft className="w-5 h-5 mr-2" />
            返回活动详情
          </button>
        </div>
      </div>

      {/* Form Container */}
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="bg-white rounded-lg shadow-md p-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            报名参加活动
          </h1>
          <p className="text-gray-600 mb-8">
            请填写以下信息完成报名
          </p>

          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Activity Info Card */}
            <div className="border-t pt-8">
              <h2 className="text-lg font-bold text-gray-900 mb-4">
                你正在报名
              </h2>
              <Card className="border-green-200 bg-green-50">
                <CardContent className="pt-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <p className="text-xs text-gray-500 uppercase tracking-wide mb-1">
                        活动名称
                      </p>
                      <p className="text-lg font-semibold text-gray-900">
                        {currentActivity.title}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 uppercase tracking-wide mb-1">
                        活动类型
                      </p>
                      <p className="text-lg font-semibold text-gray-900">
                        {currentActivity.type}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 uppercase tracking-wide mb-1">
                        活动时间
                      </p>
                      <p className="text-lg font-semibold text-gray-900">
                        {new Date(currentActivity.startDate).toLocaleDateString("zh-CN")}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 uppercase tracking-wide mb-1">
                        活动地点
                      </p>
                      <p className="text-lg font-semibold text-gray-900">
                        {currentActivity.location}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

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
                  <Label htmlFor="email">邮箱</Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="请输入您的邮箱（可选）"
                  />
                </div>
                <div className="md:col-span-2">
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
              </div>
            </div>

            {/* Background */}
            <div className="border-t pt-8">
              <h2 className="text-xl font-bold text-gray-900 mb-6">
                个人背景
              </h2>
              <div className="space-y-6">
                <div>
                  <Label htmlFor="background">
                    你的背景和经历
                  </Label>
                  <p className="text-sm text-gray-500 mb-2">
                    可以简要介绍你的工作经历、创业经历、或与这次活动相关的经验
                  </p>
                  <Textarea
                    id="background"
                    name="background"
                    value={formData.background}
                    onChange={handleInputChange}
                    placeholder="请简要介绍您的背景和经历"
                    rows={4}
                  />
                </div>

                <div>
                  <Label htmlFor="expectations">
                    你对这次活动的期待
                  </Label>
                  <p className="text-sm text-gray-500 mb-2">
                    请说说你为什么想参加这次活动，希望从中获得什么
                  </p>
                  <Textarea
                    id="expectations"
                    name="expectations"
                    value={formData.expectations}
                    onChange={handleInputChange}
                    placeholder="请说说你的期待"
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
                  "提交报名"
                )}
              </Button>
              <p className="text-sm text-gray-500 text-center mt-4">
                提交后，我们会在1-2个工作日内审核您的报名
              </p>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
