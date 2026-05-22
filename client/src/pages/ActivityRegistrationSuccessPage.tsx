import { useEffect, useState } from "react";
import { useLocation, Link } from "wouter";
import { Button } from "@/components/ui/button";
import { CheckCircle, ArrowRight } from "lucide-react";
import { activitiesMockData } from "@/const/activitiesMockData";

export default function ActivityRegistrationSuccessPage() {
  const [location] = useLocation();
  const [activityName, setActivityName] = useState<string>("");
  const [activityId, setActivityId] = useState<string>("");

  useEffect(() => {
    // Extract activityId from URL
    const params = location.split("/");
    const id = params[3];

    if (id) {
      const activity = activitiesMockData.find((a) => a.id === parseInt(id));
      if (activity) {
        setActivityName(activity.title);
        setActivityId(id);
      }
    }
  }, [location]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-green-100 flex items-center justify-center px-4">
      <div className="max-w-md w-full bg-white rounded-lg shadow-lg p-8 text-center">
        {/* Success Icon */}
        <div className="mb-6 flex justify-center">
          <CheckCircle className="w-16 h-16 text-green-600" />
        </div>

        {/* Title */}
        <h1 className="text-2xl font-bold text-gray-900 mb-2">
          报名已提交
        </h1>

        {/* Message */}
        <p className="text-gray-600 mb-6">
          {activityName ? (
            <>
              感谢你报名参加「<span className="font-semibold">{activityName}</span>」。我们会在活动开始前与你确认参与方式。请留意微信或手机通知。
            </>
          ) : (
            "感谢你的报名！我们会在活动开始前与你确认参与方式。请留意微信或手机通知。"
          )}
        </p>

        {/* Info Box */}
        <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-6 text-left">
          <h3 className="font-semibold text-gray-900 mb-2">接下来会发生什么？</h3>
          <ul className="text-sm text-gray-700 space-y-2">
            <li>✓ 我们会审核你的报名信息</li>
            <li>✓ 通过微信或电话与你确认参与方式</li>
            <li>✓ 在活动前发送详细的参与指南</li>
            <li>✓ 活动结束后分享成果和回顾</li>
          </ul>
        </div>

        {/* Contact Info */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6 text-left">
          <h3 className="font-semibold text-gray-900 mb-2">联系我们</h3>
          <p className="text-sm text-gray-700">
            如有任何问题，欢迎随时联系花芽计划团队
          </p>
          <p className="text-sm text-gray-700 mt-2">
            📧 邮箱：contact@flowerbudplan.com
          </p>
        </div>

        {/* Buttons */}
        <div className="space-y-3">
          {activityId && (
            <Link href={`/activities/${activityId}`}>
              <Button className="w-full bg-green-600 hover:bg-green-700 text-white">
                返回活动详情
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
          )}
          <Link href="/activities">
            <Button variant="outline" className="w-full">
              继续浏览活动
            </Button>
          </Link>
        </div>

        {/* Footer Text */}
        <p className="text-xs text-gray-500 mt-6">
          报名号：{new Date().getTime()}
        </p>
      </div>
    </div>
  );
}
