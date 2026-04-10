'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { X, Zap, Check, Crown, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { subscriptionPlans, mockUserSubscription } from '@/lib/mockData';

interface UpgradeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function UpgradeModal({ isOpen, onClose }: UpgradeModalProps) {
  const currentPlan = subscriptionPlans.find(p => p.id === mockUserSubscription.planId);
  const recommendedPlan = subscriptionPlans.find(p => p.id === 'pro');

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/50 z-50"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
          >
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden">
              {/* Header */}
              <div className="relative bg-gradient-to-br from-pool-blue to-pool-cyan p-6 text-white">
                <button
                  onClick={onClose}
                  className="absolute top-4 right-4 p-1 hover:bg-white/20 rounded-lg transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>

                <div className="flex items-center gap-3 mb-3">
                  <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                    <Zap className="w-6 h-6" />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold">AI Check Limit Reached</h2>
                    <p className="text-sm text-white/80">Upgrade to continue analyzing</p>
                  </div>
                </div>

                {/* Usage Info */}
                <div className="bg-white/10 rounded-lg p-4">
                  <div className="flex justify-between text-sm mb-2">
                    <span>Monthly AI Checks Used</span>
                    <span className="font-semibold">
                      {mockUserSubscription.aiChecksUsed} / {mockUserSubscription.aiChecksTotal}
                    </span>
                  </div>
                  <div className="h-2 bg-white/20 rounded-full overflow-hidden">
                    <div className="h-full bg-white rounded-full w-full" />
                  </div>
                  <p className="text-xs text-white/70 mt-2">
                    Your {currentPlan?.name} plan includes {mockUserSubscription.aiChecksTotal} AI checks per month
                  </p>
                </div>
              </div>

              {/* Body */}
              <div className="p-6">
                <h3 className="font-semibold text-slate-900 mb-4">Upgrade to Pro for more AI checks</h3>

                {/* Recommended Plan */}
                {recommendedPlan && (
                  <div className="border-2 border-pool-blue rounded-xl p-4 mb-4 bg-pool-blue/5">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center gap-2">
                        <Crown className="w-5 h-5 text-pool-blue" />
                        <span className="font-bold text-slate-900">{recommendedPlan.name}</span>
                        <span className="px-2 py-0.5 bg-pool-blue text-white text-xs font-semibold rounded-full">
                          Recommended
                        </span>
                      </div>
                      <div className="text-right">
                        <p className="text-2xl font-bold text-slate-900">${recommendedPlan.price}</p>
                        <p className="text-xs text-slate-500">/month</p>
                      </div>
                    </div>

                    <ul className="space-y-2 mb-4">
                      {recommendedPlan.features.slice(0, 4).map((feature, idx) => (
                        <li key={idx} className="flex items-center gap-2 text-sm text-slate-600">
                          <Check className="w-4 h-4 text-green-500 flex-shrink-0" />
                          {feature}
                        </li>
                      ))}
                    </ul>

                    <button className="w-full py-3 bg-gradient-primary text-white rounded-lg font-semibold hover:shadow-lg transition-all flex items-center justify-center gap-2">
                      Upgrade to Pro
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                )}

                {/* Other Options */}
                <div className="flex items-center justify-between text-sm">
                  <Link
                    href="/pricing"
                    onClick={onClose}
                    className="text-pool-blue hover:text-pool-dark font-medium"
                  >
                    View all plans
                  </Link>
                  <button
                    onClick={onClose}
                    className="text-slate-500 hover:text-slate-700"
                  >
                    Maybe later
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
