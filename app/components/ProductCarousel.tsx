'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Shield, 
  Globe, 
  Database, 
  Users, 
  Activity, 
  Lock, 
  Zap, 
  ChevronLeft, 
  ChevronRight,
  Play,
  Pause
} from 'lucide-react';

interface ProductSlide {
  id: number;
  title: string;
  subtitle: string;
  description: string;
  features: string[];
  icon: React.ReactNode;
  gradient: string;
  borderColor: string;
  iconBg: string;
  stats: {
    value: string;
    label: string;
    color: string;
  }[];
}

const productSlides: ProductSlide[] = [
  {
    id: 1,
    title: "统一安全管控平台",
    subtitle: "全方位网络安全防护体系",
    description: "集成多层防护机制，提供企业级安全解决方案",
    features: ["防火墙管理", "入侵检测", "数据防泄漏", "终端安全"],
    icon: <Shield className="w-8 h-8" />,
    gradient: "from-blue-400/20 via-cyan-400/15 to-blue-500/20",
    borderColor: "border-blue-400/40",
    iconBg: "from-blue-400/30 to-cyan-400/30",
    stats: [
      { value: "100%", label: "覆盖率", color: "text-blue-400" },
      { value: "24/7", label: "监控", color: "text-cyan-400" },
      { value: "<1s", label: "响应", color: "text-blue-300" }
    ]
  },
  {
    id: 2,
    title: "网络边界防护",
    subtitle: "智能威胁检测与防御",
    description: "基于AI的实时威胁分析和自动化响应系统",
    features: ["智能防火墙", "DDoS防护", "流量分析", "异常检测"],
    icon: <Globe className="w-8 h-8" />,
    gradient: "from-emerald-400/20 via-green-400/15 to-teal-500/20",
    borderColor: "border-emerald-400/40",
    iconBg: "from-emerald-400/30 to-teal-400/30",
    stats: [
      { value: "99.9%", label: "可用性", color: "text-emerald-400" },
      { value: "1M+", label: "威胁拦截", color: "text-green-400" },
      { value: "0.1s", label: "检测时间", color: "text-teal-400" }
    ]
  },
  {
    id: 3,
    title: "数据安全防护",
    subtitle: "企业数据全生命周期保护",
    description: "端到端数据加密和访问控制解决方案",
    features: ["数据加密", "访问控制", "审计追踪", "合规管理"],
    icon: <Database className="w-8 h-8" />,
    gradient: "from-purple-400/20 via-violet-400/15 to-indigo-500/20",
    borderColor: "border-purple-400/40",
    iconBg: "from-purple-400/30 to-violet-400/30",
    stats: [
      { value: "AES-256", label: "加密标准", color: "text-purple-400" },
      { value: "GDPR", label: "合规认证", color: "text-violet-400" },
      { value: "零泄露", label: "安全记录", color: "text-indigo-400" }
    ]
  },
  {
    id: 4,
    title: "身份认证管理",
    subtitle: "零信任安全架构",
    description: "多因子认证和统一身份管理平台",
    features: ["单点登录", "多因子认证", "权限管理", "行为分析"],
    icon: <Users className="w-8 h-8" />,
    gradient: "from-orange-400/20 via-amber-400/15 to-yellow-500/20",
    borderColor: "border-orange-400/40",
    iconBg: "from-orange-400/30 to-amber-400/30",
    stats: [
      { value: "SSO", label: "统一登录", color: "text-orange-400" },
      { value: "MFA", label: "多因子认证", color: "text-amber-400" },
      { value: "RBAC", label: "权限控制", color: "text-yellow-400" }
    ]
  }
];

