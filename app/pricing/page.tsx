'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { useTranslations } from 'next-intl';
import { Check, Sparkles, Zap, Crown, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import DashboardLayout from '@/components/dashboard/DashboardLayout';
import { subscriptionPlans, mockUserSubscription } from '@/lib/mockData';

export default function PricingPage() {
  const t = useTranslations('pricing');
  const [billingPeriod, setBillingPeriod] = useState<'month' | 'year'>('month');
  const currentPlan = mockUserSubscription;

  const getPlanIcon = (planId: string) => {
    switch (planId) {
      case 'free': return null;
      case 'basic': return <Zap className="w-5 h-5" />;
      case 'pro': return <Sparkles className="w-5 h-5" />;
      case 'unlimited': return <Crown className="w-5 h-5" />;
      default: return null;
    }
  };

  const getYearlyPrice = (monthlyPrice: number) => {
    return (monthlyPrice * 12 * 0.8).toFixed(2); // 20% discount for yearly
  };

  return (
    <DashboardLayout>
      <div className="max-w-6xl mx-auto space-y-8 py-2">
        {/* Page Header */}
        <div className="text-center">
          <h1 className="text-4xl font-semibold text-slate-900 mb-3 tracking-tight">
            {t('title')}
          </h1>
          <p className="text-lg text-slate-500 max-w-2xl mx-auto">
            {t('subtitle')}
          </p>
        </div>

        {/* Current Plan Banner */}
        {currentPlan && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-gradient-to-r from-pool-blue to-pool-cyan rounded-xl p-4 text-white"
          >
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center">
                  <Zap className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-semibold">{t('currentPlan')}: {currentPlan.planName}</p>
                  <p className="text-sm text-white/80">
                    {currentPlan.aiChecksUsed} of {currentPlan.aiChecksTotal} {t('aiChecksUsed')}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-32 h-2 bg-white/20 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-white rounded-full"
                    style={{ width: `${(currentPlan.aiChecksUsed / (currentPlan.aiChecksTotal as number)) * 100}%` }}
                  />
                </div>
                <span className="text-sm font-medium">
                  {currentPlan.aiChecksTotal === 'unlimited' ? t('unlimited') : `${currentPlan.aiChecksTotal - currentPlan.aiChecksUsed} ${t('left')}`}
                </span>
              </div>
            </div>
          </motion.div>
        )}

        {/* Billing Toggle */}
        <div className="flex items-center justify-center gap-4">
          <span className={`text-sm font-medium ${billingPeriod === 'month' ? 'text-slate-900' : 'text-slate-500'}`}>
            {t('monthly')}
          </span>
          <button
            onClick={() => setBillingPeriod(billingPeriod === 'month' ? 'year' : 'month')}
            className="relative w-14 h-7 bg-slate-200 rounded-full transition-colors"
          >
            <motion.div
              animate={{ x: billingPeriod === 'year' ? 28 : 2 }}
              className="absolute top-1 w-5 h-5 bg-pool-blue rounded-full"
            />
          </button>
          <span className={`text-sm font-medium ${billingPeriod === 'year' ? 'text-slate-900' : 'text-slate-500'}`}>
            {t('yearly')}
          </span>
          {billingPeriod === 'year' && (
            <span className="px-2 py-1 bg-green-100 text-green-700 text-xs font-semibold rounded-full">
              {t('savePercent')}
            </span>
          )}
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {subscriptionPlans.map((plan, index) => {
            const isCurrentPlan = plan.id === currentPlan.planId;
            const price = billingPeriod === 'month' ? plan.price : Number(getYearlyPrice(plan.price));

            return (
              <motion.div
                key={plan.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className={`relative bg-white rounded-xl border-2 overflow-hidden transition-all hover:shadow-lg ${
                  plan.popular
                    ? 'border-pool-blue shadow-lg'
                    : isCurrentPlan
                      ? 'border-green-500'
                      : 'border-slate-200'
                }`}
              >
                {/* Popular Badge */}
                {plan.popular && (
                  <div className="absolute top-0 right-0 bg-pool-blue text-white text-xs font-semibold px-3 py-1 rounded-bl-lg">
                    {t('mostPopular')}
                  </div>
                )}

                {/* Current Plan Badge */}
                {isCurrentPlan && (
                  <div className="absolute top-0 left-0 bg-green-500 text-white text-xs font-semibold px-3 py-1 rounded-br-lg">
                    {t('currentPlan')}
                  </div>
                )}

                <div className="p-6">
                  {/* Plan Header */}
                  <div className="mb-6">
                    <div className="flex items-center gap-2 mb-2">
                      {getPlanIcon(plan.id) && (
                        <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                          plan.popular ? 'bg-pool-blue/10 text-pool-blue' : 'bg-slate-100 text-slate-600'
                        }`}>
                          {getPlanIcon(plan.id)}
                        </div>
                      )}
                      <h3 className="text-xl font-bold text-slate-900">{plan.name}</h3>
                    </div>

                    <div className="flex items-baseline gap-1">
                      <span className="text-4xl font-bold text-slate-900">
                        ${billingPeriod === 'month' ? plan.price : getYearlyPrice(plan.price)}
                      </span>
                      <span className="text-slate-500">
                        {billingPeriod === 'month' ? t('perMonth') : t('perYear')}
                      </span>
                    </div>

                    <p className="text-sm text-slate-600 mt-2">
                      {plan.aiChecks === 'unlimited'
                        ? `${t('unlimited')} ${t('aiAnalyses')}`
                        : `${plan.aiChecks} ${t('aiAnalyses')}/month`}
                    </p>
                  </div>

                  {/* Features */}
                  <ul className="space-y-3 mb-6">
                    {plan.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <Check className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                        <span className="text-sm text-slate-600">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  {/* CTA Button */}
                  <button
                    disabled={isCurrentPlan}
                    className={`w-full py-3 rounded-lg font-semibold transition-all flex items-center justify-center gap-2 ${
                      isCurrentPlan
                        ? 'bg-slate-100 text-slate-400 cursor-not-allowed'
                        : plan.popular
                          ? 'bg-gradient-primary text-white hover:shadow-lg'
                          : 'border-2 border-slate-200 text-slate-700 hover:border-pool-blue hover:text-pool-blue'
                    }`}
                  >
                    {isCurrentPlan ? (
                      t('currentPlan')
                    ) : plan.price === 0 ? (
                      t('downgrade')
                    ) : (
                      <>
                        {t('upgrade')}
                        <ArrowRight className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* FAQ Section */}
        <div className="bg-white rounded-xl border border-slate-200 p-6 mt-8">
          <h2 className="text-xl font-bold text-slate-900 mb-4">{t('faq.title')}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-semibold text-slate-900 mb-1">{t('faq.cancelAnytime')}</h3>
              <p className="text-sm text-slate-600">
                {t('faq.cancelAnswer')}
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-slate-900 mb-1">{t('faq.runOut')}</h3>
              <p className="text-sm text-slate-600">
                {t('faq.runOutAnswer')}
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-slate-900 mb-1">{t('faq.rollover')}</h3>
              <p className="text-sm text-slate-600">
                {t('faq.rolloverAnswer')}
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-slate-900 mb-1">{t('faq.changePlan')}</h3>
              <p className="text-sm text-slate-600">
                {t('faq.changePlanAnswer')}
              </p>
            </div>
          </div>
        </div>

        {/* Contact Section */}
        <div className="text-center py-6">
          <p className="text-slate-600 mb-2">{t('customPlan')}</p>
          <Link href="/support" className="text-pool-blue hover:text-pool-dark font-semibold">
            {t('contactSales')}
          </Link>
        </div>
      </div>
    </DashboardLayout>
  );
}
