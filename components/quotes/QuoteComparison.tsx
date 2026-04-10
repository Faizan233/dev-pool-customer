'use client';

import { motion } from 'framer-motion';
import { Star, Clock, Shield, Check, X, Award, Zap, ThumbsUp, DollarSign } from 'lucide-react';
import Avatar from '@/components/ui/Avatar';
import type { ProviderQuote } from '@/lib/mockData';

interface QuoteComparisonProps {
  quotes: ProviderQuote[];
  currencySymbol?: string;
  onAccept?: (quoteId: string) => void;
  onClose?: () => void;
}

const badgeConfig: Record<string, { icon: React.ReactNode; color: string }> = {
  'LOWEST': { icon: <DollarSign className="w-3 h-3" />, color: 'text-green-600' },
  'BEST VALUE': { icon: <ThumbsUp className="w-3 h-3" />, color: 'text-blue-600' },
  'TOP RATED': { icon: <Award className="w-3 h-3" />, color: 'text-amber-600' },
  'FASTEST': { icon: <Zap className="w-3 h-3" />, color: 'text-purple-600' }
};

export default function QuoteComparison({
  quotes,
  currencySymbol = '€',
  onAccept,
  onClose
}: QuoteComparisonProps) {
  if (quotes.length < 2) {
    return (
      <div className="text-center py-12">
        <p className="text-slate-500">Select at least 2 quotes to compare</p>
      </div>
    );
  }

  // Find lowest price, best rating, fastest timeline
  const lowestPrice = Math.min(...quotes.map(q => q.price));
  const bestRating = Math.max(...quotes.map(q => q.provider.rating));
  const fastestTimeline = quotes.reduce((fastest, q) => {
    const weeks = parseInt(q.timeline.split('-')[0]) || 0;
    const fastestWeeks = parseInt(fastest.split('-')[0]) || Infinity;
    return weeks < fastestWeeks ? q.timeline : fastest;
  }, quotes[0].timeline);

  const comparisonRows = [
    { label: 'Total Price', getValue: (q: ProviderQuote) => `${currencySymbol}${q.price.toLocaleString()}`, highlight: (q: ProviderQuote) => q.price === lowestPrice },
    { label: 'Timeline', getValue: (q: ProviderQuote) => q.timeline, highlight: (q: ProviderQuote) => q.timeline === fastestTimeline },
    { label: 'Rating', getValue: (q: ProviderQuote) => `${q.provider.rating} / 5`, highlight: (q: ProviderQuote) => q.provider.rating === bestRating },
    { label: 'Reviews', getValue: (q: ProviderQuote) => q.provider.reviewCount.toString() },
    { label: 'Experience', getValue: (q: ProviderQuote) => q.provider.experience },
    { label: 'Warranty', getValue: (q: ProviderQuote) => q.warranty || 'Not specified' },
    { label: 'Valid Until', getValue: (q: ProviderQuote) => new Date(q.validUntil).toLocaleDateString() },
    { label: 'Licensed', getValue: (q: ProviderQuote) => q.provider.licensed, isBoolean: true },
    { label: 'Insured', getValue: (q: ProviderQuote) => q.provider.insured, isBoolean: true },
    { label: 'Verified', getValue: (q: ProviderQuote) => q.provider.verified, isBoolean: true }
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-xl shadow-lg overflow-hidden"
    >
      {/* Header */}
      <div className="flex items-center justify-between px-6 py-4 bg-slate-50 border-b border-slate-200">
        <h2 className="text-xl font-semibold text-slate-900">
          Comparing {quotes.length} Quotes
        </h2>
        {onClose && (
          <button
            onClick={onClose}
            className="p-2 hover:bg-slate-200 rounded-lg transition-colors"
          >
            <X className="w-5 h-5 text-slate-600" />
          </button>
        )}
      </div>

      {/* Comparison Table */}
      <div className="overflow-x-auto">
        <table className="w-full min-w-[600px]">
          {/* Provider Headers */}
          <thead>
            <tr className="border-b border-slate-200">
              <th className="w-40 p-4 text-left text-sm font-medium text-slate-500 bg-slate-50">
                Provider
              </th>
              {quotes.map((quote) => (
                <th key={quote.id} className="p-4 text-center border-l border-slate-200">
                  <div className="flex flex-col items-center">
                    <Avatar
                      src={quote.provider.avatar}
                      alt={quote.provider.name}
                      size="lg"
                    />
                    <h3 className="font-semibold text-slate-900 mt-2">{quote.provider.name}</h3>
                    <p className="text-xs text-slate-500">{quote.provider.location}</p>
                    {quote.badges && quote.badges.length > 0 && (
                      <div className="flex flex-wrap justify-center gap-1 mt-2">
                        {quote.badges.map((badge) => {
                          const config = badgeConfig[badge];
                          return (
                            <span
                              key={badge}
                              className={`flex items-center gap-0.5 text-xs font-medium ${config.color}`}
                            >
                              {config.icon}
                              {badge}
                            </span>
                          );
                        })}
                      </div>
                    )}
                  </div>
                </th>
              ))}
            </tr>
          </thead>

          {/* Comparison Rows */}
          <tbody>
            {comparisonRows.map((row, index) => (
              <tr key={row.label} className={index % 2 === 0 ? 'bg-white' : 'bg-slate-50'}>
                <td className="p-4 text-sm font-medium text-slate-700 bg-slate-50">
                  {row.label}
                </td>
                {quotes.map((quote) => {
                  const value = row.getValue(quote);
                  const isHighlighted = row.highlight?.(quote);
                  const isBoolean = row.isBoolean;

                  return (
                    <td
                      key={quote.id}
                      className={`p-4 text-center border-l border-slate-200 ${
                        isHighlighted ? 'bg-green-50' : ''
                      }`}
                    >
                      {isBoolean ? (
                        value ? (
                          <Check className="w-5 h-5 text-green-600 mx-auto" />
                        ) : (
                          <X className="w-5 h-5 text-red-500 mx-auto" />
                        )
                      ) : (
                        <span className={`text-sm ${isHighlighted ? 'font-bold text-green-700' : 'text-slate-900'}`}>
                          {value}
                          {isHighlighted && (
                            <span className="ml-1 text-green-600">
                              <Check className="w-4 h-4 inline-block" />
                            </span>
                          )}
                        </span>
                      )}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>

          {/* Actions Row */}
          <tfoot>
            <tr className="border-t-2 border-slate-200 bg-slate-50">
              <td className="p-4"></td>
              {quotes.map((quote) => (
                <td key={quote.id} className="p-4 text-center border-l border-slate-200">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => onAccept?.(quote.id)}
                    disabled={quote.status !== 'pending' || new Date(quote.validUntil) < new Date()}
                    className="w-full px-4 py-2.5 bg-gradient-primary text-white rounded-lg font-semibold shadow-sm hover:shadow-md transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {quote.status === 'accepted' ? 'Accepted' : 'Accept Quote'}
                  </motion.button>
                </td>
              ))}
            </tr>
          </tfoot>
        </table>
      </div>

      {/* Legend */}
      <div className="px-6 py-4 bg-slate-50 border-t border-slate-200">
        <div className="flex flex-wrap items-center gap-6 text-sm text-slate-600">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-green-50 border border-green-200 rounded" />
            <span>Best in category</span>
          </div>
          <div className="flex items-center gap-2">
            <DollarSign className="w-4 h-4 text-green-600" />
            <span>Lowest Price</span>
          </div>
          <div className="flex items-center gap-2">
            <Award className="w-4 h-4 text-amber-600" />
            <span>Top Rated</span>
          </div>
          <div className="flex items-center gap-2">
            <Zap className="w-4 h-4 text-purple-600" />
            <span>Fastest</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
