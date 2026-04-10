'use client';

import { motion } from 'framer-motion';
import { Star, Clock, Shield, Check, MessageSquare, ChevronDown, ChevronUp, Award, Zap, ThumbsUp, DollarSign } from 'lucide-react';
import { useState } from 'react';
import Avatar from '@/components/ui/Avatar';
import type { ProviderQuote } from '@/lib/mockData';

interface QuoteCardProps {
  quote: ProviderQuote;
  currencySymbol?: string;
  onAccept?: () => void;
  onDecline?: () => void;
  onMessage?: () => void;
  isSelected?: boolean;
  onSelect?: () => void;
  compareMode?: boolean;
}

const badgeConfig: Record<string, { icon: React.ReactNode; color: string; bgColor: string }> = {
  'LOWEST': { icon: <DollarSign className="w-3 h-3" />, color: 'text-green-700', bgColor: 'bg-green-100' },
  'BEST VALUE': { icon: <ThumbsUp className="w-3 h-3" />, color: 'text-blue-700', bgColor: 'bg-blue-100' },
  'TOP RATED': { icon: <Award className="w-3 h-3" />, color: 'text-amber-700', bgColor: 'bg-amber-100' },
  'FASTEST': { icon: <Zap className="w-3 h-3" />, color: 'text-purple-700', bgColor: 'bg-purple-100' }
};

export default function QuoteCard({
  quote,
  currencySymbol = '€',
  onAccept,
  onDecline,
  onMessage,
  isSelected,
  onSelect,
  compareMode = false
}: QuoteCardProps) {
  const [showBreakdown, setShowBreakdown] = useState(false);
  const { provider, price, timeline, validUntil, message, breakdown, warranty, badges, status } = quote;

  const isExpired = new Date(validUntil) < new Date();
  const isAccepted = status === 'accepted';

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={!compareMode ? { y: -2 } : undefined}
      className={`bg-white border-2 rounded-xl overflow-hidden transition-all ${
        isSelected
          ? 'border-pool-blue shadow-lg'
          : isAccepted
          ? 'border-green-500 shadow-lg'
          : 'border-slate-200 hover:border-slate-300'
      }`}
    >
      {/* Badges */}
      {badges && badges.length > 0 && (
        <div className="flex flex-wrap gap-2 px-4 pt-4">
          {badges.map((badge) => {
            const config = badgeConfig[badge];
            return (
              <span
                key={badge}
                className={`flex items-center gap-1 px-2 py-1 rounded-full text-xs font-semibold ${config.color} ${config.bgColor}`}
              >
                {config.icon}
                {badge}
              </span>
            );
          })}
        </div>
      )}

      {/* Provider Info */}
      <div className="p-4">
        <div className="flex items-start gap-3">
          <Avatar
            src={provider.avatar}
            alt={provider.name}
            size="lg"
          />
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2">
              <h3 className="font-semibold text-slate-900 truncate">{provider.name}</h3>
              {provider.verified && (
                <span className="flex-shrink-0 w-4 h-4 bg-blue-500 rounded-full flex items-center justify-center">
                  <Check className="w-2.5 h-2.5 text-white" />
                </span>
              )}
            </div>
            <div className="flex items-center gap-3 mt-1">
              <div className="flex items-center gap-1">
                <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                <span className="text-sm font-medium text-slate-900">{provider.rating}</span>
                <span className="text-sm text-slate-500">({provider.reviewCount})</span>
              </div>
              <span className="text-sm text-slate-500">{provider.experience}</span>
            </div>
            <p className="text-xs text-slate-500 mt-1">{provider.location}</p>
          </div>
        </div>

        {/* Quote Message */}
        {message && (
          <div className="mt-4 p-3 bg-slate-50 rounded-lg">
            <p className="text-sm text-slate-600 italic">&quot;{message}&quot;</p>
          </div>
        )}
      </div>

      {/* Price & Details */}
      <div className="px-4 pb-4">
        <div className="flex items-end justify-between mb-4">
          <div>
            <p className="text-sm text-slate-500">Total Quote</p>
            <p className="text-3xl font-bold text-slate-900">
              {currencySymbol}{price.toLocaleString()}
            </p>
          </div>
          <div className="text-right">
            <div className="flex items-center gap-1.5 text-slate-600">
              <Clock className="w-4 h-4" />
              <span className="text-sm font-medium">{timeline}</span>
            </div>
            {warranty && (
              <div className="flex items-center gap-1.5 text-slate-600 mt-1">
                <Shield className="w-4 h-4" />
                <span className="text-xs">{warranty}</span>
              </div>
            )}
          </div>
        </div>

        {/* Price Breakdown Toggle */}
        {breakdown && breakdown.length > 0 && (
          <div className="border-t border-slate-200 pt-3">
            <button
              onClick={() => setShowBreakdown(!showBreakdown)}
              className="flex items-center justify-between w-full text-sm text-slate-600 hover:text-slate-900"
            >
              <span>View price breakdown</span>
              {showBreakdown ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </button>

            {showBreakdown && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="mt-3 space-y-2"
              >
                {breakdown.map((item, index) => (
                  <div key={index} className="flex items-center justify-between text-sm">
                    <span className="text-slate-600">{item.name}</span>
                    <span className="font-medium text-slate-900">{currencySymbol}{item.price.toLocaleString()}</span>
                  </div>
                ))}
                <div className="flex items-center justify-between pt-2 border-t border-slate-200 font-semibold">
                  <span className="text-slate-900">Total</span>
                  <span className="text-slate-900">{currencySymbol}{price.toLocaleString()}</span>
                </div>
              </motion.div>
            )}
          </div>
        )}

        {/* Valid Until */}
        <p className={`text-xs mt-3 ${isExpired ? 'text-red-600' : 'text-slate-500'}`}>
          {isExpired ? 'Quote expired' : `Valid until ${new Date(validUntil).toLocaleDateString()}`}
        </p>
      </div>

      {/* Actions */}
      {!compareMode && (
        <div className="px-4 pb-4 flex flex-wrap gap-2">
          {status === 'pending' && !isExpired && (
            <>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={onAccept}
                className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-gradient-primary text-white rounded-lg font-semibold shadow-sm hover:shadow-md transition-all"
              >
                <Check className="w-4 h-4" />
                Accept Quote
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={onMessage}
                className="flex items-center justify-center gap-2 px-4 py-2.5 border-2 border-slate-200 text-slate-700 rounded-lg font-semibold hover:bg-slate-50 transition-all"
              >
                <MessageSquare className="w-4 h-4" />
              </motion.button>
            </>
          )}
          {status === 'accepted' && (
            <div className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-green-100 text-green-700 rounded-lg font-semibold">
              <Check className="w-4 h-4" />
              Quote Accepted
            </div>
          )}
          {status === 'declined' && (
            <div className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-slate-100 text-slate-500 rounded-lg font-semibold">
              Declined
            </div>
          )}
        </div>
      )}

      {/* Compare Mode Selection */}
      {compareMode && (
        <div className="px-4 pb-4">
          <button
            onClick={onSelect}
            className={`w-full py-2.5 rounded-lg font-semibold transition-all ${
              isSelected
                ? 'bg-pool-blue text-white'
                : 'border-2 border-slate-200 text-slate-700 hover:border-pool-blue'
            }`}
          >
            {isSelected ? 'Selected for Comparison' : 'Select to Compare'}
          </button>
        </div>
      )}
    </motion.div>
  );
}
