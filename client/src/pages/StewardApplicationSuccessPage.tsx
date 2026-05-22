import { useEffect, useState } from "react";
import { useLocation, Link } from "wouter";
import { Button } from "@/components/ui/button";
import { CheckCircle, ArrowRight } from "lucide-react";
import { stewardsMockData } from "@/const/stewardsMockData";

export default function StewardApplicationSuccessPage() {
  const [location] = useLocation();
  const [projectName, setProjectName] = useState<string>("");

  useEffect(() => {
    // Extract projectId from query params
    const params = new URLSearchParams(location.split("?")[1]);
    const projectId = params.get("projectId");

    if (projectId) {
      const project = stewardsMockData.find((p) => p.slug === projectId);
      if (project) {
        setProjectName(project.name);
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
          申请已提交
        </h1>

        {/* Message */}
        <p className="text-gray-600 mb-6">
          {projectName ? (
            <>
              感谢你申请成为「<span className="font-semibold">{projectName}</span>」的主理人。花芽计划会根据你的个人经历、可驻留时间、能力方向和项目需求进行初步匹配。如果双方适合，我们会协助你与项目方进一步沟通。
            </>
          ) : (
            "感谢你的申请！我们会根据你的个人经历、可驻留时间、能力方向和项目需求进行初步匹配。如果双方适合，我们会协助你与项目方进一步沟通。"
          )}
        </p>

        {/* Info Box */}
        <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-6 text-left">
          <h3 className="font-semibold text-gray-900 mb-2">接下来会发生什么？</h3>
          <ul className="text-sm text-gray-700 space-y-2">
            <li>✓ 我们会审核你的申请信息</li>
            <li>✓ 评估你与项目的匹配度</li>
            <li>✓ 通过电话或微信与你沟通</li>
            <li>✓ 为你介绍合适的项目机会</li>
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
          <Link href={projectName ? `/stewards/${projectName.toLowerCase().replace(/\s+/g, "-")}` : "/stewards"}>
            <Button className="w-full bg-green-600 hover:bg-green-700 text-white">
              返回项目详情
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </Link>
          <Link href="/stewards">
            <Button variant="outline" className="w-full">
              继续浏览其他主理人项目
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
