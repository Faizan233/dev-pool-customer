'use client'

import React from 'react'
import { motion, useMotionValue, useTransform, animate } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Shield, Sparkles, CreditCard, Clock, CheckCircle, Award } from 'lucide-react'

interface Stat {
  value: number
  suffix: string
  label: string
}

const stats: Stat[] = [
  { value: 10000, suffix: '+', label: 'Pools Serviced' },
  { value: 500, suffix: '+', label: 'Verified Providers' },
  { value: 50, suffix: '+', label: 'Cities Covered' },
  { value: 97, suffix: '%', label: 'Happy Customers' }
]

const benefits = [
  {
    icon: Sparkles,
    title: 'AI-Powered Analysis',
    description: 'Instant pool diagnostics'
  },
  {
    icon: Shield,
    title: 'Verified Pros',
    description: 'Licensed & insured experts'
  },
  {
    icon: CreditCard,
    title: 'Secure Payments',
    description: 'Protected transactions'
  },
  {
    icon: Award,
    title: 'Money-Back Guarantee',
    description: '100% satisfaction promise'
  },
  {
    icon: Clock,
    title: '24/7 Support',
    description: 'Always here to help'
  },
  {
    icon: CheckCircle,
    title: 'Licensed & Insured',
    description: 'Full peace of mind'
  }
]

function AnimatedCounter({ value, suffix }: { value: number; suffix: string }) {
  const count = useMotionValue(0)
  const rounded = useTransform(count, (latest) => Math.round(latest))
  const { ref, inView } = useInView({ threshold: 0.5, triggerOnce: true })

  React.useEffect(() => {
    if (inView) {
      const controls = animate(count, value, {
        duration: 2,
        ease: 'easeOut'
      })
      return controls.stop
    }
  }, [inView, value, count])

  return (
    <div ref={ref}>
      <motion.span className="text-4xl md:text-5xl font-bold text-sky-600">
        {rounded}
      </motion.span>
      <span className="text-4xl md:text-5xl font-bold text-sky-600">{suffix}</span>
    </div>
  )
}

export function TrustStats() {
  return (
    <section id="pricing" className="py-20 md:py-32 bg-white">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <motion.div
          className="text-center mb-12 md:mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 mb-4 px-4">
            Why 10,000+ Owners Trust Us
          </h2>
          <p className="text-lg md:text-xl text-slate-600 px-4">
            The smart choice for pool maintenance
          </p>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-20 max-w-5xl mx-auto">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              className="text-center"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <AnimatedCounter value={stat.value} suffix={stat.suffix} />
              <p className="text-body-text font-medium mt-2">{stat.label}</p>
            </motion.div>
          ))}
        </div>

        {/* Benefits Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 max-w-6xl mx-auto">
          {benefits.map((benefit, index) => (
            <motion.div
              key={index}
              className="flex items-start gap-4 p-6 rounded-xl bg-gradient-to-br from-sky-50 to-cyan-50
                hover:shadow-lg transition-shadow"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.02 }}
            >
              <div className="flex-shrink-0">
                <div className="w-12 h-12 rounded-full bg-gradient-to-r from-sky-500 to-cyan-500
                  flex items-center justify-center">
                  <benefit.icon className="w-6 h-6 text-white" />
                </div>
              </div>
              <div>
                <h3 className="font-semibold text-dark-text mb-1">
                  {benefit.title}
                </h3>
                <p className="text-sm text-body-text">
                  {benefit.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
