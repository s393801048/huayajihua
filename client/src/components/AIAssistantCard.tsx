import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Sparkles, ArrowRight } from "lucide-react";

export function AIAssistantCard() {
  const [, setLocation] = useLocation();

  return (
    <Card className="bg-gradient-to-r from-green-50 to-emerald-50 border-2 border-green-200 p-6 mb-6 hover:shadow-lg transition-shadow">
      <div className="flex items-center justify-between gap-4">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            <Sparkles className="w-5 h-5 text-green-600" />
            <h3 className="text-lg font-semibold text-gray-900">花芽智能助手</h3>
          </div>
          <p className="text-sm text-gray-600 mb-4">
            基于知识库的智能问答助手，为您解答返乡创业、文旅融合等相关问题
          </p>
          <Button
            className="bg-green-600 hover:bg-green-700 text-white font-medium gap-2"
            onClick={() => setLocation("/ai-assistant")}
          >
            开始提问
            <ArrowRight size={16} />
          </Button>
        </div>
        <div className="hidden sm:flex items-center justify-center w-20 h-20 bg-white rounded-lg border border-green-200 flex-shrink-0">
          <Sparkles className="w-10 h-10 text-green-600" />
        </div>
      </div>
    </Card>
  );
}
