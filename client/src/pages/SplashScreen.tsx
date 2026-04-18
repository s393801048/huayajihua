import { useEffect } from "react";
import { useLocation } from "wouter";

export default function SplashScreen() {
  const [, setLocation] = useLocation();

  useEffect(() => {
    const timer = setTimeout(() => {
      setLocation("/learning");
    }, 3000);

    return () => clearTimeout(timer);
  }, [setLocation]);

  return (
    <div className="fixed inset-0 w-full h-full flex flex-col items-center justify-center bg-cover bg-center z-[100]"
      style={{
        backgroundImage: 'url(https://d2xsxph8kpxj0f.cloudfront.net/310519663568673975/9nABVum5pb9K3TJzttd8n8/splash-screen-dcfWnqreUeJTwfFJpkfi5j.webp)',
      }}>
      {/* Dark overlay for better text readability */}
      <div className="absolute inset-0 bg-black/20"></div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-6">
        {/* Logo/Title */}
        <div className="mb-8">
          <h1 className="text-5xl font-bold text-white mb-4 drop-shadow-lg">
            花芽计划
          </h1>
          <p className="text-lg text-white drop-shadow-md font-light">
            面向中国乡村创业者的开源学习社区
          </p>
        </div>

        {/* Loading indicator */}
        <div className="mt-12">
          <div className="flex gap-2 justify-center">
            <div className="w-2 h-2 bg-white rounded-full animate-bounce" style={{ animationDelay: "0s" }}></div>
            <div className="w-2 h-2 bg-white rounded-full animate-bounce" style={{ animationDelay: "0.2s" }}></div>
            <div className="w-2 h-2 bg-white rounded-full animate-bounce" style={{ animationDelay: "0.4s" }}></div>
          </div>
        </div>

        {/* Tagline */}
        <p className="text-sm text-white/80 mt-12 drop-shadow-md">
          发现乡村创业的无限可能
        </p>
      </div>
    </div>
  );
}
