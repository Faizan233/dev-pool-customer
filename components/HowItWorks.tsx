'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { Camera, Sparkles, CalendarCheck, ArrowRight } from 'lucide-react'
import { popIn, staggerContainer } from '@/lib/animations'

const steps = [
  {
    icon: Camera,
    title: 'Upload Photo',
    description: 'Takes 30 seconds',
    detail: 'Snap a photo of your pool or describe your needs',
    delay: 0,
  },
  {
    icon: Sparkles,
    title: 'AI Analyzes & Quotes',
    description: 'Instant results',
    detail: 'Our AI detects issues and matches you with experts',
    delay: 0.2,
  },
  {
    icon: CalendarCheck,
    title: 'Book Expert',
    description: 'Same-day service',
    detail: 'Schedule with verified pros in your area',
    delay: 0.4,
  },
]

export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="py-20 md:py-32 bg-gradient-to-b from-sky-50 to-cyan-50"
    >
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
            How PoolMatch Works
          </h2>
          <p className="text-lg md:text-xl text-slate-600 px-4">
            Get expert pool care in 3 simple steps
          </p>
        </motion.div>

        {/* Steps */}
        <motion.div
          className="grid md:grid-cols-3 gap-8 md:gap-12 max-w-6xl mx-auto relative px-4 md:px-0"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          {steps.map((step, index) => (
            <motion.div
              key={index}
              className="relative"
              variants={popIn}
              transition={{ delay: step.delay }}
            >
              <div className="text-center">
                {/* Icon */}
                <motion.div
                  className="inline-flex items-center justify-center w-20 h-20 md:w-24 md:h-24
                    rounded-full bg-gradient-to-r from-sky-500 to-cyan-500 mb-6 shadow-lg"
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  transition={{ type: 'spring', stiffness: 300 }}
                >
                  <step.icon className="w-10 h-10 md:w-12 md:h-12 text-white" />
                </motion.div>

                {/* Step Number */}
                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                  <div className="w-8 h-8 rounded-full bg-white border-4 border-sky-500
                    flex items-center justify-center text-sky-600 font-bold">
                    {index + 1}
                  </div>
                </div>

                {/* Title */}
                <h3 className="text-2xl font-bold text-slate-900 mb-2">
                  {step.title}
                </h3>

                {/* Description */}
                <p className="text-sky-600 font-semibold mb-3">
                  {step.description}
                </p>

                {/* Detail */}
                <p className="text-slate-600">
                  {step.detail}
                </p>

                {/* Arrow to next step - positioned on the right side of each card except the last */}
                {index < steps.length - 1 && (
                  <div className="hidden md:block absolute top-12 -right-6 lg:-right-10">
                    <motion.div
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: step.delay + 0.3 }}
                      animate={{
                        x: [0, 10, 0],
                      }}
                      style={{
                        animationDuration: '2s',
                        animationIterationCount: 'infinite',
                        animationTimingFunction: 'ease-in-out'
                      }}
                    >
                      <ArrowRight className="w-8 h-8 text-sky-400" />
                    </motion.div>
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA */}
        <motion.div
          className="text-center mt-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
        >
          <motion.button
            className="px-8 py-4 bg-gradient-to-r from-sky-500 to-cyan-500 text-white
              font-semibold rounded-xl shadow-lg text-lg"
            whileHover={{ scale: 1.05, boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)' }}
            whileTap={{ scale: 0.95 }}
          >
            Get Started Now
          </motion.button>
        </motion.div>
      </div>
    </section>
  )
}
