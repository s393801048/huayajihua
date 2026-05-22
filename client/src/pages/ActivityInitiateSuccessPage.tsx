import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { CheckCircle, ArrowRight } from "lucide-react";

export default function ActivityInitiateSuccessPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-green-100 flex items-center justify-center px-4">
      <div className="max-w-md w-full bg-white rounded-lg shadow-lg p-8 text-center">
        {/* Success Icon */}
        <div className="mb-6 flex justify-center">
          <CheckCircle className="w-16 h-16 text-green-600" />
        </div>

        {/* Title */}
        <h1 className="text-2xl font-bold text-gray-900 mb-2">
          申请已提交
        </h1>

        {/* Message */}
        <p className="text-gray-600 mb-6">
          感谢你提交了共创活动的申请！我们会在3-5个工作日内与你联系，讨论活动的具体方案。
        </p>

        {/* Info Box */}
        <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-6 text-left">
          <h3 className="font-semibold text-gray-900 mb-2">接下来会发生什么？</h3>
          <ul className="text-sm text-gray-700 space-y-2">
            <li>✓ 我们会审核你的申请信息</li>
            <li>✓ 通过电话或微信与你联系</li>
            <li>✓ 一起设计活动主题和议程</li>
            <li>✓ 邀请参与者并组织活动</li>
            <li>✓ 沉淀内容和共创成果</li>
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
          <Link href="/activities">
            <Button className="w-full bg-green-600 hover:bg-green-700 text-white">
              返回活动列表
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </Link>
          <Link href="/">
            <Button variant="outline" className="w-full">
              返回首页
            </Button>
          </Link>
        </div>

        {/* Footer Text */}
        <p className="text-xs text-gray-500 mt-6">
          申请号：{new Date().getTime()}
        </p>
      </div>
    </div>
  );
}
