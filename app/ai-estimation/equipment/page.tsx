'use client';

import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslations } from 'next-intl';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Search,
  Flame,
  Droplets,
  Filter,
  Shield,
  Lightbulb,
  Layers,
  Scissors,
  ChevronRight,
  ExternalLink,
  Star
} from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import DashboardLayout from '@/components/dashboard/DashboardLayout';
import { mockProducts, equipmentCategories, getProductsByCategory, EquipmentCategory } from '@/lib/marketplaceData';

type Step = 1 | 2 | 3;
const TOTAL_STEPS = 3;

const categoryIcons: Record<string, React.ReactNode> = {
  'heating': <Flame className="w-6 h-6" />,
  'cleaning': <Droplets className="w-6 h-6" />,
  'chemical-systems': <Filter className="w-6 h-6" />,
  'filtration': <Layers className="w-6 h-6" />,
  'covers': <Shield className="w-6 h-6" />,
  'lighting': <Lightbulb className="w-6 h-6" />,
  'accessories': <Scissors className="w-6 h-6" />,
  'safety': <Shield className="w-6 h-6" />
};

export default function EquipmentQuotePage() {
  const t = useTranslations('aiEstimation.equipment');
  const tCommon = useTranslations('common');
  const router = useRouter();

  const [currentStep, setCurrentStep] = useState<Step>(1);
  const [selectedCategory, setSelectedCategory] = useState<EquipmentCategory | ''>('');
  const [poolDetails, setPoolDetails] = useState({
    size: 'medium',
    type: 'inground',
    currentIssues: [] as string[]
  });
  const [searchQuery, setSearchQuery] = useState('');

  const currencySymbol = tCommon('currencySymbol');

  // Get products for selected category
  const categoryProducts = useMemo(() => {
    if (!selectedCategory) return [];
    return getProductsByCategory(selectedCategory);
  }, [selectedCategory]);

  // Filter products by search query
  const filteredProducts = useMemo(() => {
    if (!searchQuery.trim()) return categoryProducts;
    const query = searchQuery.toLowerCase();
    return categoryProducts.filter(p =>
      p.name.toLowerCase().includes(query) ||
      p.description.toLowerCase().includes(query)
    );
  }, [categoryProducts, searchQuery]);

  // Get product count per category
  const getCategoryProductCount = (categoryId: EquipmentCategory) => {
    return mockProducts.filter(p => p.category === categoryId).length;
  };

  const progress = (currentStep / TOTAL_STEPS) * 100;

  const isStepComplete = (step: Step): boolean => {
    switch (step) {
      case 1: return !!selectedCategory;
      case 2: return !!poolDetails.size && !!poolDetails.type;
      case 3: return true;
      default: return false;
    }
  };

  const poolSizes = [
    { id: 'small', name: t('sizes.small'), description: t('sizes.smallDesc') },
    { id: 'medium', name: t('sizes.medium'), description: t('sizes.mediumDesc') },
    { id: 'large', name: t('sizes.large'), description: t('sizes.largeDesc') },
    { id: 'xlarge', name: t('sizes.xlarge'), description: t('sizes.xlargeDesc') }
  ];

  const poolTypes = [
    { id: 'inground', name: t('poolTypes.inground'), description: t('poolTypes.ingroundDesc') },
    { id: 'aboveground', name: t('poolTypes.aboveground'), description: t('poolTypes.abovegroundDesc') }
  ];

  const commonIssues = [
    { id: 'heating', label: t('issues.heating') },
    { id: 'waterClarity', label: t('issues.waterClarity') },
    { id: 'chemical', label: t('issues.chemical') },
    { id: 'debris', label: t('issues.debris') },
    { id: 'energy', label: t('issues.energy') },
    { id: 'maintenance', label: t('issues.maintenance') }
  ];

  return (
    <DashboardLayout>
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <Link
            href="/ai-estimation"
            className="inline-flex items-center gap-2 text-pool-blue hover:text-pool-dark font-semibold mb-4"
          >
            <ArrowLeft className="w-4 h-4" />
            {t('backToAI')}
          </Link>
          <h1 className="text-3xl font-bold text-slate-900 mb-2">{t('title')}</h1>
          <p className="text-slate-600">{t('subtitle')}</p>
        </div>

        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-slate-700">
              {t('step')} {currentStep} {t('of')} {TOTAL_STEPS}
            </span>
            <span className="text-sm text-slate-600">{Math.round(progress)}% {t('complete')}</span>
          </div>
          <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.5 }}
              className="h-full bg-gradient-to-r from-orange-500 to-red-500"
            />
          </div>
        </div>

        {/* Step Content */}
        <div className="bg-white rounded-xl shadow-md p-8">
          <AnimatePresence mode="wait">
            {/* Step 1: Select Category */}
            {currentStep === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-2">{t('selectCategory')}</h2>
                  <p className="text-slate-600">{t('selectCategoryDesc')}</p>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {equipmentCategories.map((category) => (
                    <motion.button
                      key={category.id}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => setSelectedCategory(category.id)}
                      className={`relative p-4 rounded-xl border-2 text-center transition-all ${
                        selectedCategory === category.id
                          ? 'border-orange-500 bg-orange-50 shadow-md'
                          : 'border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      {selectedCategory === category.id && (
                        <div className="absolute top-2 right-2 w-5 h-5 bg-orange-500 rounded-full flex items-center justify-center">
                          <Check className="w-3 h-3 text-white" />
                        </div>
                      )}
                      <div className={`w-12 h-12 rounded-xl mx-auto mb-3 flex items-center justify-center ${
                        selectedCategory === category.id
                          ? 'bg-orange-500 text-white'
                          : 'bg-slate-100 text-slate-600'
                      }`}>
                        {categoryIcons[category.id] || <Layers className="w-6 h-6" />}
                      </div>
                      <h3 className="font-semibold text-slate-900 text-sm">{category.name}</h3>
                      <p className="text-xs text-slate-500 mt-1">{getCategoryProductCount(category.id)} {t('products')}</p>
                    </motion.button>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Step 2: Pool Details */}
            {currentStep === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-2">{t('tellUsAboutPool')}</h2>
                  <p className="text-slate-600">{t('tellUsAboutPoolDesc')}</p>
                </div>

                {/* Pool Size */}
                <div>
                  <label className="block text-sm font-semibold text-slate-900 mb-3">{t('poolSize')}</label>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                    {poolSizes.map((size) => (
                      <button
                        key={size.id}
                        onClick={() => setPoolDetails({ ...poolDetails, size: size.id })}
                        className={`p-3 rounded-lg border-2 text-left transition-all ${
                          poolDetails.size === size.id
                            ? 'border-orange-500 bg-orange-50'
                            : 'border-slate-200 hover:border-slate-300'
                        }`}
                      >
                        <p className="font-semibold text-slate-900 text-sm">{size.name}</p>
                        <p className="text-xs text-slate-500">{size.description}</p>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Pool Type */}
                <div>
                  <label className="block text-sm font-semibold text-slate-900 mb-3">{t('poolType')}</label>
                  <div className="grid grid-cols-2 gap-3">
                    {poolTypes.map((type) => (
                      <button
                        key={type.id}
                        onClick={() => setPoolDetails({ ...poolDetails, type: type.id })}
                        className={`p-4 rounded-lg border-2 text-left transition-all ${
                          poolDetails.type === type.id
                            ? 'border-orange-500 bg-orange-50'
                            : 'border-slate-200 hover:border-slate-300'
                        }`}
                      >
                        <p className="font-semibold text-slate-900">{type.name}</p>
                        <p className="text-sm text-slate-500">{type.description}</p>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Current Issues/Goals */}
                <div>
                  <label className="block text-sm font-semibold text-slate-900 mb-3">
                    {t('improvementGoals')}
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {commonIssues.map((issue) => (
                      <button
                        key={issue.id}
                        onClick={() => {
                          setPoolDetails({
                            ...poolDetails,
                            currentIssues: poolDetails.currentIssues.includes(issue.id)
                              ? poolDetails.currentIssues.filter(i => i !== issue.id)
                              : [...poolDetails.currentIssues, issue.id]
                          });
                        }}
                        className={`px-3 py-1.5 rounded-full text-sm font-medium transition-all ${
                          poolDetails.currentIssues.includes(issue.id)
                            ? 'bg-orange-500 text-white'
                            : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                        }`}
                      >
                        {issue.label}
                      </button>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}

            {/* Step 3: Equipment Results */}
            {currentStep === 3 && (
              <motion.div
                key="step3"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <div className="flex items-start justify-between flex-wrap gap-4">
                  <div>
                    <h2 className="text-2xl font-bold text-slate-900 mb-2">
                      {t('recommended', { category: equipmentCategories.find(c => c.id === selectedCategory)?.name || '' })}
                    </h2>
                    <p className="text-slate-600">
                      {t('productsFoundForPool', { count: filteredProducts.length, size: poolDetails.size, type: poolDetails.type })}
                    </p>
                  </div>
                  {/* Search */}
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <input
                      type="text"
                      placeholder={t('searchProducts')}
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-10 pr-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none w-64"
                    />
                  </div>
                </div>

                {/* Product Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {filteredProducts.map((product, index) => (
                    <motion.div
                      key={product.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.05 }}
                      className="border border-slate-200 rounded-xl p-4 hover:border-orange-300 hover:shadow-md transition-all group"
                    >
                      <div className="flex gap-4">
                        {/* Product Image */}
                        <div className="w-20 h-20 bg-gradient-to-br from-slate-100 to-slate-200 rounded-lg flex items-center justify-center flex-shrink-0">
                          {categoryIcons[product.category] || <Layers className="w-8 h-8 text-slate-400" />}
                        </div>

                        {/* Product Info */}
                        <div className="flex-1 min-w-0">
                          <h3 className="font-semibold text-slate-900 truncate group-hover:text-orange-600 transition-colors">
                            {product.name}
                          </h3>
                          <p className="text-xs text-slate-500 mb-1">{product.brand}</p>
                          <p className="text-sm text-slate-500 line-clamp-2">{product.description}</p>

                          <div className="flex items-center gap-3 mt-2">
                            <div className="flex items-center gap-1">
                              <Star className="w-3.5 h-3.5 text-yellow-400 fill-yellow-400" />
                              <span className="text-sm font-medium text-slate-900">{product.rating.toFixed(1)}</span>
                            </div>
                            <span className="text-sm text-slate-500">
                              ({product.reviewCount} reviews)
                            </span>
                          </div>

                          <div className="flex items-center justify-between mt-3">
                            <div>
                              <span className="text-lg font-bold text-slate-900">
                                {currencySymbol}{product.price.toLocaleString()}
                              </span>
                              {product.originalPrice && (
                                <span className="text-sm text-slate-400 line-through ml-2">
                                  {currencySymbol}{product.originalPrice.toLocaleString()}
                                </span>
                              )}
                            </div>
                            <Link href={`/marketplace/${product.id}`}>
                              <button className="flex items-center gap-1 px-3 py-1.5 bg-orange-500 text-white rounded-lg text-sm font-medium hover:bg-orange-600 transition-colors">
                                {t('viewDetails')}
                                <ExternalLink className="w-3.5 h-3.5" />
                              </button>
                            </Link>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>

                {filteredProducts.length === 0 && (
                  <div className="text-center py-12">
                    <Search className="w-12 h-12 text-slate-300 mx-auto mb-4" />
                    <h3 className="text-lg font-semibold text-slate-900 mb-2">{t('noProducts')}</h3>
                    <p className="text-slate-600">{t('noProductsDesc')}</p>
                  </div>
                )}

                {/* Browse All Link */}
                <div className="text-center pt-4 border-t border-slate-200">
                  <Link href={`/marketplace?category=${selectedCategory}`}>
                    <button className="inline-flex items-center gap-2 text-orange-600 hover:text-orange-700 font-semibold">
                      {t('browseAll', { category: equipmentCategories.find(c => c.id === selectedCategory)?.name || '' })}
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </Link>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Navigation Buttons */}
          <div className="flex items-center justify-between mt-8 pt-6 border-t border-slate-200">
            {currentStep > 1 && (
              <motion.button
                whileHover={{ x: -4 }}
                onClick={() => setCurrentStep((currentStep - 1) as Step)}
                className="flex items-center gap-2 px-6 py-3 border-2 border-slate-200 text-slate-700 rounded-lg font-semibold hover:bg-slate-50 transition-all"
              >
                <ArrowLeft className="w-4 h-4" />
                {tCommon('back')}
              </motion.button>
            )}

            {currentStep < TOTAL_STEPS && (
              <motion.button
                whileHover={{ x: 4 }}
                onClick={() => setCurrentStep((currentStep + 1) as Step)}
                disabled={!isStepComplete(currentStep)}
                className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-lg font-semibold shadow-lg hover:shadow-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed ml-auto"
              >
                {tCommon('next')}
                <ArrowRight className="w-4 h-4" />
              </motion.button>
            )}

            {currentStep === TOTAL_STEPS && (
              <Link href="/marketplace" className="ml-auto">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-lg font-semibold shadow-lg hover:shadow-xl transition-all"
                >
                  {t('browseFullMarketplace')}
                  <ArrowRight className="w-4 h-4" />
                </motion.button>
              </Link>
            )}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