export default function ProductCarousel() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  useEffect(() => {
    if (!isPlaying) return;
    
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % productSlides.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [isPlaying]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % productSlides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + productSlides.length) % productSlides.length);
  };

  const currentProduct = productSlides[currentSlide];

  return (
    <div className="w-[580px] h-[500px] bg-gradient-to-br from-slate-800/20 via-slate-700/15 to-slate-900/25 rounded-3xl shadow-2xl border border-slate-600/30 backdrop-blur-xl overflow-hidden relative">
      {/* 顶部控制栏 */}
      <div className="flex items-center justify-between py-1 px-2 border-b border-slate-600/30 bg-slate-800/20">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-red-400 rounded-full shadow-sm"></div>
            <div className="w-3 h-3 bg-yellow-400 rounded-full shadow-sm"></div>
            <div className="w-3 h-3 bg-green-400 rounded-full shadow-sm"></div>
          </div>
          <div className="h-4 w-px bg-gray-300 mx-2"></div>
          <span className="text-slate-300 font-semibold text-lg">产品展示</span>
        </div>
        <div className="flex items-center gap-3 mr-6">
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="p-2 hover:bg-slate-700/50 rounded-lg transition-colors"
          >
            {isPlaying ? (
              <Pause className="w-4 h-4 text-white" />
            ) : (
              <Play className="w-4 h-4 text-white" />
            )}
          </button>
          {/* <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
            <span className="text-green-600 text-sm font-medium">实时展示</span>
          </div> */}
        </div>
      </div>

      {/* 轮播内容区域 */}
      <div className="relative h-[calc(100%-40px)] overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0, x: 300 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -300 }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
            className="absolute inset-0 p-6"
          >
            {/* 主要内容卡片 */}
            <div className={`bg-gradient-to-br ${currentProduct.gradient} rounded-2xl p-6 border ${currentProduct.borderColor} backdrop-blur-sm h-full relative overflow-hidden`}>
              {/* 背景装饰 */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-white/10 to-transparent rounded-full -translate-y-16 translate-x-16"></div>
              <div className="absolute bottom-0 left-0 w-24 h-24 bg-gradient-to-tr from-white/5 to-transparent rounded-full translate-y-12 -translate-x-12"></div>
              
              <div className="relative z-10 h-full flex flex-col">
                {/* 产品标题区域 */}
                <div className="flex items-start justify-between mb-6">
                  <div className="flex items-center gap-4">
                    <div className={`p-4 bg-gradient-to-br ${currentProduct.iconBg} rounded-xl shadow-lg`}>
                      <div className="text-white">
                        {currentProduct.icon}
                      </div>
                    </div>
                    <div>
                      <h3 className="text-white font-bold text-xl mb-1">{currentProduct.title}</h3>
                      <p className="text-gray-200 text-sm font-medium">{currentProduct.subtitle}</p>
                      <p className="text-gray-300 text-xs mt-1">{currentProduct.description}</p>
                    </div>
                  </div>
                </div>

                {/* 核心特性 */}
                <div className="mb-6">
                  <h4 className="text-white font-semibold mb-3 text-sm">核心特性</h4>
                  <div className="grid grid-cols-2 gap-3">
                    {currentProduct.features.map((feature, index) => (
                      <motion.div
                        key={feature}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 + index * 0.1 }}
                        className="flex items-center gap-2 bg-white/10 rounded-lg p-3 backdrop-blur-sm border border-white/20"
                      >
                        <div className="w-2 h-2 bg-gradient-to-r from-blue-400 to-cyan-400 rounded-full"></div>
                        <span className="text-white text-sm font-medium">{feature}</span>
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* 统计数据 */}
                <div className="mt-auto">
                  <h4 className="text-white font-semibold mb-3 text-sm">关键指标</h4>
                  <div className="grid grid-cols-3 gap-4">
                    {currentProduct.stats.map((stat, index) => (
                      <motion.div
                        key={stat.label}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.4 + index * 0.1 }}
                        className="text-center bg-white/10 rounded-xl p-4 backdrop-blur-sm border border-white/20"
                      >
                        <div className={`text-2xl font-bold ${stat.color} mb-1`}>{stat.value}</div>
                        <div className="text-gray-200 text-xs font-medium">{stat.label}</div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* 导航按钮 */}
        <button
          onClick={prevSlide}
          className="absolute left-4 top-1/2 -translate-y-1/2 p-2 bg-slate-800/60 hover:bg-slate-700/80 rounded-full shadow-lg transition-all duration-200 hover:scale-110 border border-slate-600/50"
        >
          <ChevronLeft className="w-5 h-5 text-white" />
        </button>
        <button
          onClick={nextSlide}
          className="absolute right-4 top-1/2 -translate-y-1/2 p-2 bg-slate-800/60 hover:bg-slate-700/80 rounded-full shadow-lg transition-all duration-200 hover:scale-110 border border-slate-600/50"
        >
          <ChevronRight className="w-5 h-5 text-white" />
        </button>
      </div>

      {/* 底部指示器 */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
        {productSlides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-2 h-2 rounded-full transition-all duration-300 ${
              index === currentSlide 
                ? 'bg-blue-400 w-6' 
                : 'bg-slate-500/60 hover:bg-slate-400/80'
            }`}
          />
        ))}
      </div>
    </div>
  );
}