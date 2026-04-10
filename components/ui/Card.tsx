'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { fadeInUp } from '@/lib/animations'

interface CardProps {
  children: React.ReactNode
  className?: string
  delay?: number
  hover?: boolean
  onClick?: () => void
}

export function Card({ children, className = '', delay = 0, hover = true, onClick }: CardProps) {
  const hoverEffect = hover ? {
    whileHover: {
      y: -8,
      boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)'
    }
  } : {}

  return (
    <motion.div
      className={`bg-white rounded-2xl shadow-lg ${className} ${onClick ? 'cursor-pointer' : ''}`}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-100px' }}
      variants={fadeInUp}
      transition={{ duration: 0.5, delay }}
      {...hoverEffect}
      onClick={onClick}
    >
      {children}
    </motion.div>
  )
}
