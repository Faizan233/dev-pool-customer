'use client';

import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslations } from 'next-intl';
import {
  ArrowLeft,
  Grid,
  LayoutGrid,
  CheckCircle,
  Clock,
  MapPin,
  Ruler,
  Layers,
  Palette,
  Lightbulb,
  Settings
} from 'lucide-react';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import DashboardLayout from '@/components/dashboard/DashboardLayout';
import QuoteCard from '@/components/quotes/QuoteCard';
import QuoteComparison from '@/components/quotes/QuoteComparison';
import { mockQuoteRequests, type ProviderQuote } from '@/lib/mockData';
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
  equipmentOptions
} from '@/lib/configuratorData';

type ViewMode = 'grid' | 'compare';

export default function QuoteDetailsPage() {
  const params = useParams();
  const router = useRouter();
  const t = useTranslations('estimates.quoteDetails');
  const tCommon = useTranslations('common');
  const [viewMode, setViewMode] = useState<ViewMode>('grid');
  const [selectedQuotes, setSelectedQuotes] = useState<string[]>([]);
  const [acceptedQuoteId, setAcceptedQuoteId] = useState<string | null>(null);

  const currencySymbol = tCommon('currencySymbol');

  // Get the quote request
  const quoteRequest = mockQuoteRequests.find(qr => qr.id === params.requestId);

  // Get quotes with updated status if one was accepted
  const quotes = useMemo(() => {
    if (!quoteRequest) return [];
    return quoteRequest.quotes.map(q => ({
      ...q,
      status: acceptedQuoteId === q.id ? 'accepted' as const : q.status
    }));
  }, [quoteRequest, acceptedQuoteId]);

  const selectedQuoteObjects = useMemo(() => {
    return quotes.filter(q => selectedQuotes.includes(q.id));
  }, [quotes, selectedQuotes]);

  if (!quoteRequest) {
    return (
      <DashboardLayout>
        <div className="max-w-4xl mx-auto text-center py-16">
          <h1 className="text-2xl font-bold text-slate-900 mb-4">{t('notFound')}</h1>
          <p className="text-slate-600 mb-6">{t('notFoundDesc')}</p>
          <Link href="/my-estimates" className="text-pool-blue hover:text-pool-dark font-semibold">
            {t('backToEstimates')}
          </Link>
        </div>
      </DashboardLayout>
    );
  }

  const { configuration, aiEstimate, contact, createdAt } = quoteRequest;

  // Helper to get option name by id
  const getOptionName = (options: { id: string; name: string }[], id: string) => {
    return options.find(o => o.id === id)?.name || id;
  };

  const handleQuoteSelect = (quoteId: string) => {
    setSelectedQuotes(prev => {
      if (prev.includes(quoteId)) {
        return prev.filter(id => id !== quoteId);
      }
      if (prev.length >= 4) {
        return [...prev.slice(1), quoteId];
      }
      return [...prev, quoteId];
    });
  };

  const handleAcceptQuote = (quoteId: string) => {
    setAcceptedQuoteId(quoteId);
    // In a real app, would call API here
  };

  const handleMessageProvider = (providerId: string) => {
    router.push(`/messages?provider=${providerId}`);
  };

  return (
    <DashboardLayout>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <Link
            href="/my-estimates"
            className="inline-flex items-center gap-2 text-pool-blue hover:text-pool-dark font-semibold mb-4"
          >
            <ArrowLeft className="w-4 h-4" />
            {t('backToEstimates')}
          </Link>
          <div className="flex items-start justify-between flex-wrap gap-4">
            <div>
              <h1 className="text-3xl font-bold text-slate-900 mb-2">{t('title')}</h1>
              <p className="text-slate-600">
                {t('quotesSubmitted', { count: quotes.length })}
              </p>
            </div>
            <div className="text-right">
              <p className="text-sm text-slate-500">{t('aiEstimateRange')}</p>
              <p className="text-xl font-bold text-slate-900">
                {currencySymbol}{aiEstimate.low.toLocaleString()} - {currencySymbol}{aiEstimate.high.toLocaleString()}
              </p>
            </div>
          </div>
        </div>

        {/* Configuration Summary */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-xl border border-slate-200 p-6 mb-6"
        >
          <h2 className="text-lg font-semibold text-slate-900 mb-4">{t('yourConfiguration')}</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-slate-400" />
              <div>
                <p className="text-xs text-slate-500">{t('configLabels.location')}</p>
                <p className="text-sm font-medium text-slate-900">{getOptionName(locationOptions, configuration.location)}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Layers className="w-4 h-4 text-slate-400" />
              <div>
                <p className="text-xs text-slate-500">{t('configLabels.model')}</p>
                <p className="text-sm font-medium text-slate-900">{getOptionName(poolModels, configuration.model)}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Ruler className="w-4 h-4 text-slate-400" />
              <div>
                <p className="text-xs text-slate-500">{t('configLabels.dimensions')}</p>
                <p className="text-sm font-medium text-slate-900">
                  {configuration.dimensions.length}x{configuration.dimensions.width}x{configuration.dimensions.depth}m
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Palette className="w-4 h-4 text-slate-400" />
              <div>
                <p className="text-xs text-slate-500">{t('configLabels.liner')}</p>
                <p className="text-sm font-medium text-slate-900">{getOptionName(linerColors, configuration.linerColor)}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Lightbulb className="w-4 h-4 text-slate-400" />
              <div>
                <p className="text-xs text-slate-500">{t('configLabels.lighting')}</p>
                <p className="text-sm font-medium text-slate-900">{configuration.lighting.length || t('configLabels.none')}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Settings className="w-4 h-4 text-slate-400" />
              <div>
                <p className="text-xs text-slate-500">{t('configLabels.equipment')}</p>
                <p className="text-sm font-medium text-slate-900">{configuration.equipment.length} {t('configLabels.items')}</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* View Mode Toggle & Actions */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2 p-1 bg-slate-100 rounded-lg">
            <button
              onClick={() => setViewMode('grid')}
              className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                viewMode === 'grid' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Grid className="w-4 h-4" />
              {t('gridView')}
            </button>
            <button
              onClick={() => setViewMode('compare')}
              className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                viewMode === 'compare' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <LayoutGrid className="w-4 h-4" />
              {t('compareView', { count: selectedQuotes.length })}
            </button>
          </div>

          {viewMode === 'grid' && (
            <p className="text-sm text-slate-500">
              {selectedQuotes.length > 0 ? (
                t('selectMore', { count: Math.max(0, 2 - selectedQuotes.length) })
              ) : (
                t('selectQuotes')
              )}
            </p>
          )}
        </div>

        {/* Accepted Quote Banner */}
        {acceptedQuoteId && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-6 p-4 bg-green-50 border border-green-200 rounded-xl flex items-center gap-3"
          >
            <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0" />
            <div>
              <p className="font-semibold text-green-800">{t('quoteAccepted')}</p>
              <p className="text-sm text-green-700">
                {t('quoteAcceptedDesc')}
              </p>
            </div>
          </motion.div>
        )}

        {/* Quote Content */}
        <AnimatePresence mode="wait">
          {viewMode === 'grid' ? (
            <motion.div
              key="grid"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="grid grid-cols-1 md:grid-cols-2 gap-6"
            >
              {quotes.map((quote, index) => (
                <motion.div
                  key={quote.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <QuoteCard
                    quote={quote}
                    currencySymbol={currencySymbol}
                    onAccept={() => handleAcceptQuote(quote.id)}
                    onMessage={() => handleMessageProvider(quote.providerId)}
                    isSelected={selectedQuotes.includes(quote.id)}
                    onSelect={() => handleQuoteSelect(quote.id)}
                    compareMode
                  />
                </motion.div>
              ))}
            </motion.div>
          ) : (
            <motion.div
              key="compare"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              {selectedQuoteObjects.length >= 2 ? (
                <QuoteComparison
                  quotes={selectedQuoteObjects}
                  currencySymbol={currencySymbol}
                  onAccept={handleAcceptQuote}
                  onClose={() => setViewMode('grid')}
                />
              ) : (
                <div className="text-center py-16 bg-slate-50 rounded-xl border-2 border-dashed border-slate-200">
                  <LayoutGrid className="w-12 h-12 text-slate-300 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-slate-900 mb-2">{t('selectToCompare')}</h3>
                  <p className="text-slate-600 mb-4">
                    {t('selectToCompareDesc')}
                  </p>
                  <button
                    onClick={() => setViewMode('grid')}
                    className="px-6 py-2 bg-pool-blue text-white rounded-lg font-semibold hover:bg-pool-dark transition-colors"
                  >
                    {t('goToGridView')}
                  </button>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Request Info */}
        <div className="mt-8 p-4 bg-slate-50 rounded-lg">
          <div className="flex items-center gap-2 text-sm text-slate-600">
            <Clock className="w-4 h-4" />
            <span>{t('quoteRequestCreated', { date: new Date(createdAt).toLocaleDateString() })}</span>
            <span className="mx-2">|</span>
            <span>{t('locationLabel', { city: contact.city, region: contact.region })}</span>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
