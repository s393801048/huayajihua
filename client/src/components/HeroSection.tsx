import { Button } from "@/components/ui/button";
import { useLocation } from "wouter";
import { ArrowRight, Sparkles } from "lucide-react";

const HERO_BG = "/manus-storage/flower-bud-hero-bg_d5f8b92e.png";

export default function HeroSection() {
  const [, setLocation] = useLocation();

  return (
    <div className="relative w-full h-screen md:h-screen bg-cover bg-center overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `url(${HERO_BG})`,
          backgroundAttachment: "fixed",
        }}
      />

      {/* Semi-transparent Overlay for Text Readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/70 md:from-black/50 md:via-black/40 md:to-black/60" />

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col items-center justify-center px-3 sm:px-4 md:px-6 text-center">
        {/* Main Title */}
        <h1 className="text-3xl sm:text-4xl md:text-7xl font-bold text-white mb-2 sm:mb-4 drop-shadow-lg font-serif leading-tight">
          花芽计划
        </h1>

        {/* Subtitle */}
        <p className="text-sm sm:text-base md:text-2xl text-white/90 mb-4 sm:mb-8 drop-shadow-md max-w-2xl font-serif leading-relaxed">
          面向中国乡村创业者的开源学习社区
        </p>

        {/* Description */}
        <p className="text-xs sm:text-sm md:text-lg text-white/80 mb-6 sm:mb-12 drop-shadow-md max-w-3xl leading-relaxed">
          发现乡村创业的无限可能 · 学习农文旅融合之道 · 连接志同道合的创业者
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-2 sm:gap-4 justify-center w-full sm:w-auto">
          <Button
            size="lg"
            className="bg-white text-[#7a9a65] hover:bg-white/90 font-semibold px-4 sm:px-8 py-3 sm:py-6 text-sm sm:text-base md:text-lg w-full sm:w-auto"
            onClick={() => setLocation("/learning")}
          >
            开始学习 <ArrowRight className="ml-1 sm:ml-2" size={16} />
          </Button>
          <Button
            size="lg"
            className="bg-[#7a9a65] text-white hover:bg-[#6a8a55] font-semibold px-4 sm:px-8 py-3 sm:py-6 text-sm sm:text-base md:text-lg w-full sm:w-auto flex items-center justify-center gap-2"
            onClick={() => setLocation("/ai-assistant")}
          >
            <Sparkles size={16} className="sm:ml-0" />
            AI助手
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="border-white text-white hover:bg-white/10 font-semibold px-4 sm:px-8 py-3 sm:py-6 text-sm sm:text-base md:text-lg w-full sm:w-auto"
            onClick={() => setLocation("/activities")}
          >
            参加活动
          </Button>
        </div>

        {/* Stats */}
        <div className="mt-8 sm:mt-12 md:mt-16 grid grid-cols-3 gap-3 sm:gap-8 md:gap-16 w-full">
          <div className="text-center">
            <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-white drop-shadow-lg">15</div>
            <div className="text-white/80 text-xs sm:text-sm md:text-base mt-1 sm:mt-2">优质文章</div>
          </div>
          <div className="text-center">
            <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-white drop-shadow-lg">7</div>
            <div className="text-white/80 text-xs sm:text-sm md:text-base mt-1 sm:mt-2">线下活动</div>
          </div>
          <div className="text-center">
            <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-white drop-shadow-lg">∞</div>
            <div className="text-white/80 text-xs sm:text-sm md:text-base mt-1 sm:mt-2">创业可能</div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-4 sm:bottom-6 md:bottom-8 left-1/2 transform -translate-x-1/2 z-10 animate-bounce">
        <div className="text-white/60 text-xs sm:text-sm">向下滚动</div>
        <div className="text-white/60 text-lg sm:text-2xl">↓</div>
      </div>
    </div>
  );
}
