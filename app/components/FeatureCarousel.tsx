"use client"

import React from "react"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Shield, Zap, Eye, Settings, BarChart3, Lock, ChevronLeft, ChevronRight, Play } from "lucide-react"

const products = [
  {
    id: 1,
    title: "SecureGuard Firewall Manager",
    subtitle: "防火墙策略管理平台",
    description: "统一管理企业所有防火墙设备，实现策略标准化和自动化部署，大幅提升安全运维效率。",
    icon: <Shield className="w-12 h-12 text-white" />,
    features: ["支持50+主流防火墙厂商", "可视化策略编辑器", "一键批量部署", "策略冲突检测", "合规性自动检查"],
    stats: {
      efficiency: "90%",
      devices: "10,000+",
      deployment: "秒级",
    },
    color: "from-blue-500 to-blue-600",
    bgColor: "from-blue-50 to-blue-100",
    darkBgColor: "from-blue-900/20 to-blue-800/20",
  },
  {
    id: 2,
    title: "SecureGuard AI Detector",
    subtitle: "AI智能威胁检测引擎",
    description: "基于深度学习的威胁检测系统，能够识别未知威胁和高级持续性威胁(APT)，提供实时防护。",
    icon: <Eye className="w-12 h-12 text-white" />,
    features: ["AI行为分析引擎", "零日漏洞检测", "APT攻击识别", "实时威胁情报", "自动化响应机制"],
    stats: {
      accuracy: "99.5%",
      response: "<1秒",
      threats: "1M+",
    },
    color: "from-green-500 to-green-600",
    bgColor: "from-green-50 to-green-100",
    darkBgColor: "from-green-900/20 to-green-800/20",
  },
  {
    id: 3,
    title: "SecureGuard Analytics",
    subtitle: "安全态势感知平台",
    description: "全方位的安全数据分析和可视化平台，提供实时安全态势展示和深度分析报告。",
    icon: <BarChart3 className="w-12 h-12 text-white" />,
    features: ["实时态势大屏", "多维度数据分析", "自定义报表生成", "趋势预测分析", "合规报告自动生成"],
    stats: {
      dataPoints: "10TB+",
      reports: "100+",
      realtime: "实时",
    },
    color: "from-purple-500 to-purple-600",
    bgColor: "from-purple-50 to-purple-100",
    darkBgColor: "from-purple-900/20 to-purple-800/20",
  },
  {
    id: 4,
    title: "SecureGuard Automation",
    subtitle: "安全自动化编排平台",
    description: "通过SOAR技术实现安全事件的自动化响应和处置，减少人工干预，提升响应速度。",
    icon: <Zap className="w-12 h-12 text-white" />,
    features: ["可视化流程编排", "多系统集成能力", "智能决策引擎", "自动化剧本库", "事件溯源分析"],
    stats: {
      response: "自动化",
      integration: "200+",
      efficiency: "95%",
    },
    color: "from-yellow-500 to-yellow-600",
    bgColor: "from-yellow-50 to-yellow-100",
    darkBgColor: "from-yellow-900/20 to-yellow-800/20",
  },
  {
    id: 5,
    title: "SecureGuard Config",
    subtitle: "安全配置管理系统",
    description: "智能化的安全设备配置管理，确保配置的一致性和安全性，支持配置版本控制和回滚。",
    icon: <Settings className="w-12 h-12 text-white" />,
    features: ["配置模板管理", "版本控制系统", "配置合规检查", "一键配置回滚", "变更审批流程"],
    stats: {
      templates: "500+",
      compliance: "100%",
      rollback: "一键",
    },
    color: "from-cyan-500 to-cyan-600",
    bgColor: "from-cyan-50 to-cyan-100",
    darkBgColor: "from-cyan-900/20 to-cyan-800/20",
  },
  {
    id: 6,
    title: "SecureGuard Vault",
    subtitle: "企业密钥管理系统",
    description: "集中管理企业所有密钥和证书，提供安全的密钥生命周期管理和访问控制机制。",
    icon: <Lock className="w-12 h-12 text-white" />,
    features: ["硬件安全模块(HSM)", "密钥生命周期管理", "细粒度访问控制", "密钥轮换自动化", "合规性审计日志"],
    stats: {
      security: "FIPS 140-2",
      keys: "无限制",
      availability: "99.99%",
    },
    color: "from-red-500 to-red-600",
    bgColor: "from-red-50 to-red-100",
    darkBgColor: "from-red-900/20 to-red-800/20",
  },
]

