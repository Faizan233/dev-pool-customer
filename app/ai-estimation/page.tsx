'use client';

import { motion } from 'framer-motion';
import { useTranslations } from 'next-intl';
import { Droplet, Wrench, ArrowRight, ShoppingBag } from 'lucide-react';
import Link from 'next/link';
import DashboardLayout from '@/components/dashboard/DashboardLayout';

export default function AIEstimationPage() {
  const t = useTranslations('aiEstimation');
  const tCommon = useTranslations('common');

  const estimationTypes = [
    {
      icon: Droplet,
      titleKey: 'cards.maintenance.title',
      descriptionKey: 'cards.maintenance.description',
      features: [
        'cards.maintenance.features.photoAnalysis',
        'cards.maintenance.features.healthScore',
        'cards.maintenance.features.recommendations',
        'cards.maintenance.features.costEstimate'
      ],
      href: '/ai-estimation/maintenance',
      gradient: 'from-sky-500 to-cyan-500'
    },
    {
      icon: Wrench,
      titleKey: 'cards.construction.title',
      descriptionKey: 'cards.construction.description',
      features: [
        'cards.construction.features.designOptions',
        'cards.construction.features.sizeCalculator',
        'cards.construction.features.equipment',
        'cards.construction.features.costBreakdown'
      ],
      href: '/ai-estimation/construction',
      gradient: 'from-purple-500 to-pink-500'
    },
    {
      icon: ShoppingBag,
      titleKey: 'cards.equipment.title',
      descriptionKey: 'cards.equipment.description',
      features: [
        'cards.equipment.features.categoryBrowse',
        'cards.equipment.features.priceComparison',
        'cards.equipment.features.providerMatching',
        'cards.equipment.features.recommendations'
      ],
      href: '/ai-estimation/equipment',
      gradient: 'from-orange-500 to-red-500'
    }
  ];

  return (
    <DashboardLayout>
      <div className="max-w-6xl mx-auto space-y-12 py-2">
        {/* Page Header */}
        <div className="text-center">
          <h1 className="text-4xl font-semibold text-slate-900 mb-3 tracking-tight">{t('title')}</h1>
          <p className="text-lg text-slate-500">{t('subtitle')}</p>
        </div>

        {/* Estimation Type Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {estimationTypes.map((type, index) => {
            const Icon = type.icon;
            return (
              <Link key={index} href={type.href}>
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ y: -2 }}
                  className="bg-white border border-slate-200 rounded-xl overflow-hidden hover:border-slate-300 hover:shadow-md transition-all cursor-pointer"
                >
                  {/* Gradient Header */}
                  <div className={`bg-gradient-to-br ${type.gradient} p-8 text-white`}>
                    <div className="w-14 h-14 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center mb-4">
                      <Icon className="w-7 h-7" />
                    </div>
                    <h2 className="text-2xl font-semibold mb-2 text-white">{t(type.titleKey)}</h2>
                    <p className="text-white/90 text-sm">{t(type.descriptionKey)}</p>
                  </div>

                  {/* Features List */}
                  <div className="p-6">
                    <p className="text-xs font-medium text-slate-500 mb-3 uppercase tracking-wide">{t('whatsIncluded')}</p>
                    <ul className="space-y-2.5 mb-6">
                      {type.features.map((featureKey, idx) => (
                        <li key={idx} className="flex items-center gap-2.5">
                          <div className="w-1.5 h-1.5 bg-slate-400 rounded-full flex-shrink-0" />
                          <span className="text-sm text-slate-600">{t(featureKey)}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="flex items-center gap-2 text-sm font-medium text-slate-900 group-hover:gap-3 transition-all">
                      {tCommon('getStarted')} <ArrowRight className="w-4 h-4" />
                    </div>
                  </div>
                </motion.div>
              </Link>
            );
          })}
        </div>

        {/* Info Section */}
        <div className="bg-slate-50 border border-slate-100 rounded-xl p-8 text-center">
          <h3 className="text-lg font-semibold text-slate-900 mb-2">{t('howItWorks.title')}</h3>
          <p className="text-sm text-slate-600 max-w-2xl mx-auto leading-relaxed">
            {t('howItWorks.description')}
          </p>
        </div>
      </div>
    </DashboardLayout>
  );
}
