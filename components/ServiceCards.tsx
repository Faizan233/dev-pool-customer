'use client'

import React from 'react'
import { motion } from 'framer-motion'
import Image from 'next/image'
import { ArrowRight } from 'lucide-react'
import { fadeInUp, imageZoom } from '@/lib/animations'

interface Service {
  title: string
  description: string
  price: string
  image: string
  features: string[]
}

const services: Service[] = [
  {
    title: 'Regular Cleaning',
    description: 'Keep your pool sparkling clean year-round',
    price: 'From $99',
    image: 'https://images.unsplash.com/photo-1519420573924-65fcd45245f8?q=80&w=800',
    features: ['Weekly maintenance', 'Debris removal', 'Surface cleaning']
  },
  {
    title: 'Chemical Balance',
    description: 'Perfect water chemistry for safe swimming',
    price: 'From $75',
    image: 'https://images.unsplash.com/photo-1560969184-10fe8719e047?q=80&w=800',
    features: ['pH testing', 'Chemical adjustment', 'Water treatment']
  },
  {
    title: 'Equipment Repair',
    description: 'Fast fixes for pumps, filters, and heaters',
    price: 'From $150',
    image: 'https://images.unsplash.com/photo-1581579438747-1dc8d17bbce4?q=80&w=800',
    features: ['Pump repair', 'Filter replacement', 'Leak detection']
  },
  {
    title: 'New Pool Build',
    description: 'Custom pool design and construction',
    price: 'Get Quote',
    image: 'https://images.unsplash.com/photo-1578991624414-276ef23a534f?q=80&w=800',
    features: ['Design consultation', 'Permitting', 'Full installation']
  }
]

export function ServiceCards() {
  return (
    <section id="services" className="py-20 md:py-32 bg-gradient-to-b from-white to-sky-50">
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
            Popular Pool Services
          </h2>
          <p className="text-lg md:text-xl text-slate-600 px-4">
            Professional care for every pool need
          </p>
        </motion.div>

        {/* Service Cards Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              className="group bg-white rounded-xl overflow-hidden shadow-lg cursor-pointer"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-100px' }}
              variants={fadeInUp}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{
                y: -8,
                boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)'
              }}
            >
              {/* Image */}
              <div className="relative h-48 overflow-hidden">
                <motion.div
                  variants={imageZoom}
                  initial="rest"
                  whileHover="hover"
                  className="relative w-full h-full"
                >
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    className="object-cover"
                  />
                </motion.div>
                {/* Price Tag */}
                <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-sm
                  px-4 py-2 rounded-full shadow-lg">
                  <span className="text-sky-600 font-bold">{service.price}</span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-dark-text mb-2">
                  {service.title}
                </h3>
                <p className="text-body-text mb-4">
                  {service.description}
                </p>

                {/* Features */}
                <ul className="space-y-2 mb-6">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center text-sm text-body-text">
                      <div className="w-1.5 h-1.5 rounded-full bg-sky-500 mr-2" />
                      {feature}
                    </li>
                  ))}
                </ul>

                {/* CTA Button */}
                <motion.button
                  className="w-full flex items-center justify-center gap-2 py-3 px-4
                    bg-sky-50 text-sky-600 font-semibold rounded-lg
                    group-hover:bg-gradient-to-r group-hover:from-sky-500 group-hover:to-cyan-500
                    group-hover:text-white transition-all duration-300"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  View Details
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* View All Button */}
        <motion.div
          className="text-center mt-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
        >
          <motion.button
            className="px-8 py-4 bg-white text-sky-600 border-2 border-sky-500
              font-semibold rounded-xl shadow-lg text-lg hover:bg-sky-50 transition-colors"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            View All Services
          </motion.button>
        </motion.div>
      </div>
    </section>
  )
}
