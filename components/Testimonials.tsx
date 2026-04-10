'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { Star, Quote } from 'lucide-react'
import { fadeInLeft, staggerContainer } from '@/lib/animations'

interface Testimonial {
  name: string
  location: string
  rating: number
  text: string
  avatar: string
}

const testimonials: Testimonial[] = [
  {
    name: 'Sarah Mitchell',
    location: 'Miami, FL',
    rating: 5,
    text: 'Transformed my pool in just one visit! The technician was professional, explained everything clearly, and left the pool sparkling. Highly recommend!',
    avatar: '👩‍💼'
  },
  {
    name: 'John Davidson',
    location: 'Orlando, FL',
    rating: 5,
    text: 'Fixed my filter same day. Super professional service and fair pricing. The AI analysis feature helped identify the issue before the tech even arrived!',
    avatar: '👨‍💻'
  },
  {
    name: 'Maria Lopez',
    location: 'Tampa, FL',
    rating: 5,
    text: 'Fair pricing, great service, and very reliable. I love that I can schedule everything through the app. Makes pool maintenance so much easier!',
    avatar: '👩'
  }
]

export function Testimonials() {
  return (
    <section className="py-20 md:py-32 bg-gradient-to-b from-white to-sky-50">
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
            What Pool Owners Say About Us
          </h2>
          <p className="text-lg md:text-xl text-slate-600 px-4">
            Join thousands of satisfied customers
          </p>
        </motion.div>

        {/* Testimonials Grid */}
        <motion.div
          className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              className="bg-white rounded-2xl p-8 shadow-lg relative"
              variants={fadeInLeft}
              transition={{ delay: index * 0.15 }}
              whileHover={{
                y: -8,
                boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)'
              }}
            >
              {/* Quote Icon */}
              <div className="absolute top-6 right-6 opacity-10">
                <Quote className="w-16 h-16 text-sky-500" />
              </div>

              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, scale: 0 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 + index * 0.15 + i * 0.05 }}
                  >
                    <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  </motion.div>
                ))}
              </div>

              {/* Testimonial Text */}
              <p className="text-slate-600 italic mb-6 relative z-10">
                &ldquo;{testimonial.text}&rdquo;
              </p>

              {/* Customer Info */}
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-full bg-gradient-to-r from-sky-500 to-cyan-500
                  flex items-center justify-center text-2xl">
                  {testimonial.avatar}
                </div>
                <div>
                  <div className="font-semibold text-slate-900">
                    {testimonial.name}
                  </div>
                  <div className="text-sm text-slate-600">
                    {testimonial.location}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Trust Indicator */}
        <motion.div
          className="text-center mt-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
        >
          <p className="text-body-text">
            <span className="font-bold text-sky-600">2,847+</span> verified reviews
            from pool owners across the US
          </p>
        </motion.div>
      </div>
    </section>
  )
}
