import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Calendar, MapPin, Users } from "lucide-react";
import { Activity } from "@/const/activitiesMockData";

interface ActivityCardProps extends Activity {}

export function ActivityCard({
  id,
  title,
  type,
  location,
  startDate,
  image,
  capacity,
  registered,
  status,
  slug,
}: ActivityCardProps & { slug?: string }) {
  const registrationPercentage = Math.round((registered / capacity) * 100);

  return (
    <Link href={`/activities/${id}`}>
      <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer h-full flex flex-col">
        {/* Image */}
        <div className="relative w-full h-48 overflow-hidden bg-gray-200">
          <img
            src={image}
            alt={title}
            className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
          />
          <div className="absolute top-3 right-3">
            <Badge className="bg-green-600 hover:bg-green-700">{type}</Badge>
          </div>
          <div className="absolute top-3 left-3">
            <Badge variant="outline" className="bg-white/90">
              {status}
            </Badge>
          </div>
        </div>

        {/* Content */}
        <div className="p-4 flex-1 flex flex-col">
          {/* Title */}
          <h3 className="text-lg font-semibold text-gray-900 mb-3 line-clamp-2 hover:text-green-600 transition-colors duration-200">
            {title}
          </h3>

          {/* Info */}
          <div className="space-y-2 mb-4 flex-1">
            <div className="flex items-center text-sm text-gray-600">
              <Calendar className="w-4 h-4 mr-2 flex-shrink-0" />
              <span>{new Date(startDate).toLocaleDateString("zh-CN")}</span>
            </div>
            <div className="flex items-center text-sm text-gray-600">
              <MapPin className="w-4 h-4 mr-2 flex-shrink-0" />
              <span className="truncate">{location}</span>
            </div>
            <div className="flex items-center text-sm text-gray-600">
              <Users className="w-4 h-4 mr-2 flex-shrink-0" />
              <span>
                已报名 {registered} / {capacity} 人
              </span>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="mb-4">
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-green-600 h-2 rounded-full transition-all"
                style={{ width: `${Math.min(registrationPercentage, 100)}%` }}
              />
            </div>
            <p className="text-xs text-gray-500 mt-1">{registrationPercentage}% 已报名</p>
          </div>

          {/* Button */}
          <Button className="w-full bg-green-600 hover:bg-green-700 text-white transition-all duration-200 hover:scale-105 active:scale-95">
            查看详情
          </Button>
        </div>
      </div>
    </Link>
  );
}
