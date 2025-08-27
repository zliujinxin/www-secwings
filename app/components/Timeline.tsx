"use client"

import { useState, useRef } from "react"
import { motion, useScroll, useTransform, useSpring, useInView } from "framer-motion"
import { Shield } from "lucide-react"

const timelineEvents = [
  {
    year: 2018,
    title: "SecureGuard 成立",
    description: "专注于企业网络安全解决方案的研发与服务。",
    details: "由资深网络安全专家团队创立，致力于为企业提供专业的防火墙管理和网络安全防护服务。",
  },
  {
    year: 2019,
    title: "首个AI威胁检测系统",
    description: "推出基于机器学习的智能威胁检测平台。",
    details: "成功开发并部署了第一代AI驱动的威胁检测系统，能够实时识别和阻止各类网络攻击。",
  },
  {
    year: 2020,
    title: "云安全服务上线",
    description: "扩展云环境安全防护能力，支持多云架构。",
    details: "响应企业数字化转型需求，推出专业的云安全防护服务，支持AWS、Azure、阿里云等主流云平台。",
  },
  {
    year: 2021,
    title: "获得ISO 27001认证",
    description: "通过国际信息安全管理体系认证。",
    details: "严格按照国际标准建立信息安全管理体系，获得ISO 27001认证，为客户提供更可靠的安全保障。",
  },
  {
    year: 2022,
    title: "SecWings Pro 发布",
    description: "推出企业级防火墙策略管理平台。",
    details: "集成多年技术积累，发布SecWings Pro平台，提供统一的防火墙管理、威胁检测和安全分析服务。",
  },
  {
    year: 2023,
    title: "服务全球500强企业",
    description: "成功为多家世界500强企业提供安全服务。",
    details: "凭借卓越的技术实力和服务质量，成功为金融、制造、电信等行业的大型企业提供网络安全解决方案。",
  },
]

export default function Timeline() {
  const [expandedEvent, setExpandedEvent] = useState<number | null>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  })

  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  })

  return (
    <section ref={containerRef} className="py-20 bg-slate-50 dark:bg-slate-900 overflow-hidden" id="about">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-3xl font-bold text-foreground sm:text-4xl">发展历程</h2>
          <p className="mt-4 text-lg text-muted-foreground">SecureGuard 在网络安全领域的成长之路</p>
        </motion.div>

        <div className="relative">
          {/* Vertical line */}
          <motion.div
            className="absolute left-1/2 transform -translate-x-1/2 w-0.5 h-full bg-blue-200 dark:bg-blue-800"
            style={{ scaleY: scaleX }}
          />

          {/* Shield icon */}
          <motion.div
            className="sticky top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-10 text-blue-600"
            style={{ y: useTransform(scrollYProgress, [0, 1], [0, 100]) }}
          >
            <Shield className="w-6 h-6" />
          </motion.div>

          {timelineEvents.map((event, index) => (
            <TimelineEvent
              key={event.year}
              event={event}
              index={index}
              isExpanded={expandedEvent === index}
              onToggle={() => setExpandedEvent(expandedEvent === index ? null : index)}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

function TimelineEvent({
  event,
  index,
  isExpanded,
  onToggle,
}: {
  event: (typeof timelineEvents)[0]
  index: number
  isExpanded: boolean
  onToggle: () => void
}) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.5 })

  return (
    <motion.div
      ref={ref}
      className={`mb-8 flex justify-between items-center w-full ${index % 2 === 0 ? "flex-row-reverse" : ""}`}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
      transition={{ duration: 0.8, delay: index * 0.1 }}
    >
      <div className="w-5/12" />
      <div className="z-20">
        <div className="flex items-center justify-center w-8 h-8 bg-blue-600 rounded-full">
          <div className="w-3 h-3 bg-white rounded-full" />
        </div>
      </div>
      <motion.div
        className="w-5/12 cursor-pointer"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={onToggle}
      >
        <div className="p-6 bg-white dark:bg-slate-800 rounded-xl shadow-lg border border-slate-200 dark:border-slate-700">
          <span className="font-bold text-blue-600 text-lg">{event.year}</span>
          <h3 className="text-xl font-semibold mb-2 text-foreground">{event.title}</h3>
          <p className="text-muted-foreground">{event.description}</p>
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: isExpanded ? "auto" : 0, opacity: isExpanded ? 1 : 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <p className="mt-3 text-sm text-muted-foreground border-t border-slate-200 dark:border-slate-700 pt-3">
              {event.details}
            </p>
          </motion.div>
        </div>
      </motion.div>
    </motion.div>
  )
}
