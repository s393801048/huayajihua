import { Link } from "wouter";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MapPin, Users, Home, Zap } from "lucide-react";

interface StewardCardProps {
  id: number;
  projectName: string;
  slug: string;
  type: string;
  location: string;
  coverImage: string;
  tagline: string;
  minResidencePeriod: string;
  providesAccommodation: boolean;
  requiresCapitalInvestment: boolean;
  statusTags: string;
}

export function StewardCard(props: StewardCardProps) {
  const statusTags = props.statusTags ? JSON.parse(props.statusTags) : [];

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
      {/* Cover Image */}
      <div className="relative h-48 bg-gray-200 overflow-hidden">
        <img
          src={props.coverImage}
          alt={props.projectName}
          className="w-full h-full object-cover"
        />
        <div className="absolute top-3 left-3">
          <Badge className="bg-green-600 hover:bg-green-700">{props.type}</Badge>
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        {/* Title */}
        <h3 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-2">
          {props.projectName}
        </h3>

        {/* Location */}
        <div className="flex items-center text-sm text-gray-600 mb-3">
          <MapPin className="w-4 h-4 mr-1 flex-shrink-0" />
          <span className="line-clamp-1">{props.location}</span>
        </div>

        {/* Tagline */}
        <p className="text-sm text-gray-700 mb-3 line-clamp-2">
          {props.tagline}
        </p>

        {/* Info Row */}
        <div className="flex items-center gap-3 text-xs text-gray-600 mb-3">
          <div className="flex items-center gap-1">
            <Users className="w-4 h-4" />
            <span>{props.minResidencePeriod}</span>
          </div>
          {props.providesAccommodation && (
            <div className="flex items-center gap-1">
              <Home className="w-4 h-4" />
              <span>提供住宿</span>
            </div>
          )}
          {!props.requiresCapitalInvestment && (
            <div className="flex items-center gap-1">
              <Zap className="w-4 h-4" />
              <span>无需投入</span>
            </div>
          )}
        </div>

        {/* Status Tags */}
        {statusTags.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-3">
            {statusTags.slice(0, 2).map((tag: string, index: number) => (
              <Badge key={index} variant="secondary" className="text-xs">
                {tag}
              </Badge>
            ))}
          </div>
        )}

        {/* Button */}
        <Link href={`/stewards/${props.slug}`}>
          <Button className="w-full bg-green-600 hover:bg-green-700 text-white">
            查看详情
          </Button>
        </Link>
      </div>
    </div>
  );
}
