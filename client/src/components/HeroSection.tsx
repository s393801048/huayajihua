import { Button } from "@/components/ui/button";
import { useLocation } from "wouter";
import { ArrowRight } from "lucide-react";

const HERO_BG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663568673975/9nABVum5pb9K3TJzttd8n8/flower-bud-hero-bg-TzVbfhw992cqp26TH49LUD.webp";

export default function HeroSection() {
  const [, setLocation] = useLocation();

  return (
    <div className="relative w-full h-screen bg-cover bg-center overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `url('${HERO_BG}')`,
          backgroundAttachment: "fixed",
        }}
      />

      {/* Semi-transparent Overlay for Text Readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/30 to-black/50" />

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col items-center justify-center px-4 text-center">
        {/* Main Title */}
        <h1 className="text-5xl md:text-7xl font-bold text-white mb-4 drop-shadow-lg">
          花芽计划
        </h1>

        {/* Subtitle */}
        <p className="text-xl md:text-2xl text-white/90 mb-8 drop-shadow-md max-w-2xl">
          面向中国乡村创业者的开源学习社区
        </p>

        {/* Description */}
        <p className="text-lg text-white/80 mb-12 drop-shadow-md max-w-3xl leading-relaxed">
          发现乡村创业的无限可能 · 学习农文旅融合之道 · 连接志同道合的创业者
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button
            size="lg"
            className="bg-white text-[#7a9a65] hover:bg-white/90 font-semibold px-8 py-6 text-lg"
            onClick={() => setLocation("/learning")}
          >
            开始学习 <ArrowRight className="ml-2" size={20} />
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="border-white text-white hover:bg-white/10 font-semibold px-8 py-6 text-lg"
            onClick={() => setLocation("/activities")}
          >
            参加活动
          </Button>
        </div>

        {/* Stats */}
        <div className="mt-16 grid grid-cols-3 gap-8 md:gap-16">
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-white drop-shadow-lg">15</div>
            <div className="text-white/80 text-sm md:text-base mt-2">优质文章</div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-white drop-shadow-lg">7</div>
            <div className="text-white/80 text-sm md:text-base mt-2">线下活动</div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-white drop-shadow-lg">∞</div>
            <div className="text-white/80 text-sm md:text-base mt-2">创业可能</div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10 animate-bounce">
        <div className="text-white/60 text-sm">向下滚动</div>
        <div className="text-white/60 text-2xl">↓</div>
      </div>
    </div>
  );
}