export default function FeatureCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [direction, setDirection] = useState(0)

  const nextProduct = () => {
    setDirection(1)
    setCurrentIndex((prev) => (prev + 1) % products.length)
  }

  const prevProduct = () => {
    setDirection(-1)
    setCurrentIndex((prev) => (prev - 1 + products.length) % products.length)
  }

  const goToProduct = (index: number) => {
    setDirection(index > currentIndex ? 1 : -1)
    setCurrentIndex(index)
  }

  const currentProduct = products[currentIndex]

  return (
    <section
      className="py-20 bg-gradient-to-b from-white to-slate-50 dark:from-slate-800 dark:to-slate-900"
      id="products"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-blue-100 to-cyan-100 dark:from-blue-900 dark:to-cyan-900 rounded-full mb-4">
            <Settings className="w-4 h-4 text-blue-600 dark:text-blue-400 mr-2" />
            <span className="text-blue-600 dark:text-blue-400 text-sm font-semibold">产品功能</span>
          </div>
          <h2 className="text-4xl font-bold text-foreground mb-4">SecWings Pro 产品矩阵</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            六大核心产品模块，构建完整的企业网络安全防护体系
          </p>
        </motion.div>

        {/* Main Product Display */}
        <div className="relative">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={currentIndex}
              custom={direction}
              initial={{ opacity: 0, x: direction > 0 ? 100 : -100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: direction > 0 ? -100 : 100 }}
              transition={{ duration: 0.5, ease: "easeInOut" }}
              className={`bg-gradient-to-br ${currentProduct.bgColor} dark:${currentProduct.darkBgColor} rounded-3xl p-8 lg:p-12 shadow-2xl border border-slate-200 dark:border-slate-700`}
            >
              <div className="grid lg:grid-cols-2 gap-12 items-center">
                {/* Left Content */}
                <div>
                  <div className="flex items-center mb-6">
                    <div className={`p-4 bg-gradient-to-br ${currentProduct.color} rounded-2xl shadow-lg`}>
                      {currentProduct.icon}
                    </div>
                    <div className="ml-4">
                      <h3 className="text-2xl lg:text-3xl font-bold text-foreground mb-2">{currentProduct.title}</h3>
                      <p className="text-muted-foreground font-medium">{currentProduct.subtitle}</p>
                    </div>
                  </div>

                  <p className="text-lg text-muted-foreground mb-8 leading-relaxed">{currentProduct.description}</p>

                  {/* Features */}
                  <div className="space-y-3 mb-8">
                    {currentProduct.features.map((feature, index) => (
                      <motion.div
                        key={index}
                        className="flex items-center"
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                      >
                        <div className={`w-2 h-2 bg-gradient-to-r ${currentProduct.color} rounded-full mr-3`} />
                        <span className="text-foreground font-medium">{feature}</span>
                      </motion.div>
                    ))}
                  </div>

                  {/* CTA Buttons */}
                  <div className="flex flex-wrap gap-4">
                    <button
                      className={`bg-gradient-to-r ${currentProduct.color} text-white px-6 py-3 rounded-lg font-semibold hover:shadow-lg transition-all duration-300 flex items-center`}
                    >
                      <Play className="w-4 h-4 mr-2" />
                      产品演示
                    </button>
                    <button className="bg-white dark:bg-slate-800 text-foreground border border-slate-300 dark:border-slate-600 px-6 py-3 rounded-lg font-semibold hover:bg-slate-50 dark:hover:bg-slate-700 transition-all duration-300">
                      技术文档
                    </button>
                  </div>
                </div>

                {/* Right Stats */}
                <div className="space-y-6">
                  {Object.entries(currentProduct.stats).map(([key, value], index) => (
                    <motion.div
                      key={key}
                      className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/20 dark:border-slate-700/20"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <div className="text-3xl font-bold text-foreground mb-2">{value}</div>
                      <div className="text-muted-foreground capitalize">
                        {key === "efficiency" && "效率提升"}
                        {key === "devices" && "支持设备"}
                        {key === "deployment" && "部署速度"}
                        {key === "accuracy" && "检测准确率"}
                        {key === "response" && "响应时间"}
                        {key === "threats" && "威胁库"}
                        {key === "dataPoints" && "数据处理"}
                        {key === "reports" && "报表模板"}
                        {key === "realtime" && "数据更新"}
                        {key === "integration" && "系统集成"}
                        {key === "templates" && "配置模板"}
                        {key === "compliance" && "合规率"}
                        {key === "rollback" && "配置回滚"}
                        {key === "security" && "安全等级"}
                        {key === "keys" && "密钥管理"}
                        {key === "availability" && "可用性"}
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation Arrows */}
          <button
            onClick={prevProduct}
            className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white dark:bg-slate-800 p-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 border border-slate-200 dark:border-slate-700"
          >
            <ChevronLeft className="w-6 h-6 text-slate-600 dark:text-slate-400" />
          </button>
          <button
            onClick={nextProduct}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white dark:bg-slate-800 p-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 border border-slate-200 dark:border-slate-700"
          >
            <ChevronRight className="w-6 h-6 text-slate-600 dark:text-slate-400" />
          </button>
        </div>

        {/* Product Navigation Dots */}
        <div className="flex justify-center mt-12 space-x-3">
          {products.map((_, index) => (
            <button
              key={index}
              onClick={() => goToProduct(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === currentIndex
                  ? `bg-gradient-to-r ${currentProduct.color} shadow-lg`
                  : "bg-slate-300 dark:bg-slate-600 hover:bg-slate-400 dark:hover:bg-slate-500"
              }`}
            />
          ))}
        </div>

        {/* Product Grid Overview */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {products.map((product, index) => (
            <motion.button
              key={product.id}
              onClick={() => goToProduct(index)}
              className={`p-4 rounded-xl transition-all duration-300 ${
                index === currentIndex
                  ? `bg-gradient-to-br ${product.bgColor} dark:${product.darkBgColor} border-2 border-current`
                  : "bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700"
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <div className="flex flex-col items-center text-center">
                <div
                  className={`p-2 rounded-lg mb-2 ${index === currentIndex ? "bg-white/20" : "bg-slate-100 dark:bg-slate-700"}`}
                >
                  {React.cloneElement(product.icon, { className: "w-6 h-6" })}
                </div>
                <span className="text-xs font-medium text-foreground">{product.title.split(" ")[1]}</span>
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  )
}
