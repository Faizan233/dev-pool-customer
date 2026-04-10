'use client'

import React, { useState } from 'react'
import { motion } from 'framer-motion'
import Image from 'next/image'
import { MapPin, Wrench, Search, Camera, Star } from 'lucide-react'
import { Button } from './ui/Button'
import { Select } from './ui/Input'
import { fadeInUp, scaleIn } from '@/lib/animations'

const locations = [
  { value: '', label: 'Select your location' },
  { value: 'miami', label: 'Miami, FL' },
  { value: 'orlando', label: 'Orlando, FL' },
  { value: 'tampa', label: 'Tampa, FL' },
  { value: 'jacksonville', label: 'Jacksonville, FL' },
]

const services = [
  { value: '', label: 'What do you need?' },
  { value: 'cleaning', label: 'Regular Cleaning' },
  { value: 'maintenance', label: 'Maintenance' },
  { value: 'repair', label: 'Equipment Repair' },
  { value: 'construction', label: 'New Pool Build' },
  { value: 'chemical', label: 'Chemical Balancing' },
]

export function Hero() {
  const [location, setLocation] = useState('')
  const [service, setService] = useState('')

  const handleSearch = () => {
    console.log('Searching for:', { location, service })
  }

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-24 md:pt-20">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1575429198097-0414ec08e8cd?q=80&w=2070"
          alt="Luxury pool"
          fill
          className="object-cover"
          priority
        />
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-sky-900/90 to-cyan-900/90" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 py-8 md:py-20 w-full">
        <div className="max-w-5xl mx-auto w-full">
          {/* Headline */}
          <motion.div
            className="text-center mb-8 md:mb-12"
            initial="hidden"
            animate="visible"
            variants={{
              visible: {
                transition: {
                  staggerChildren: 0.15
                }
              }
            }}
          >
            <motion.h1
              className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-white mb-4 md:mb-6 px-4"
              variants={fadeInUp}
            >
              Find Your Perfect Pool Expert
            </motion.h1>
            <motion.p
              className="text-base sm:text-lg md:text-xl lg:text-2xl text-white/90 mb-4 px-4"
              variants={fadeInUp}
            >
              Instant AI analysis • Verified professionals
            </motion.p>
          </motion.div>

          {/* Search Card */}
          <motion.div
            className="bg-white/95 backdrop-blur-md rounded-2xl p-6 md:p-10 shadow-2xl"
            variants={scaleIn}
            initial="hidden"
            animate="visible"
            transition={{ delay: 0.3 }}
          >
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 bg-gradient-to-r from-sky-500 to-cyan-500 rounded-full flex items-center justify-center">
                <Wrench className="w-4 h-4 text-white" />
              </div>
              <h3 className="text-lg md:text-xl font-semibold text-slate-900">
                What do you need help with?
              </h3>
            </div>

            {/* Search Form */}
            <div className="grid md:grid-cols-2 gap-4 mb-6">
              <Select
                icon={<MapPin className="w-5 h-5" />}
                options={locations}
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="text-base"
              />
              <Select
                icon={<Wrench className="w-5 h-5" />}
                options={services}
                value={service}
                onChange={(e) => setService(e.target.value)}
                className="text-base"
              />
            </div>

            {/* Search Button */}
            <Button
              variant="primary"
              size="lg"
              fullWidth
              icon={<Search className="w-5 h-5" />}
              onClick={handleSearch}
              className="mb-4"
            >
              Find Providers
            </Button>

            {/* Or Divider */}
            <div className="relative mb-4">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-300" />
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-4 bg-white text-body-text">or</span>
              </div>
            </div>

            {/* Upload Button */}
            <motion.button
              className="w-full py-4 border-2 border-dashed border-sky-300 rounded-xl
                hover:border-sky-500 hover:bg-sky-50 transition-all duration-300
                flex items-center justify-center gap-2 md:gap-3 group"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <motion.div
                animate={{
                  scale: [1, 1.2, 1],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: 'easeInOut'
                }}
              >
                <Camera className="w-5 h-5 md:w-6 md:h-6 text-sky-500" />
              </motion.div>
              <span className="text-sky-600 font-semibold text-sm md:text-base lg:text-lg">
                <span className="hidden sm:inline">Upload Pool Photo for AI Analysis</span>
                <span className="sm:hidden">Upload Photo for AI</span>
              </span>
            </motion.button>
          </motion.div>

          {/* Trust Badges */}
          <motion.div
            className="text-center mt-6 md:mt-8 px-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
          >
            <p className="text-white/90 text-sm md:text-base lg:text-lg mb-2">
              Trusted by 10,000+ pool owners
            </p>
            <div className="flex flex-wrap items-center justify-center gap-1">
              {[...Array(5)].map((_, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.7 + i * 0.1 }}
                >
                  <Star className="w-4 h-4 md:w-5 md:h-5 lg:w-6 lg:h-6 fill-yellow-400 text-yellow-400" />
                </motion.div>
              ))}
              <span className="ml-2 text-white font-semibold text-sm md:text-base lg:text-lg whitespace-nowrap">
                4.9/5
              </span>
              <span className="text-white/80 ml-1 text-xs md:text-sm lg:text-base whitespace-nowrap">
                (2,847 reviews)
              </span>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        animate={{
          y: [0, 10, 0],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: 'easeInOut'
        }}
      >
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center pt-2">
          <div className="w-1 h-2 bg-white/50 rounded-full" />
        </div>
      </motion.div>
    </section>
  )
}
