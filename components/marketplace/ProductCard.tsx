'use client';

import { motion } from 'framer-motion';
import { Star, CheckCircle, Truck, Wrench, Heart, ShoppingCart, Percent } from 'lucide-react';
import Link from 'next/link';
import { MarketplaceProduct } from '@/lib/marketplaceData';

interface ProductCardProps {
  product: MarketplaceProduct;
  currencySymbol?: string;
}

export default function ProductCard({ product, currencySymbol = '€' }: ProductCardProps) {
  const discountPercent = product.originalPrice
    ? Math.round((1 - product.price / product.originalPrice) * 100)
    : 0;

  return (
    <Link href={`/marketplace/${product.id}`}>
      <motion.div
        whileHover={{ y: -4 }}
        className="bg-white rounded-xl border border-slate-200 overflow-hidden hover:shadow-lg transition-shadow h-full flex flex-col group"
      >
        {/* Product Image */}
        <div className="relative h-48 bg-gradient-to-br from-slate-100 to-slate-200 flex items-center justify-center">
          <span className="text-6xl">{getCategoryEmoji(product.category)}</span>

          {/* Top Left Badges */}
          <div className="absolute top-3 left-3 flex flex-col gap-2">
            {product.isOnSale && discountPercent > 0 && (
              <span className="bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full flex items-center gap-1">
                <Percent className="w-3 h-3" />
                -{discountPercent}%
              </span>
            )}
            {product.isBestSeller && (
              <span className="bg-amber-500 text-white text-xs font-bold px-2 py-1 rounded-full">
                Best Seller
              </span>
            )}
            {product.isNewArrival && (
              <span className="bg-green-500 text-white text-xs font-bold px-2 py-1 rounded-full">
                New
              </span>
            )}
          </div>

          {/* Top Right - Wishlist */}
          <button
            onClick={(e) => {
              e.preventDefault();
              // Add to wishlist logic
            }}
            className="absolute top-3 right-3 p-2 bg-white/80 rounded-full hover:bg-white transition-colors opacity-0 group-hover:opacity-100"
          >
            <Heart className="w-4 h-4 text-slate-600 hover:text-red-500" />
          </button>

          {/* Stock Status */}
          <div className="absolute bottom-3 left-3">
            {product.inStock ? (
              <span className="bg-green-100 text-green-700 text-xs font-medium px-2 py-1 rounded-full flex items-center gap-1">
                <CheckCircle className="w-3 h-3" />
                In Stock
              </span>
            ) : (
              <span className="bg-yellow-100 text-yellow-700 text-xs font-medium px-2 py-1 rounded-full flex items-center gap-1">
                <Truck className="w-3 h-3" />
                {product.deliveryDays ? `${product.deliveryDays} days` : 'Pre-order'}
              </span>
            )}
          </div>
        </div>

        {/* Product Info */}
        <div className="p-4 flex-1 flex flex-col">
          <div className="flex-1">
            {/* Brand & Category */}
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs text-slate-500 font-medium uppercase tracking-wide">
                {product.brand}
              </span>
              <span className="text-xs text-pool-blue font-medium capitalize">
                {product.category.replace('-', ' ')}
              </span>
            </div>

            {/* Product Name */}
            <h3 className="font-semibold text-slate-900 mb-2 line-clamp-2">{product.name}</h3>

            {/* Rating */}
            <div className="flex items-center gap-2 mb-2">
              <div className="flex items-center gap-1">
                <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                <span className="text-sm font-medium text-slate-900">{product.rating}</span>
              </div>
              <span className="text-sm text-slate-500">({product.reviewCount} reviews)</span>
            </div>

            {/* Description */}
            <p className="text-sm text-slate-600 line-clamp-2 mb-3">{product.description}</p>

            {/* Tags */}
            <div className="flex flex-wrap gap-1 mb-3">
              {product.tags.slice(0, 3).map(tag => (
                <span key={tag} className="bg-slate-100 text-slate-600 text-xs px-2 py-0.5 rounded-full">
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Price & Actions */}
          <div className="border-t border-slate-100 pt-3 mt-auto">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-baseline gap-2">
                <span className="text-xl font-bold text-slate-900">
                  {currencySymbol}{product.price.toLocaleString()}
                </span>
                {product.originalPrice && (
                  <span className="text-sm text-slate-400 line-through">
                    {currencySymbol}{product.originalPrice.toLocaleString()}
                  </span>
                )}
              </div>
              {product.installationAvailable && (
                <span className="text-xs text-slate-500 flex items-center gap-1">
                  <Wrench className="w-3 h-3" />
                  Install available
                </span>
              )}
            </div>

            {/* Add to Cart Button */}
            <button
              onClick={(e) => {
                e.preventDefault();
                // Add to cart logic
              }}
              className="w-full py-2 bg-pool-blue text-white rounded-lg font-medium hover:bg-pool-dark transition-colors flex items-center justify-center gap-2"
            >
              <ShoppingCart className="w-4 h-4" />
              Add to Cart
            </button>
          </div>
        </div>
      </motion.div>
    </Link>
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
