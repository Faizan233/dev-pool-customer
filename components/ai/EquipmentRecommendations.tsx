'use client';

import { useMemo } from 'react';
import { motion } from 'framer-motion';
import { Lightbulb, ExternalLink, Star, CheckCircle, Truck } from 'lucide-react';
import Link from 'next/link';
import { mockProducts, MarketplaceProduct } from '@/lib/marketplaceData';
import { issuesToTags, getRecommendationReason, calculateRelevanceScore } from '@/lib/tagSystem';

interface EquipmentRecommendationsProps {
  detectedIssues: string[];
  poolType?: 'in-ground' | 'above-ground';
  currencySymbol?: string;
  maxItems?: number;
}

export default function EquipmentRecommendations({
  detectedIssues,
  poolType = 'in-ground',
  currencySymbol = '€',
  maxItems = 3
}: EquipmentRecommendationsProps) {
  // Get recommended products based on detected issues
  const recommendations = useMemo(() => {
    if (detectedIssues.length === 0) return [];

    // Convert issues to tags
    const searchTags = [...issuesToTags(detectedIssues), poolType];

    // Score and filter products
    const scored = mockProducts
      .map(product => {
        const { score, matchedTags } = calculateRelevanceScore(product.tags, searchTags);
        return {
          product,
          relevanceScore: score,
          matchedTags,
          reason: getRecommendationReason(matchedTags, detectedIssues[0])
        };
      })
      .filter(rec => rec.relevanceScore > 0)
      .sort((a, b) => b.relevanceScore - a.relevanceScore)
      .slice(0, maxItems);

    return scored;
  }, [detectedIssues, poolType, maxItems]);

  if (recommendations.length === 0) {
    return null;
  }

  return (
    <div className="mt-6">
      <div className="flex items-center gap-2 mb-4">
        <Lightbulb className="w-5 h-5 text-yellow-500" />
        <h3 className="text-lg font-bold text-slate-900">Recommended Equipment</h3>
      </div>
      <p className="text-sm text-slate-600 mb-4">
        Prevent future issues with these products matched to your pool analysis
      </p>

      <div className="space-y-3">
        {recommendations.map((rec, index) => (
          <RecommendationCard
            key={rec.product.id}
            product={rec.product}
            matchedTags={rec.matchedTags}
            reason={rec.reason}
            currencySymbol={currencySymbol}
            index={index}
          />
        ))}
      </div>

      <Link href="/marketplace" className="block mt-4">
        <motion.button
          whileHover={{ scale: 1.01 }}
          className="w-full py-3 text-center text-pool-blue font-semibold hover:bg-pool-blue/5 rounded-lg border border-pool-blue/20 transition-colors flex items-center justify-center gap-2"
        >
          Browse All Equipment
          <ExternalLink className="w-4 h-4" />
        </motion.button>
      </Link>
    </div>
  );
}

interface RecommendationCardProps {
  product: MarketplaceProduct;
  matchedTags: string[];
  reason: string;
  currencySymbol: string;
  index: number;
}

function RecommendationCard({
  product,
  matchedTags,
  reason,
  currencySymbol,
  index
}: RecommendationCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      className="border border-slate-200 rounded-xl p-4 hover:border-pool-blue/30 hover:shadow-sm transition-all"
    >
      <div className="flex gap-4">
        {/* Product Image Placeholder */}
        <div className="w-20 h-20 bg-gradient-to-br from-slate-100 to-slate-200 rounded-lg flex items-center justify-center flex-shrink-0">
          <span className="text-3xl">{getCategoryEmoji(product.category)}</span>
        </div>

        {/* Product Info */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <div>
              <h4 className="font-semibold text-slate-900 line-clamp-1">{product.name}</h4>
              <p className="text-xs text-slate-500 capitalize">{product.category.replace('-', ' ')}</p>
            </div>
            {product.inStock ? (
              <span className="text-xs text-green-600 flex items-center gap-1 flex-shrink-0">
                <CheckCircle className="w-3 h-3" />
                In Stock
              </span>
            ) : (
              <span className="text-xs text-yellow-600 flex items-center gap-1 flex-shrink-0">
                <Truck className="w-3 h-3" />
                Pre-order
              </span>
            )}
          </div>

          {/* Why Recommended */}
          <p className="text-sm text-slate-600 mt-1 line-clamp-1">{reason}</p>

          {/* Tags */}
          <div className="flex flex-wrap gap-1 mt-2">
            {matchedTags.slice(0, 3).map(tag => (
              <span
                key={tag}
                className="bg-pool-blue/10 text-pool-blue text-xs px-2 py-0.5 rounded-full"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Price */}
          <div className="flex items-center justify-between mt-3">
            <div>
              <span className="font-bold text-slate-900">
                {currencySymbol}{product.price.toLocaleString()}
              </span>
              {product.originalPrice && (
                <span className="text-xs text-slate-400 line-through ml-2">
                  {currencySymbol}{product.originalPrice.toLocaleString()}
                </span>
              )}
            </div>
            <Link href={`/marketplace/${product.id}`}>
              <motion.button
                whileHover={{ scale: 1.02 }}
                className="text-sm text-pool-blue font-medium hover:underline flex items-center gap-1"
              >
                View Details
                <ExternalLink className="w-3 h-3" />
              </motion.button>
            </Link>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function getCategoryEmoji(category: string): string {
  const emojis: Record<string, string> = {
    'heating': '🔥',
    'cleaning': '🤖',
    'chemical-systems': '⚗️',
    'filtration': '🌊',
    'covers': '🛡️',
    'lighting': '💡',
    'accessories': '🪜',
    'safety': '⚠️'
  };
  return emojis[category] || '📦';
}
