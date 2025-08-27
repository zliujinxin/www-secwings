"use client"

import { motion } from "framer-motion"
import { Building2, Users, Shield, Factory, Briefcase, Globe } from "lucide-react"

const cases = [
  {
    company: "某大型银行",
    industry: "金融行业",
    challenge: "多分支机构防火墙策略不统一，安全管理复杂",
    solution: "部署SecureGuard防火墙管理平台，实现统一策略管理",
    result: "策略配置效率提升90%，安全事件减少85%，合规性100%达标",
    icon: <Building2 className="w-8 h-8 text-blue-500" />,
    stats: { efficiency: "90%", incidents: "85%", compliance: "100%" }
  },
  {
    company: "某制造业集团",
    industry: "制造业",
    challenge: "工业控制系统安全防护薄弱，内网威胁频发",
    solution: "实施零信任网络架构，部署AI威胁检测系统",
    result: "内网威胁减少80%，生产系统安全性大幅提升",
    icon: <Factory className="w-8 h-8 text-green-500" />,
    stats: { threats: "80%", security: "95%", uptime: "99.9%" }
  },
  {
    company: "某互联网公司",
    industry: "科技行业",
    challenge: "云原生应用安全防护需求，DevSecOps流程缺失",
    solution: "部署云原生安全防护平台，集成DevSecOps工具链",
    result: "安全漏洞检测率提升95%，发布效率提升60%",
    icon: <Globe className="w-8 h-8 text-purple-500" />,
    stats: { detection: "95%", efficiency: "60%", coverage: "100%" }
  },
  {
    company: "某政府机构",
    industry: "政府部门",
    challenge: "等保合规要求严格，传统安全架构无法满足",
    solution: "构建等保三级安全体系，部署态势感知平台",
    result: "成功通过等保三级测评，安全态势可视化管理",
    icon: <Shield className="w-8 h-8 text-red-500" />,
    stats: { compliance: "等保三级", visibility: "100%", response: "<5分钟" }
  }
]

export default function CustomerCases() {
  return (
    <section className="py-20 bg-gradient-to-b from-slate-50 to-white dark:from-slate-900 dark:to-slate-800" id="cases">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center px-4 py-2 bg-green-100 dark:bg-green-900 rounded-full mb-4">
            <Users className="w-4 h-4 text-green-600 dark:text-green-400 mr-2" />
            <span className="text-green-600 dark:text-green-400 text-sm font-semibold">客户成功案例</span>
          </div>
          <h2 className="text-4xl font-bold text-foreground mb-4">真实案例见证专业实力</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            服务500+企业客户，覆盖金融、制造、政府、科技等多个行业，安全防护效果显著
          </p>
        </motion.div>
        
        <div className="grid md:grid-cols-2 gap-8">
          {cases.map((case_, index) => (
            <motion.div
              key={index}
              className="bg-white dark:bg-slate-800 rounded-2xl p-8 shadow-lg border border-slate-200 dark:border-slate-700 hover:shadow-xl transition-all duration-300"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
            >
              <div className="flex items-center mb-6">
                <div className="p-3 bg-slate-100 dark:bg-slate-700 rounded-xl">
                  {case_.icon}
                </div>
                <div className="ml-4">
                  <h3 className="text-xl font-bold text-foreground">{case_.company}</h3>
                  <p className="text-muted-foreground font-medium">{case_.industry}</p>
                </div>
              </div>
              
              <div className="space-y-4">
                <div>
                  <h4 className="font-semibold text-foreground mb-2 flex items-center">
                    <div className="w-2 h-2 bg-red-500 rounded-full mr-2"></div>
                    面临挑战
                  </h4>
                  <p className="text-muted-foreground leading-relaxed">{case_.challenge}</p>
                </div>
                <div>
                  <h4 className="font-semibold text-foreground mb-2 flex items-center">
                    <div className="w-2 h-2 bg-blue-500 rounded-full mr-2"></div>
                    解决方案
                  </h4>
                  <p className="text-muted-foreground leading-relaxed">{case_.solution}</p>
                </div>
                <div>
                  <h4 className="font-semibold text-foreground mb-2 flex items-center">
                    <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
                    实施效果
                  </h4>
                  <p className="text-green-600 dark:text-green-400 font-semibold leading-relaxed">{case_.result}</p>
                </div>
              </div>
              
              {/* 数据统计 */}
              <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
                <div className="grid grid-cols-3 gap-4 text-center">
                  {Object.entries(case_.stats).map(([key, value], statIndex) => (
                    <div key={statIndex}>
                      <div className="text-lg font-bold text-foreground">{value}</div>
                      <div className="text-xs text-muted-foreground">
                        {key === 'efficiency' && '效率提升'}
                        {key === 'incidents' && '事件减少'}
                        {key === 'compliance' && '合规达标'}
                        {key === 'threats' && '威胁减少'}
                        {key === 'security' && '安全提升'}
                        {key === 'uptime' && '可用性'}
                        {key === 'detection' && '检测提升'}
                        {key === 'coverage' && '覆盖率'}
                        {key === 'visibility' && '可视化'}
                        {key === 'response' && '响应时间'}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        
        {/* 底部统计 */}
        <motion.div
          className="mt-16 text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
        >
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="text-3xl font-bold text-blue-600 dark:text-blue-400">500+</div>
              <div className="text-muted-foreground">服务企业</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-green-600 dark:text-green-400">99.9%</div>
              <div className="text-muted-foreground">系统可用性</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-purple-600 dark:text-purple-400">24/7</div>
              <div className="text-muted-foreground">安全监控</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-red-600 dark:text-red-400">5年+</div>
              <div className="text-muted-foreground">行业经验</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}