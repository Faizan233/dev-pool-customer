'use client';

import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslations } from 'next-intl';
import { ArrowLeft, ArrowRight, CheckCircle, Download, Check, Users, Send } from 'lucide-react';
import Link from 'next/link';
import DashboardLayout from '@/components/dashboard/DashboardLayout';
import { useRouter } from 'next/navigation';
import {
  locationOptions,
  poolModels,
  floorTypes,
  linerColors,
  borderTypes,
  borderColors,
  pavingTypes,
  pavingColors,
  lightingOptions,
  equipmentOptions,
  stepLabels,
  PoolConfiguration,
  defaultConfiguration,
  calculateTotalPrice,
  getEstimateRange,
  ConfigOption
} from '@/lib/configuratorData';

type Step = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 'success';
const TOTAL_STEPS = 12;

export default function ConstructionEstimationPage() {
  const t = useTranslations('aiEstimation.construction');
  const tCommon = useTranslations('common');
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState<Step>(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [config, setConfig] = useState<PoolConfiguration>(defaultConfiguration);
  const [contactForm, setContactForm] = useState({
    name: '',
    surname: '',
    email: '',
    phone: '',
    region: '',
    province: '',
    city: '',
    privacyConsent: false
  });

  const currencySymbol = tCommon('currencySymbol');

  // Calculate pricing
  const pricing = useMemo(() => calculateTotalPrice(config), [config]);
  const estimate = useMemo(() => getEstimateRange(config), [config]);

  // Check if step is complete
  const isStepComplete = (step: Step): boolean => {
    switch (step) {
      case 1: return !!config.location;
      case 2: return !!config.model;
      case 3: return config.dimensions.length > 0 && config.dimensions.width > 0;
      case 4: return !!config.floorType;
      case 5: return !!config.linerColor;
      case 6: return !!config.borderType;
      case 7: return !!config.borderColor;
      case 8: return !!config.pavingType;
      case 9: return !!config.pavingColor;
      case 10: return true; // Optional
      case 11: return true; // Summary - always complete
      case 12: return !!(contactForm.name && contactForm.email && contactForm.phone && contactForm.privacyConsent);
      default: return false;
    }
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    setIsSubmitting(false);
    setCurrentStep('success');
  };

  const progress = currentStep === 'success' ? 100 : (currentStep / TOTAL_STEPS) * 100;

  // Selection card component
  const SelectionCard = ({
    option,
    selected,
    onSelect,
    showColor = false
  }: {
    option: ConfigOption;
    selected: boolean;
    onSelect: () => void;
    showColor?: boolean;
  }) => (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      onClick={onSelect}
      className={`relative p-4 rounded-xl border-2 text-left transition-all ${
        selected
          ? 'border-pool-blue bg-pool-blue/5 shadow-md'
          : 'border-slate-200 hover:border-slate-300'
      }`}
    >
      {selected && (
        <div className="absolute top-2 right-2 w-6 h-6 bg-pool-blue rounded-full flex items-center justify-center">
          <Check className="w-4 h-4 text-white" />
        </div>
      )}
      {showColor && option.color && (
        <div
          className="w-full h-16 rounded-lg mb-3 border border-slate-200"
          style={{ backgroundColor: option.color }}
        />
      )}
      {option.image && !showColor && (
        <div className="text-4xl mb-2">{option.image}</div>
      )}
      <h3 className="font-semibold text-slate-900">{option.name}</h3>
      {option.description && (
        <p className="text-sm text-slate-500 mt-1">{option.description}</p>
      )}
      {option.priceModifier && option.priceModifier > 0 && (
        <p className="text-sm font-medium text-pool-blue mt-2">
          +{currencySymbol}{option.priceModifier.toLocaleString()}
        </p>
      )}
    </motion.button>
  );

  // Multi-select card for equipment/lighting
  const MultiSelectCard = ({
    option,
    selected,
    onToggle
  }: {
    option: ConfigOption;
    selected: boolean;
    onToggle: () => void;
  }) => (
    <label
      className={`flex items-center justify-between p-4 border-2 rounded-xl cursor-pointer transition-all ${
        selected
          ? 'border-pool-blue bg-pool-blue/5'
          : 'border-slate-200 hover:border-slate-300'
      }`}
    >
      <div className="flex items-center gap-3">
        <input
          type="checkbox"
          checked={selected}
          onChange={onToggle}
          className="w-5 h-5 text-pool-blue border-slate-300 rounded focus:ring-pool-blue"
        />
        <div>
          <span className="font-semibold text-slate-900">{option.name}</span>
          {option.description && (
            <p className="text-sm text-slate-500">{option.description}</p>
          )}
        </div>
      </div>
      {option.priceModifier && (
        <span className="text-lg font-bold text-slate-900">
          +{currencySymbol}{option.priceModifier.toLocaleString()}
        </span>
      )}
    </label>
  );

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
          <p className="text-slate-600">{t('description')}</p>
        </div>

        {/* Progress Bar with Step Labels */}
        {currentStep !== 'success' && (
          <div className="mb-8">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-slate-700">
                {t('step')} {currentStep}: {stepLabels[(currentStep as number) - 1]}
              </span>
              <span className="text-sm text-slate-600">{Math.round(progress)}% {t('complete')}</span>
            </div>
            <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.5 }}
                className="h-full bg-gradient-primary"
              />
            </div>
            {/* Step indicators */}
            <div className="flex justify-between mt-2">
              {Array.from({ length: TOTAL_STEPS }, (_, i) => (
                <div
                  key={i}
                  className={`w-2 h-2 rounded-full transition-colors ${
                    i + 1 <= (currentStep as number) ? 'bg-pool-blue' : 'bg-slate-300'
                  }`}
                />
              ))}
            </div>
          </div>
        )}

        {/* Step Content */}
        <div className="bg-white rounded-xl shadow-md p-8">
          <AnimatePresence mode="wait">
            {/* Step 1: Location */}
            {currentStep === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-2">{t('wherePool')}</h2>
                  <p className="text-slate-600">{t('chooseLocation')}</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {locationOptions.map(option => (
                    <SelectionCard
                      key={option.id}
                      option={option}
                      selected={config.location === option.id}
                      onSelect={() => setConfig({ ...config, location: option.id })}
                    />
                  ))}
                </div>
              </motion.div>
            )}

            {/* Step 2: Pool Model */}
            {currentStep === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-2">{t('chooseModel')}</h2>
                  <p className="text-slate-600">{t('chooseModelDesc')}</p>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4 max-h-[500px] overflow-y-auto pr-2">
                  {poolModels.map(option => (
                    <SelectionCard
                      key={option.id}
                      option={option}
                      selected={config.model === option.id}
                      onSelect={() => setConfig({ ...config, model: option.id })}
                    />
                  ))}
                </div>
              </motion.div>
            )}

            {/* Step 3: Dimensions */}
            {currentStep === 3 && (
              <motion.div
                key="step3"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-2">{t('poolDimensionsTitle')}</h2>
                  <p className="text-slate-600">{t('poolDimensionsDesc')}</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">{t('lengthM')}</label>
                    <input
                      type="number"
                      value={config.dimensions.length}
                      onChange={(e) => setConfig({
                        ...config,
                        dimensions: { ...config.dimensions, length: parseFloat(e.target.value) || 0 }
                      })}
                      min="3"
                      max="20"
                      step="0.5"
                      className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-pool-blue focus:border-transparent outline-none text-lg"
                    />
                    <input
                      type="range"
                      min="3"
                      max="20"
                      step="0.5"
                      value={config.dimensions.length}
                      onChange={(e) => setConfig({
                        ...config,
                        dimensions: { ...config.dimensions, length: parseFloat(e.target.value) }
                      })}
                      className="w-full mt-3 accent-pool-blue"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">{t('widthM')}</label>
                    <input
                      type="number"
                      value={config.dimensions.width}
                      onChange={(e) => setConfig({
                        ...config,
                        dimensions: { ...config.dimensions, width: parseFloat(e.target.value) || 0 }
                      })}
                      min="2"
                      max="10"
                      step="0.5"
                      className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-pool-blue focus:border-transparent outline-none text-lg"
                    />
                    <input
                      type="range"
                      min="2"
                      max="10"
                      step="0.5"
                      value={config.dimensions.width}
                      onChange={(e) => setConfig({
                        ...config,
                        dimensions: { ...config.dimensions, width: parseFloat(e.target.value) }
                      })}
                      className="w-full mt-3 accent-pool-blue"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">{t('depthM')}</label>
                    <input
                      type="number"
                      value={config.dimensions.depth}
                      onChange={(e) => setConfig({
                        ...config,
                        dimensions: { ...config.dimensions, depth: parseFloat(e.target.value) || 0 }
                      })}
                      min="0.8"
                      max="3"
                      step="0.1"
                      className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-pool-blue focus:border-transparent outline-none text-lg"
                    />
                    <input
                      type="range"
                      min="0.8"
                      max="3"
                      step="0.1"
                      value={config.dimensions.depth}
                      onChange={(e) => setConfig({
                        ...config,
                        dimensions: { ...config.dimensions, depth: parseFloat(e.target.value) }
                      })}
                      className="w-full mt-3 accent-pool-blue"
                    />
                  </div>
                </div>
                {/* Visual Preview */}
                <div className="p-6 bg-slate-50 rounded-xl">
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-semibold text-slate-900">{t('poolPreview')}</span>
                    <span className="text-sm text-slate-600">
                      {config.dimensions.length}m x {config.dimensions.width}m x {config.dimensions.depth}m
                    </span>
                  </div>
                  <div className="relative bg-gradient-to-br from-sky-200 to-cyan-300 rounded-lg mx-auto"
                    style={{
                      width: `${Math.min(config.dimensions.length * 30, 300)}px`,
                      height: `${Math.min(config.dimensions.width * 30, 200)}px`
                    }}
                  >
                    <div className="absolute inset-2 bg-pool-blue/30 rounded-lg flex items-center justify-center text-white font-medium">
                      {Math.round(config.dimensions.length * config.dimensions.width * config.dimensions.depth * 1000)} L
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Step 4: Floor Type */}
            {currentStep === 4 && (
              <motion.div
                key="step4"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-2">{t('selectFloorType')}</h2>
                  <p className="text-slate-600">{t('selectFloorTypeDesc')}</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {floorTypes.map(option => (
                    <SelectionCard
                      key={option.id}
                      option={option}
                      selected={config.floorType === option.id}
                      onSelect={() => setConfig({ ...config, floorType: option.id })}
                    />
                  ))}
                </div>
              </motion.div>
            )}

            {/* Step 5: Liner Color */}
            {currentStep === 5 && (
              <motion.div
                key="step5"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-2">{t('chooseLinerColor')}</h2>
                  <p className="text-slate-600">{t('chooseLinerColorDesc')}</p>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {linerColors.map(option => (
                    <SelectionCard
                      key={option.id}
                      option={option}
                      selected={config.linerColor === option.id}
                      onSelect={() => setConfig({ ...config, linerColor: option.id })}
                      showColor
                    />
                  ))}
                </div>
              </motion.div>
            )}

            {/* Step 6: Border Type */}
            {currentStep === 6 && (
              <motion.div
                key="step6"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-2">{t('selectBorderType')}</h2>
                  <p className="text-slate-600">{t('selectBorderTypeDesc')}</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {borderTypes.map(option => (
                    <SelectionCard
                      key={option.id}
                      option={option}
                      selected={config.borderType === option.id}
                      onSelect={() => setConfig({ ...config, borderType: option.id })}
                    />
                  ))}
                </div>
              </motion.div>
            )}

            {/* Step 7: Border Color */}
            {currentStep === 7 && (
              <motion.div
                key="step7"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-2">{t('chooseBorderColor')}</h2>
                  <p className="text-slate-600">{t('chooseBorderColorDesc')}</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {borderColors.map(option => (
                    <SelectionCard
                      key={option.id}
                      option={option}
                      selected={config.borderColor === option.id}
                      onSelect={() => setConfig({ ...config, borderColor: option.id })}
                      showColor
                    />
                  ))}
                </div>
              </motion.div>
            )}

            {/* Step 8: Paving Type */}
            {currentStep === 8 && (
              <motion.div
                key="step8"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-2">{t('selectPavingType')}</h2>
                  <p className="text-slate-600">{t('selectPavingTypeDesc')}</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {pavingTypes.map(option => (
                    <SelectionCard
                      key={option.id}
                      option={option}
                      selected={config.pavingType === option.id}
                      onSelect={() => setConfig({ ...config, pavingType: option.id })}
                    />
                  ))}
                </div>
              </motion.div>
            )}

            {/* Step 9: Paving Color */}
            {currentStep === 9 && (
              <motion.div
                key="step9"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-2">{t('choosePavingColor')}</h2>
                  <p className="text-slate-600">{t('choosePavingColorDesc')}</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {pavingColors.map(option => (
                    <SelectionCard
                      key={option.id}
                      option={option}
                      selected={config.pavingColor === option.id}
                      onSelect={() => setConfig({ ...config, pavingColor: option.id })}
                      showColor
                    />
                  ))}
                </div>
              </motion.div>
            )}

            {/* Step 10: Lighting & Equipment */}
            {currentStep === 10 && (
              <motion.div
                key="step10"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-2">{t('lightingEquipment')}</h2>
                  <p className="text-slate-600">{t('lightingEquipmentDesc')}</p>
                </div>

                <div>
                  <h3 className="font-semibold text-slate-900 mb-3">{t('lighting')}</h3>
                  <div className="space-y-3">
                    {lightingOptions.map(option => (
                      <MultiSelectCard
                        key={option.id}
                        option={option}
                        selected={config.lighting.includes(option.id)}
                        onToggle={() => setConfig({
                          ...config,
                          lighting: config.lighting.includes(option.id)
                            ? config.lighting.filter(id => id !== option.id)
                            : [...config.lighting, option.id]
                        })}
                      />
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="font-semibold text-slate-900 mb-3">{t('equipment')}</h3>
                  <div className="space-y-3">
                    {equipmentOptions.map(option => (
                      <MultiSelectCard
                        key={option.id}
                        option={option}
                        selected={config.equipment.includes(option.id)}
                        onToggle={() => setConfig({
                          ...config,
                          equipment: config.equipment.includes(option.id)
                            ? config.equipment.filter(id => id !== option.id)
                            : [...config.equipment, option.id]
                        })}
                      />
                    ))}
                  </div>
                </div>
              </motion.div>
            )}

            {/* Step 11: Summary */}
            {currentStep === 11 && (
              <motion.div
                key="step11"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <div className="text-center">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4"
                  >
                    <CheckCircle className="w-10 h-10 text-green-600" />
                  </motion.div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-2">{t('yourConfiguration')}</h2>
                  <p className="text-slate-600">{t('reviewSelections')}</p>
                </div>

                {/* Configuration Summary */}
                <div className="space-y-3">
                  <SummaryRow label={t('summaryLabels.location')} value={locationOptions.find(o => o.id === config.location)?.name || '-'} />
                  <SummaryRow label={t('summaryLabels.model')} value={poolModels.find(o => o.id === config.model)?.name || '-'} />
                  <SummaryRow label={t('summaryLabels.dimensions')} value={`${config.dimensions.length}m x ${config.dimensions.width}m x ${config.dimensions.depth}m`} />
                  <SummaryRow label={t('summaryLabels.floorType')} value={floorTypes.find(o => o.id === config.floorType)?.name || '-'} />
                  <SummaryRow label={t('summaryLabels.linerColor')} value={linerColors.find(o => o.id === config.linerColor)?.name || '-'} />
                  <SummaryRow label={t('summaryLabels.border')} value={`${borderTypes.find(o => o.id === config.borderType)?.name || '-'} - ${borderColors.find(o => o.id === config.borderColor)?.name || '-'}`} />
                  <SummaryRow label={t('summaryLabels.paving')} value={`${pavingTypes.find(o => o.id === config.pavingType)?.name || '-'} - ${pavingColors.find(o => o.id === config.pavingColor)?.name || '-'}`} />
                </div>

                {/* Price Breakdown */}
                {pricing.breakdown.length > 0 && (
                  <div className="p-4 border border-slate-200 rounded-xl">
                    <h3 className="font-semibold text-slate-900 mb-3">{t('selectedOptions')}</h3>
                    {pricing.breakdown.map((item, index) => (
                      <div key={index} className="flex justify-between text-sm py-1">
                        <span className="text-slate-600">{item.name}</span>
                        <span className="text-slate-900">+{currencySymbol}{item.price.toLocaleString()}</span>
                      </div>
                    ))}
                  </div>
                )}

                {/* AI Estimate */}
                <div className="p-6 bg-gradient-to-br from-pool-blue to-pool-cyan rounded-xl text-white">
                  <div className="flex items-center gap-2 mb-2">
                    <Users className="w-5 h-5" />
                    <span className="text-sm font-medium">{t('aiEstimateLabel', { count: estimate.providers })}</span>
                  </div>
                  <div className="text-center">
                    <p className="text-4xl font-bold">
                      {currencySymbol}{estimate.low.toLocaleString()} - {currencySymbol}{estimate.high.toLocaleString()}
                    </p>
                    <p className="text-white/80 text-sm mt-1">{t('getExactQuotes')}</p>
                  </div>
                </div>

                <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                  <p className="text-sm text-yellow-900">
                    <span className="font-semibold">{t('note')}:</span> {t('aiEstimateNote')}
                  </p>
                </div>
              </motion.div>
            )}

            {/* Step 12: Contact Form */}
            {currentStep === 12 && (
              <motion.div
                key="step12"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-2">{t('requestQuotes')}</h2>
                  <p className="text-slate-600">{t('requestQuotesDesc')}</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">{t('firstName')}</label>
                    <input
                      type="text"
                      value={contactForm.name}
                      onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                      className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-pool-blue focus:border-transparent outline-none"
                      placeholder="John"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">{t('lastName')}</label>
                    <input
                      type="text"
                      value={contactForm.surname}
                      onChange={(e) => setContactForm({ ...contactForm, surname: e.target.value })}
                      className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-pool-blue focus:border-transparent outline-none"
                      placeholder="Doe"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">{t('emailLabel')}</label>
                    <input
                      type="email"
                      value={contactForm.email}
                      onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                      className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-pool-blue focus:border-transparent outline-none"
                      placeholder="john@example.com"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">{t('phoneLabel')}</label>
                    <input
                      type="tel"
                      value={contactForm.phone}
                      onChange={(e) => setContactForm({ ...contactForm, phone: e.target.value })}
                      className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-pool-blue focus:border-transparent outline-none"
                      placeholder="+1 234 567 8900"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">{t('cityLabel')}</label>
                    <input
                      type="text"
                      value={contactForm.city}
                      onChange={(e) => setContactForm({ ...contactForm, city: e.target.value })}
                      className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-pool-blue focus:border-transparent outline-none"
                      placeholder="Your city"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">{t('regionLabel')}</label>
                    <input
                      type="text"
                      value={contactForm.region}
                      onChange={(e) => setContactForm({ ...contactForm, region: e.target.value })}
                      className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-pool-blue focus:border-transparent outline-none"
                      placeholder="Your region"
                    />
                  </div>
                </div>

                <label className="flex items-start gap-3 p-4 border border-slate-200 rounded-lg cursor-pointer hover:bg-slate-50">
                  <input
                    type="checkbox"
                    checked={contactForm.privacyConsent}
                    onChange={(e) => setContactForm({ ...contactForm, privacyConsent: e.target.checked })}
                    className="w-5 h-5 mt-0.5 text-pool-blue border-slate-300 rounded focus:ring-pool-blue"
                  />
                  <span className="text-sm text-slate-600">
                    {t('privacyConsent')}
                  </span>
                </label>

                <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                  <p className="text-sm text-blue-900">
                    {t('quoteSentInfo', { count: estimate.providers })}
                  </p>
                </div>
              </motion.div>
            )}

            {/* Success Screen */}
            {currentStep === 'success' && (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-8"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', duration: 0.5, delay: 0.2 }}
                  className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6"
                >
                  <CheckCircle className="w-14 h-14 text-green-600" />
                </motion.div>
                <h2 className="text-2xl font-bold text-slate-900 mb-2">{t('quoteSubmitted')}</h2>
                <p className="text-slate-600 mb-6 max-w-md mx-auto">
                  {t('quoteSubmittedDesc', { count: estimate.providers })}
                </p>

                <div className="p-6 bg-slate-50 rounded-xl mb-6 max-w-sm mx-auto">
                  <p className="text-sm text-slate-500 mb-1">{t('estimatedPriceRange')}</p>
                  <p className="text-3xl font-bold text-slate-900">
                    {currencySymbol}{estimate.low.toLocaleString()} - {currencySymbol}{estimate.high.toLocaleString()}
                  </p>
                  <p className="text-sm text-slate-500 mt-2">
                    {t('basedOnProviders', { count: estimate.providers })}
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                  <Link href="/my-estimates">
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="px-8 py-3 bg-gradient-primary text-white rounded-lg font-semibold shadow-lg hover:shadow-xl transition-all"
                    >
                      {t('viewMyEstimates')}
                    </motion.button>
                  </Link>
                  <Link href="/dashboard">
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="px-8 py-3 border-2 border-slate-200 text-slate-700 rounded-lg font-semibold hover:bg-slate-50 transition-all"
                    >
                      {t('backToDashboard')}
                    </motion.button>
                  </Link>
                </div>

                <p className="text-sm text-slate-500 mt-6">
                  {t('notifyByEmail')}
                </p>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Navigation Buttons */}
          {currentStep !== 'success' && (
            <div className="flex items-center justify-between mt-8 pt-6 border-t border-slate-200">
              {currentStep > 1 && (
                <motion.button
                  whileHover={{ x: -4 }}
                  onClick={() => setCurrentStep((currentStep - 1) as Step)}
                  disabled={isSubmitting}
                  className="flex items-center gap-2 px-6 py-3 border-2 border-slate-200 text-slate-700 rounded-lg font-semibold hover:bg-slate-50 transition-all disabled:opacity-50"
                >
                  <ArrowLeft className="w-4 h-4" />
                  {tCommon('back')}
                </motion.button>
              )}

              {currentStep < 11 ? (
                <motion.button
                  whileHover={{ x: 4 }}
                  onClick={() => setCurrentStep((currentStep + 1) as Step)}
                  disabled={!isStepComplete(currentStep as 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12)}
                  className="flex items-center gap-2 px-6 py-3 bg-gradient-primary text-white rounded-lg font-semibold shadow-lg hover:shadow-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed ml-auto"
                >
                  {tCommon('continue')}
                  <ArrowRight className="w-4 h-4" />
                </motion.button>
              ) : currentStep === 11 ? (
                <div className="flex flex-wrap gap-3 ml-auto">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    className="flex items-center gap-2 px-6 py-3 border-2 border-slate-200 text-slate-700 rounded-lg font-semibold hover:bg-slate-50 transition-all"
                  >
                    <Download className="w-4 h-4" />
                    {t('downloadPdf')}
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    onClick={() => setCurrentStep(12)}
                    className="flex items-center gap-2 px-6 py-3 bg-gradient-primary text-white rounded-lg font-semibold shadow-lg hover:shadow-xl transition-all"
                  >
                    {t('getExactQuotesBtn')}
                    <ArrowRight className="w-4 h-4" />
                  </motion.button>
                </div>
              ) : (
                <div className="flex flex-wrap gap-3 ml-auto">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    onClick={handleSubmit}
                    disabled={!isStepComplete(12) || isSubmitting}
                    className="flex items-center gap-2 px-8 py-3 bg-gradient-primary text-white rounded-lg font-semibold shadow-lg hover:shadow-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        {t('sendingRequest')}
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        {t('requestQuotesBtn')}
                      </>
                    )}
                  </motion.button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
}

// Summary row component
function SummaryRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between p-4 border border-slate-200 rounded-lg">
      <span className="text-slate-600">{label}</span>
      <span className="font-semibold text-slate-900">{value}</span>
    </div>
  );
}
