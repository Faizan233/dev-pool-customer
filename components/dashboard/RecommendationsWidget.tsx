'use client';

import { useMemo } from 'react';
import { motion } from 'framer-motion';
import { Lightbulb, ExternalLink, Star, ChevronRight } from 'lucide-react';
import Link from 'next/link';
import { mockProducts } from '@/lib/marketplaceData';

interface RecommendationsWidgetProps {
  recentIssues?: string[]; // Issues from recent maintenance analysis
  currencySymbol?: string;
}

// Popular tags for default recommendations when no analysis exists
const DEFAULT_TAGS = ['automation', 'cleaning', 'energy-saving', 'safety'];

export default function RecommendationsWidget({
  recentIssues = [],
  currencySymbol = '€'
}: RecommendationsWidgetProps) {
  // Get recommended products
  const recommendations = useMemo(() => {
    // If user has recent issues, use those for recommendations
    // Otherwise show popular products
    const searchTags = recentIssues.length > 0
      ? getTagsFromIssues(recentIssues)
      : DEFAULT_TAGS;

    // Get products that match tags
    const scored = mockProducts
      .map(product => {
        const matchCount = product.tags.filter(t => searchTags.includes(t)).length;
        return { product, matchCount };
      })
      .filter(item => item.matchCount > 0)
      .sort((a, b) => b.matchCount - a.matchCount)
      .slice(0, 4);

    return scored.map(item => item.product);
  }, [recentIssues]);

  if (recommendations.length === 0) {
    return null;
  }

  return (
    <div className="bg-white border border-slate-200 rounded-xl p-6">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Lightbulb className="w-5 h-5 text-yellow-500" />
          <h2 className="text-xl font-semibold text-slate-900">
            {recentIssues.length > 0 ? 'Recommended For Your Pool' : 'Popular Equipment'}
          </h2>
        </div>
        <Link href="/marketplace" className="text-sm text-pool-blue hover:text-pool-dark font-medium flex items-center gap-1">
          Browse All
          <ChevronRight className="w-4 h-4" />
        </Link>
      </div>

      {recentIssues.length > 0 && (
        <p className="text-sm text-slate-500 mb-4">
          Based on your recent pool analysis
        </p>
      )}

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {recommendations.map((product, index) => (
          <Link key={product.id} href={`/marketplace/${product.id}`}>
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -2 }}
              className="bg-slate-50 rounded-lg p-3 hover:bg-slate-100 transition-colors cursor-pointer group"
            >
              {/* Product Image */}
              <div className="w-full aspect-square bg-gradient-to-br from-white to-slate-100 rounded-lg flex items-center justify-center mb-3">
                <span className="text-4xl">{getCategoryEmoji(product.category)}</span>
              </div>

              {/* Product Info */}
              <h3 className="font-medium text-slate-900 text-sm line-clamp-1 group-hover:text-pool-blue transition-colors">
                {product.name}
              </h3>
              <p className="text-xs text-slate-500 capitalize mb-2">
                {product.category.replace('-', ' ')}
              </p>

              {/* Price */}
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-slate-900">
                  {currencySymbol}{product.price.toLocaleString()}
                </span>
                <ExternalLink className="w-3.5 h-3.5 text-slate-400 group-hover:text-pool-blue transition-colors" />
              </div>
            </motion.div>
          </Link>
        ))}
      </div>
    </div>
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

// Convert user issues to product tags
function getTagsFromIssues(issues: string[]): string[] {
  const issueToTagMap: Record<string, string[]> = {
    'Algae buildup': ['algae', 'cleaning', 'chemical'],
    'Cloudy water': ['cloudy-water', 'filtration', 'chemical', 'cleaning'],
    'pH imbalance': ['ph-balance', 'chemical'],
    'Calcium buildup': ['calcium-buildup', 'chemical', 'cleaning'],
    'Equipment malfunction': ['equipment-malfunction', 'equipment-repair', 'maintenance'],
    'Cracks or leaks': ['cracks', 'leaks', 'repair', 'safety'],
  };

  const tags = new Set<string>();
  issues.forEach(issue => {
    const mappedTags = issueToTagMap[issue] || [];
    mappedTags.forEach(tag => tags.add(tag));
  });
  return Array.from(tags);
}
