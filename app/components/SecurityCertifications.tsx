'use client';

import { motion } from 'framer-motion';
import {
  Shield,
  Award,
  CheckCircle,
  Star,
  ScrollText,
  Lock,
} from 'lucide-react';

const certifications = [
  {
    name: 'ISO 27001',
    description: '信息安全管理体系国际认证',
    icon: <Shield className='w-8 h-8 text-white' />,
    color: 'from-blue-500 to-blue-600',
  },
  {
    name: '等保三级',
    description: '网络安全等级保护三级认证',
    icon: <Award className='w-8 h-8 text-white' />,
    color: 'from-green-500 to-green-600',
  },
  {
    name: 'CISA认证',
    description: '注册信息系统审计师资质',
    icon: <CheckCircle className='w-8 h-8 text-white' />,
    color: 'from-purple-500 to-purple-600',
  },
  {
    name: 'CISSP认证',
    description: '注册信息系统安全专家',
    icon: <Star className='w-8 h-8 text-white' />,
    color: 'from-orange-500 to-orange-600',
  },
  {
    name: '软件著作权',
    description: '多项安全产品软件著作权',
    icon: <ScrollText className='w-8 h-8 text-white' />,
    color: 'from-cyan-500 to-cyan-600',
  },
  {
    name: '高新技术企业',
    description: '国家高新技术企业认定',
    icon: <Lock className='w-8 h-8 text-white' />,
    color: 'from-red-500 to-red-600',
  },
];

export default function SecurityCertifications() {
  return (
    <section className='py-16 bg-white dark:bg-slate-800'>
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
        <motion.div
          className='text-center mb-12'
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className='inline-flex items-center px-4 py-2 bg-yellow-100 dark:bg-yellow-900 rounded-full mb-4'>
            <Award className='w-4 h-4 text-yellow-600 dark:text-yellow-400 mr-2' />
            <span className='text-yellow-600 dark:text-yellow-400 text-sm font-semibold'>
              权威认证
            </span>
          </div>
          <h3 className='text-3xl font-bold text-foreground mb-4'>
            专业资质保障服务质量
          </h3>
          <p className='text-muted-foreground max-w-2xl mx-auto'>
            拥有完整的行业认证体系和专业资质，确保为客户提供符合国际标准的安全服务
          </p>
        </motion.div>

        <div className='grid md:grid-cols-2 lg:grid-cols-3 gap-6'>
          {certifications.map((cert, index) => (
            <motion.div
              key={index}
              className='group relative bg-gradient-to-br from-slate-50 to-white dark:from-slate-700 dark:to-slate-800 p-6 rounded-xl border border-slate-200 dark:border-slate-600 hover:shadow-lg transition-all duration-300'
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <div className='flex items-center mb-4'>
                <div
                  className={`p-3 bg-gradient-to-br ${cert.color} rounded-lg shadow-lg group-hover:scale-110 transition-transform duration-300`}
                >
                  {cert.icon}
                </div>
                <div className='ml-4'>
                  <h4 className='text-lg font-semibold text-foreground group-hover:text-blue-600 transition-colors duration-300'>
                    {cert.name}
                  </h4>
                </div>
              </div>
              <p className='text-muted-foreground leading-relaxed'>
                {cert.description}
              </p>

              {/* 装饰性元素 */}
              <div className='absolute top-4 right-4 w-2 h-2 bg-green-500 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300'></div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
