'use client'

import React from 'react'
import { motion, HTMLMotionProps } from 'framer-motion'
import { buttonTap } from '@/lib/animations'

interface ButtonProps {
  variant?: 'primary' | 'secondary' | 'outline' | 'white'
  size?: 'sm' | 'md' | 'lg'
  children: React.ReactNode
  fullWidth?: boolean
  icon?: React.ReactNode
  className?: string
  onClick?: () => void
  disabled?: boolean
  type?: 'button' | 'submit' | 'reset'
}

export function Button({
  variant = 'primary',
  size = 'md',
  children,
  fullWidth = false,
  icon,
  className = '',
  onClick,
  disabled,
  type = 'button',
}: ButtonProps) {
  const baseStyles = 'font-semibold rounded-xl transition-all duration-300 inline-flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed'

  const variants = {
    primary: 'bg-gradient-to-r from-sky-500 to-cyan-500 text-white shadow-lg hover:shadow-xl',
    secondary: 'bg-sky-600 text-white shadow-lg hover:shadow-xl hover:bg-sky-700',
    outline: 'bg-white text-sky-600 border-2 border-sky-500 hover:bg-sky-50',
    white: 'bg-white text-sky-600 shadow-lg hover:shadow-xl'
  }

  const sizes = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg'
  }

  const widthClass = fullWidth ? 'w-full' : ''

  return (
    <motion.button
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${widthClass} ${className}`}
      {...buttonTap}
      onClick={onClick}
      disabled={disabled}
      type={type}
    >
      {children}
      {icon && <span>{icon}</span>}
    </motion.button>
  )
}
