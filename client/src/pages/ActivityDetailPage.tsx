import { useParams, useLocation } from "wouter";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { activitiesMockData } from "@/const/activitiesMockData";
import { ChevronLeft, Calendar, MapPin, Users, CheckCircle } from "lucide-react";

export default function ActivityDetailPage() {
  const { id } = useParams<{ id: string }>();
  const [, setLocation] = useLocation();

  const activity = activitiesMockData.find((a) => a.id === parseInt(id || "0"));

  if (!activity) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 py-8">
          <div className="bg-white rounded-lg shadow-md p-8 text-center">
            <h1 className="text-2xl font-bold text-gray-900 mb-2">活动不存在</h1>
            <p className="text-gray-600 mb-6">抱歉，我们找不到这个活动。</p>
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

  const registrationPercentage = Math.round((activity.registered / activity.capacity) * 100);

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

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          {/* Hero Image */}
          <div className="w-full h-96 overflow-hidden bg-gray-200">
            <img
              src={activity.image}
              alt={activity.title}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Content */}
          <div className="p-8">
            {/* Title and Status */}
            <div className="mb-6">
              <div className="flex items-start justify-between mb-4">
                <h1 className="text-3xl font-bold text-gray-900">{activity.title}</h1>
                <Badge className="bg-green-600 hover:bg-green-700">{activity.type}</Badge>
              </div>
              <Badge variant="outline">{activity.status}</Badge>
            </div>

            {/* Key Info */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8 pb-8 border-b border-gray-200">
              <div>
                <p className="text-sm text-gray-600 mb-2">活动时间</p>
                <div className="flex items-center text-gray-900">
                  <Calendar className="w-5 h-5 mr-2 text-green-600" />
                  <div>
                    <p className="font-semibold">{new Date(activity.startDate).toLocaleDateString("zh-CN")}</p>
                    {activity.startDate !== activity.endDate && (
                      <p className="text-sm text-gray-600">至 {new Date(activity.endDate).toLocaleDateString("zh-CN")}</p>
                    )}
                  </div>
                </div>
              </div>

              <div>
                <p className="text-sm text-gray-600 mb-2">活动地点</p>
                <div className="flex items-center text-gray-900">
                  <MapPin className="w-5 h-5 mr-2 text-green-600" />
                  <p className="font-semibold">{activity.location}</p>
                </div>
              </div>

              <div>
                <p className="text-sm text-gray-600 mb-2">报名情况</p>
                <div className="flex items-center text-gray-900">
                  <Users className="w-5 h-5 mr-2 text-green-600" />
                  <p className="font-semibold">
                    {activity.registered} / {activity.capacity} 人
                  </p>
                </div>
              </div>
            </div>

            {/* Registration Progress */}
            <div className="mb-8 pb-8 border-b border-gray-200">
              <p className="text-sm text-gray-600 mb-2">报名进度</p>
              <div className="w-full bg-gray-200 rounded-full h-3 mb-2">
                <div
                  className="bg-green-600 h-3 rounded-full transition-all"
                  style={{ width: `${Math.min(registrationPercentage, 100)}%` }}
                />
              </div>
              <p className="text-sm text-gray-600">{registrationPercentage}% 已报名</p>
            </div>

            {/* Description */}
            <div className="mb-8 pb-8 border-b border-gray-200">
              <h2 className="text-xl font-bold text-gray-900 mb-4">活动介绍</h2>
              <p className="text-gray-700 leading-relaxed whitespace-pre-wrap">
                {activity.content}
              </p>
            </div>

            {/* Target Audience */}
            <div className="mb-8 pb-8 border-b border-gray-200">
              <h2 className="text-xl font-bold text-gray-900 mb-4">适合人群</h2>
              <p className="text-gray-700">{activity.targetAudience}</p>
            </div>

            {/* Agenda */}
            <div className="mb-8 pb-8 border-b border-gray-200">
              <h2 className="text-xl font-bold text-gray-900 mb-4">活动议程</h2>
              <div className="space-y-3">
                {activity.agenda.map((item, index) => (
                  <div key={index} className="flex items-start">
                    <div className="flex-shrink-0 mr-4">
                      <div className="flex items-center justify-center h-6 w-6 rounded-full bg-green-100">
                        <span className="text-sm font-semibold text-green-600">{index + 1}</span>
                      </div>
                    </div>
                    <p className="text-gray-700">{item}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Benefits */}
            <div className="mb-8">
              <h2 className="text-xl font-bold text-gray-900 mb-4">你将获得</h2>
              <div className="space-y-3">
                {activity.benefits.map((benefit, index) => (
                  <div key={index} className="flex items-start">
                    <CheckCircle className="w-5 h-5 mr-3 text-green-600 flex-shrink-0 mt-0.5" />
                    <p className="text-gray-700">{benefit}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Floating Action Button */}
      <div className="fixed bottom-6 right-6 md:bottom-8 md:right-8">
        <Button
          onClick={() => setLocation(`/activities/${activity.id}/register`)}
          className="bg-green-600 hover:bg-green-700 text-white rounded-full h-14 px-6 shadow-lg"
        >
          报名参加
        </Button>
      </div>
    </div>
  );
}
