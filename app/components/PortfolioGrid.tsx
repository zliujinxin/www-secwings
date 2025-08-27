"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Shield, Server, Cloud, SmartphoneIcon as Mobile, Globe, Database, CheckCircle, ArrowRight } from "lucide-react"

const solutions = [
  {
    id: 1,
    title: "企业防火墙统一管理",
    description: "集中管理多厂商防火墙设备，实现策略统一配置和自动化部署",
    icon: <Shield className="w-8 h-8 text-blue-500" />,
    category: "防火墙管理",
    features: ["多厂商设备支持", "策略模板管理", "自动化部署", "合规性检查"],
    benefits: "降低90%的策略配置时间",
    image: "/placeholder.svg?height=300&width=400",
    color: "from-blue-500 to-blue-600",
  },
  {
    id: 2,
    title: "AI智能威胁检测",
    description: "基于机器学习的实时威胁识别，提供7x24小时安全监控服务",
    icon: <Server className="w-8 h-8 text-green-500" />,
    category: "威胁检测",
    features: ["AI行为分析", "实时告警", "威胁情报", "自动响应"],
    benefits: "检测准确率达99.5%",
    image: "/placeholder.svg?height=300&width=400",
    color: "from-green-500 to-green-600",
  },
  {
    id: 3,
    title: "云原生安全防护",
    description: "为多云环境提供统一的安全策略管理和合规性监控",
    icon: <Cloud className="w-8 h-8 text-purple-500" />,
    category: "云安全",
    features: ["多云支持", "容器安全", "DevSecOps", "合规监控"],
    benefits: "支持99%的云服务商",
    image: "/placeholder.svg?height=300&width=400",
    color: "from-purple-500 to-purple-600",
  },
  {
    id: 4,
    title: "零信任网络架构",
    description: "构建基于身份验证的零信任安全模型，保护企业内网安全",
    icon: <Mobile className="w-8 h-8 text-orange-500" />,
    category: "零信任",
    features: ["身份认证", "设备管控", "微分段", "持续验证"],
    benefits: "减少80%的内网威胁",
    image: "/placeholder.svg?height=300&width=400",
    color: "from-orange-500 to-orange-600",
  },
  {
    id: 5,
    title: "Web应用安全防护",
    description: "专业的Web应用防火墙，防护OWASP Top 10等各类Web攻击",
    icon: <Globe className="w-8 h-8 text-cyan-500" />,
    category: "Web安全",
    features: ["OWASP防护", "API安全", "Bot防护", "CC攻击防护"],
    benefits: "阻止99.9%的Web攻击",
    image: "/placeholder.svg?height=300&width=400",
    color: "from-cyan-500 to-cyan-600",
  },
  {
    id: 6,
    title: "数据安全治理",
    description: "全生命周期数据保护，包括数据发现、分类、加密和访问控制",
    icon: <Database className="w-8 h-8 text-red-500" />,
    category: "数据安全",
    features: ["数据发现", "敏感数据识别", "加密管理", "权限控制"],
    benefits: "保护100%敏感数据",
    image: "/placeholder.svg?height=300&width=400",
    color: "from-red-500 to-red-600",
  },
]

const categories = ["全部", ...new Set(solutions.map((solution) => solution.category))]

export default function PortfolioGrid() {
  const [filter, setFilter] = useState("全部")
  const [hoveredCard, setHoveredCard] = useState<number | null>(null)

  const filteredSolutions = filter === "全部" ? solutions : solutions.filter((solution) => solution.category === filter)

  return (
    <section
      className="py-20 bg-gradient-to-b from-slate-50 to-white dark:from-slate-900 dark:to-slate-800"
      id="solutions"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center px-4 py-2 bg-blue-100 dark:bg-blue-900 rounded-full mb-4">
            <Shield className="w-4 h-4 text-blue-600 dark:text-blue-400 mr-2" />
            <span className="text-blue-600 dark:text-blue-400 text-sm font-semibold">安全解决方案</span>
          </div>
          <h2 className="text-4xl font-bold text-foreground mb-4">全方位网络安全防护</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            为不同规模的企业提供定制化的网络安全解决方案，从防火墙管理到威胁检测，全面保护您的数字资产
          </p>
        </motion.div>

        <div className="flex justify-center space-x-2 mb-12 flex-wrap gap-2">
          {categories.map((category) => (
            <motion.button
              key={category}
              onClick={() => setFilter(category)}
              className={`px-6 py-3 rounded-full text-sm font-medium transition-all duration-300 ${
                filter === category
                  ? "bg-blue-600 text-white shadow-lg"
                  : "bg-white text-slate-700 hover:bg-slate-100 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700"
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {category}
            </motion.button>
          ))}
        </div>

        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence>
            {filteredSolutions.map((solution) => (
              <motion.div
                key={solution.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.5 }}
                className="group relative bg-white dark:bg-slate-800 rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-500 border border-slate-200 dark:border-slate-700"
                onMouseEnter={() => setHoveredCard(solution.id)}
                onMouseLeave={() => setHoveredCard(null)}
              >
                {/* Gradient overlay */}
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${solution.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}
                />

                {/* Content */}
                <div className="relative p-6">
                  {/* Header */}
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center">
                      <div className="p-3 bg-slate-100 dark:bg-slate-700 rounded-xl group-hover:scale-110 transition-transform duration-300">
                        {solution.icon}
                      </div>
                      <div className="ml-4">
                        <div className="text-sm font-medium text-blue-600 dark:text-blue-400 mb-1">
                          {solution.category}
                        </div>
                        <h3 className="text-lg font-bold text-foreground group-hover:text-blue-600 transition-colors duration-300">
                          {solution.title}
                        </h3>
                      </div>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-muted-foreground mb-6 leading-relaxed">{solution.description}</p>

                  {/* Benefits */}
                  <div className="bg-gradient-to-r from-green-50 to-blue-50 dark:from-green-900/20 dark:to-blue-900/20 rounded-lg p-3 mb-6">
                    <div className="flex items-center">
                      <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                      <span className="text-sm font-semibold text-green-700 dark:text-green-400">
                        {solution.benefits}
                      </span>
                    </div>
                  </div>

                  {/* Features */}
                  <div className="space-y-2 mb-6">
                    {solution.features.map((feature, index) => (
                      <motion.div
                        key={index}
                        className="flex items-center text-sm text-muted-foreground"
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                      >
                        <div className="w-1.5 h-1.5 bg-blue-500 rounded-full mr-3" />
                        {feature}
                      </motion.div>
                    ))}
                  </div>

                  {/* CTA Button */}
                  <motion.button
                    className="w-full bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 py-3 rounded-lg font-semibold group-hover:bg-blue-600 group-hover:text-white transition-all duration-300 flex items-center justify-center"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    了解详情
                    <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform duration-300" />
                  </motion.button>
                </div>

                {/* Hover effect indicator */}
                <motion.div
                  className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 to-cyan-500"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: hoveredCard === solution.id ? 1 : 0 }}
                  transition={{ duration: 0.3 }}
                />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          className="text-center mt-16"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          <p className="text-muted-foreground mb-6">需要定制化的安全解决方案？</p>
          <button className="bg-gradient-to-r from-blue-600 to-cyan-500 text-white px-8 py-3 rounded-lg font-semibold hover:from-blue-700 hover:to-cyan-600 transition-all duration-300 shadow-lg hover:shadow-xl">
            联系安全专家
          </button>
        </motion.div>
      </div>
    </section>
  )
}
