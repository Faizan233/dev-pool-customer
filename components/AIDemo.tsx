'use client'

import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Image from 'next/image'
import { AlertCircle, CheckCircle, Zap, DollarSign, Upload } from 'lucide-react'
import { Button } from './ui/Button'
import { slideInFromLeft } from '@/lib/animations'

interface AIResult {
  id: number
  type: 'success' | 'warning' | 'info'
  title: string
  description: string
  icon: React.ReactNode
}

const demoResults: AIResult[] = [
  {
    id: 1,
    type: 'success',
    title: 'Pool Structure',
    description: 'Excellent condition, no visible cracks or damage',
    icon: <CheckCircle className="w-5 h-5" />
  },
  {
    id: 2,
    type: 'warning',
    title: 'Water Clarity',
    description: 'Slight algae buildup detected, chemical treatment recommended',
    icon: <AlertCircle className="w-5 h-5" />
  },
  {
    id: 3,
    type: 'info',
    title: 'Equipment Status',
    description: 'Filter needs cleaning, pump functioning normally',
    icon: <Zap className="w-5 h-5" />
  }
]

const hotspots = [
  { id: 1, x: '30%', y: '40%', resultId: 1 },
  { id: 2, x: '60%', y: '35%', resultId: 2 },
  { id: 3, x: '75%', y: '60%', resultId: 3 }
]

export function AIDemo() {
  const [showResults, setShowResults] = useState(false)
  const [selectedResult, setSelectedResult] = useState<number | null>(null)

  const handleTryDemo = () => {
    setShowResults(true)
    setSelectedResult(null)
  }

  return (
    <section className="py-20 md:py-32 bg-white">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 mb-4 px-4">
            See Our AI in Action
          </h2>
          <p className="text-lg md:text-xl text-slate-600 px-4">
            Upload a photo and get instant pool analysis
          </p>
        </motion.div>

        {/* Demo Container */}
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-8 items-start">
            {/* Pool Image with Hotspots */}
            <motion.div
              className="relative"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <Image
                  src="https://images.unsplash.com/photo-1523217582562-09d0def993a6?q=80&w=2080"
                  alt="Pool for AI analysis"
                  width={800}
                  height={600}
                  className="w-full h-auto"
                />

                {/* Hotspots */}
                {showResults && hotspots.map((hotspot) => (
                  <motion.button
                    key={hotspot.id}
                    className={`absolute w-8 h-8 rounded-full border-4 border-white cursor-pointer
                      ${selectedResult === hotspot.resultId ? 'bg-sky-500' : 'bg-yellow-400'}
                      shadow-lg`}
                    style={{
                      left: hotspot.x,
                      top: hotspot.y,
                      transform: 'translate(-50%, -50%)'
                    }}
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{
                      scale: 1,
                      opacity: 1,
                    }}
                    transition={{ delay: hotspot.id * 0.2 }}
                    whileHover={{ scale: 1.3 }}
                    onClick={() => setSelectedResult(
                      selectedResult === hotspot.resultId ? null : hotspot.resultId
                    )}
                  >
                    <motion.div
                      className="absolute inset-0 rounded-full bg-yellow-400 opacity-50"
                      animate={{
                        scale: [1, 1.5, 1],
                        opacity: [0.5, 0, 0.5]
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        ease: 'easeInOut'
                      }}
                    />
                  </motion.button>
                ))}
              </div>

              {/* Action Buttons */}
              <div className="mt-6 flex flex-col sm:flex-row gap-4">
                <Button
                  variant={showResults ? 'outline' : 'primary'}
                  size="lg"
                  onClick={handleTryDemo}
                  className="flex-1"
                >
                  {showResults ? 'Reset Demo' : 'Try Demo Analysis'}
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  icon={<Upload className="w-5 h-5" />}
                  className="flex-1"
                >
                  Upload Your Pool
                </Button>
              </div>
            </motion.div>

            {/* AI Results Panel */}
            <div className="lg:sticky lg:top-24">
              <AnimatePresence mode="wait">
                {!showResults ? (
                  <motion.div
                    key="placeholder"
                    className="bg-gradient-to-br from-sky-50 to-cyan-50 rounded-2xl p-8 md:p-10
                      border-2 border-dashed border-sky-200 text-center"
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 50 }}
                  >
                    <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-r from-sky-500 to-cyan-500
                      rounded-full flex items-center justify-center">
                      <Zap className="w-10 h-10 text-white" />
                    </div>
                    <h3 className="text-2xl font-bold text-dark-text mb-4">
                      AI Analysis Ready
                    </h3>
                    <p className="text-body-text mb-6">
                      Click &quot;Try Demo Analysis&quot; to see how our AI detects pool issues
                      and recommends solutions in seconds.
                    </p>
                  </motion.div>
                ) : (
                  <motion.div
                    key="results"
                    className="bg-white rounded-2xl p-8 shadow-2xl border border-gray-100"
                    variants={slideInFromLeft}
                    initial="hidden"
                    animate="visible"
                  >
                    <div className="flex items-center gap-3 mb-6">
                      <div className="w-10 h-10 bg-gradient-to-r from-sky-500 to-cyan-500
                        rounded-full flex items-center justify-center">
                        <CheckCircle className="w-6 h-6 text-white" />
                      </div>
                      <h3 className="text-2xl font-bold text-dark-text">
                        AI Analysis Results
                      </h3>
                    </div>

                    {/* Results List */}
                    <div className="space-y-4 mb-6">
                      {demoResults.map((result, index) => (
                        <motion.div
                          key={result.id}
                          className={`p-4 rounded-xl border-2 transition-all cursor-pointer
                            ${selectedResult === result.id
                              ? 'border-sky-500 bg-sky-50'
                              : 'border-gray-200 hover:border-sky-300'
                            }`}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: index * 0.15 }}
                          onClick={() => setSelectedResult(
                            selectedResult === result.id ? null : result.id
                          )}
                        >
                          <div className="flex items-start gap-3">
                            <div className={`p-2 rounded-lg ${
                              result.type === 'success' ? 'bg-green-100 text-success-green' :
                              result.type === 'warning' ? 'bg-yellow-100 text-warning-orange' :
                              'bg-blue-100 text-sky-500'
                            }`}>
                              {result.icon}
                            </div>
                            <div className="flex-1">
                              <h4 className="font-semibold text-dark-text mb-1">
                                {result.title}
                              </h4>
                              <p className="text-sm text-body-text">
                                {result.description}
                              </p>
                            </div>
                          </div>
                        </motion.div>
                      ))}
                    </div>

                    {/* Pricing Estimate */}
                    <motion.div
                      className="bg-gradient-to-r from-sky-50 to-cyan-50 rounded-xl p-6"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.5 }}
                    >
                      <div className="flex items-center gap-2 mb-3">
                        <DollarSign className="w-5 h-5 text-sky-600" />
                        <span className="font-semibold text-dark-text">
                          Estimated Service Cost
                        </span>
                      </div>
                      <p className="text-3xl font-bold text-sky-600 mb-4">
                        $150 - $250
                      </p>
                      <Button variant="primary" size="lg" fullWidth>
                        Book Service Now
                      </Button>
                    </motion.div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
