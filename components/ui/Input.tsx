'use client'

import React from 'react'
import { motion } from 'framer-motion'

interface InputProps {
  label?: string
  error?: string
  icon?: React.ReactNode
  className?: string
  type?: string
  placeholder?: string
  value?: string
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void
  disabled?: boolean
  required?: boolean
  name?: string
}

export function Input({
  label,
  error,
  icon,
  className = '',
  type = 'text',
  placeholder,
  value,
  onChange,
  disabled,
  required,
  name
}: InputProps) {
  return (
    <div className="w-full">
      {label && (
        <label className="block text-sm font-medium text-slate-900 mb-2">
          {label}
        </label>
      )}
      <div className="relative">
        {icon && (
          <div className="absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-600">
            {icon}
          </div>
        )}
        <motion.input
          type={type}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          disabled={disabled}
          required={required}
          name={name}
          className={`
            w-full px-4 py-3 rounded-xl border-2 border-gray-200
            focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-500/20
            transition-all duration-300
            ${icon ? 'pl-12' : ''}
            ${error ? 'border-red-500' : ''}
            ${className}
          `}
          whileFocus={{ scale: 1.01 }}
        />
      </div>
      {error && (
        <p className="mt-1 text-sm text-red-500">{error}</p>
      )}
    </div>
  )
}

interface SelectProps {
  label?: string
  error?: string
  icon?: React.ReactNode
  options: { value: string; label: string }[]
  className?: string
  value?: string
  onChange?: (e: React.ChangeEvent<HTMLSelectElement>) => void
  disabled?: boolean
  required?: boolean
  name?: string
}

export function Select({
  label,
  error,
  icon,
  options,
  className = '',
  value,
  onChange,
  disabled,
  required,
  name
}: SelectProps) {
  return (
    <div className="w-full">
      {label && (
        <label className="block text-sm font-medium text-slate-900 mb-2">
          {label}
        </label>
      )}
      <div className="relative">
        {icon && (
          <div className="absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-600 z-10">
            {icon}
          </div>
        )}
        <motion.select
          value={value}
          onChange={onChange}
          disabled={disabled}
          required={required}
          name={name}
          className={`
            w-full px-4 py-3 rounded-xl border-2 border-gray-200
            focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-500/20
            transition-all duration-300 appearance-none bg-white
            ${icon ? 'pl-12' : ''}
            ${error ? 'border-red-500' : ''}
            ${className}
          `}
          whileFocus={{ scale: 1.01 }}
        >
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </motion.select>
        <div className="absolute right-4 top-1/2 transform -translate-y-1/2 pointer-events-none">
          <svg className="w-5 h-5 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </div>
      {error && (
        <p className="mt-1 text-sm text-red-500">{error}</p>
      )}
    </div>
  )
}
