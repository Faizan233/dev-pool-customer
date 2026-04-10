'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { useTranslations } from 'next-intl';
import {
  ArrowLeft,
  Star,
  CheckCircle,
  Truck,
  Wrench,
  Shield,
  Heart,
  ShoppingCart,
  Minus,
  Plus,
  Share2,
  ChevronRight
} from 'lucide-react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import DashboardLayout from '@/components/dashboard/DashboardLayout';
import ProductCard from '@/components/marketplace/ProductCard';
import { mockProducts, getRelatedProducts, MarketplaceProduct } from '@/lib/marketplaceData';

export default function ProductDetailPage() {
  const params = useParams();
  const productId = params.productId as string;
  const t = useTranslations('marketplace.productDetail');
  const tCommon = useTranslations('common');
  const currencySymbol = tCommon('currencySymbol');

  const [quantity, setQuantity] = useState(1);
  const [includeInstallation, setIncludeInstallation] = useState(false);
  const [isWishlisted, setIsWishlisted] = useState(false);

  // Find product
  const product = mockProducts.find(p => p.id === productId);

  if (!product) {
    return (
      <DashboardLayout>
        <div className="max-w-4xl mx-auto text-center py-16">
          <h1 className="text-2xl font-bold text-slate-900 mb-4">{t('notFound')}</h1>
          <Link href="/marketplace" className="text-pool-blue hover:underline">
            {t('backToShop')}
          </Link>
        </div>
      </DashboardLayout>
    );
  }

  const relatedProducts = getRelatedProducts(product, 4);
  const totalPrice = (product.price + (includeInstallation && product.installationPrice ? product.installationPrice : 0)) * quantity;

  const discountPercent = product.originalPrice
    ? Math.round((1 - product.price / product.originalPrice) * 100)
    : 0;

  return (
    <DashboardLayout>
      <div className="max-w-6xl mx-auto">
        {/* Breadcrumb */}
        <div className="mb-6 flex items-center gap-2 text-sm">
          <Link href="/marketplace" className="text-pool-blue hover:underline">
            {t('shop')}
          </Link>
          <ChevronRight className="w-4 h-4 text-slate-400" />
          <Link href={`/marketplace?category=${product.category}`} className="text-pool-blue hover:underline capitalize">
            {product.category.replace('-', ' ')}
          </Link>
          <ChevronRight className="w-4 h-4 text-slate-400" />
          <span className="text-slate-500 truncate">{product.name}</span>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 mb-12">
          {/* Product Image */}
          <div>
            <div className="bg-gradient-to-br from-slate-100 to-slate-200 rounded-2xl h-96 flex items-center justify-center relative">
              <span className="text-9xl">{getCategoryEmoji(product.category)}</span>

              {/* Badges */}
              <div className="absolute top-4 left-4 flex flex-col gap-2">
                {product.isOnSale && discountPercent > 0 && (
                  <span className="bg-red-500 text-white text-sm font-bold px-3 py-1 rounded-full">
                    -{discountPercent}% {t('off')}
                  </span>
                )}
                {product.isBestSeller && (
                  <span className="bg-amber-500 text-white text-sm font-bold px-3 py-1 rounded-full">
                    {t('bestSeller')}
                  </span>
                )}
                {product.isNewArrival && (
                  <span className="bg-green-500 text-white text-sm font-bold px-3 py-1 rounded-full">
                    {t('newArrival')}
                  </span>
                )}
              </div>

              {/* Actions */}
              <div className="absolute top-4 right-4 flex flex-col gap-2">
                <button
                  onClick={() => setIsWishlisted(!isWishlisted)}
                  className={`p-3 rounded-full transition-colors ${
                    isWishlisted ? 'bg-red-500 text-white' : 'bg-white/90 text-slate-600 hover:text-red-500'
                  }`}
                >
                  <Heart className={`w-5 h-5 ${isWishlisted ? 'fill-current' : ''}`} />
                </button>
                <button className="p-3 bg-white/90 rounded-full text-slate-600 hover:text-pool-blue transition-colors">
                  <Share2 className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>

          {/* Product Info */}
          <div>
            <div className="mb-4">
              <p className="text-sm text-slate-500 font-medium uppercase tracking-wide mb-1">
                {product.brand}
              </p>
              <h1 className="text-3xl font-bold text-slate-900 mb-2">{product.name}</h1>

              {/* Rating */}
              <div className="flex items-center gap-3 mb-4">
                <div className="flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      className={`w-5 h-5 ${
                        star <= Math.floor(product.rating)
                          ? 'text-yellow-500 fill-yellow-500'
                          : star - 0.5 <= product.rating
                          ? 'text-yellow-500 fill-yellow-200'
                          : 'text-slate-300'
                      }`}
                    />
                  ))}
                </div>
                <span className="font-medium text-slate-900">{product.rating}</span>
                <span className="text-slate-500">({product.reviewCount} {t('reviews')})</span>
              </div>

              <p className="text-slate-600 mb-6">{product.description}</p>
            </div>

            {/* Price */}
            <div className="bg-slate-50 rounded-xl p-6 mb-6">
              <div className="flex items-baseline gap-3 mb-4">
                <span className="text-3xl font-bold text-slate-900">
                  {currencySymbol}{product.price.toLocaleString()}
                </span>
                {product.originalPrice && (
                  <>
                    <span className="text-xl text-slate-400 line-through">
                      {currencySymbol}{product.originalPrice.toLocaleString()}
                    </span>
                    <span className="text-green-600 font-semibold">
                      {t('save')} {currencySymbol}{(product.originalPrice - product.price).toLocaleString()}
                    </span>
                  </>
                )}
              </div>

              {/* Stock Status */}
              <div className="flex items-center gap-4 mb-4">
                {product.inStock ? (
                  <span className="flex items-center gap-2 text-green-600">
                    <CheckCircle className="w-5 h-5" />
                    <span className="font-medium">{t('inStock')}</span>
                    {product.stockQuantity && (
                      <span className="text-slate-500">({product.stockQuantity} {t('available')})</span>
                    )}
                  </span>
                ) : (
                  <span className="flex items-center gap-2 text-yellow-600">
                    <Truck className="w-5 h-5" />
                    <span className="font-medium">{t('preOrder')}</span>
                    {product.deliveryDays && (
                      <span className="text-slate-500">({t('shipsIn', { days: product.deliveryDays })})</span>
                    )}
                  </span>
                )}
              </div>

              {/* Installation Option */}
              {product.installationAvailable && product.installationPrice && (
                <label className="flex items-center gap-3 p-4 border border-slate-200 rounded-lg cursor-pointer hover:border-pool-blue transition-colors mb-4">
                  <input
                    type="checkbox"
                    checked={includeInstallation}
                    onChange={(e) => setIncludeInstallation(e.target.checked)}
                    className="w-5 h-5 text-pool-blue rounded border-slate-300 focus:ring-pool-blue"
                  />
                  <Wrench className="w-5 h-5 text-slate-500" />
                  <div className="flex-1">
                    <p className="font-medium text-slate-900">{t('addInstallation')}</p>
                    <p className="text-sm text-slate-500">{t('installationDesc')}</p>
                  </div>
                  <span className="font-semibold text-slate-900">
                    +{currencySymbol}{product.installationPrice}
                  </span>
                </label>
              )}

              {/* Quantity */}
              <div className="flex items-center gap-4 mb-4">
                <span className="text-slate-600">{t('quantity')}</span>
                <div className="flex items-center border border-slate-200 rounded-lg">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="p-2 hover:bg-slate-100 transition-colors"
                    disabled={quantity <= 1}
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="w-12 text-center font-medium">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="p-2 hover:bg-slate-100 transition-colors"
                    disabled={product.stockQuantity ? quantity >= product.stockQuantity : false}
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Total */}
              <div className="flex items-center justify-between py-4 border-t border-slate-200 mb-4">
                <span className="text-slate-600">{t('total')}</span>
                <span className="text-2xl font-bold text-slate-900">
                  {currencySymbol}{totalPrice.toLocaleString()}
                </span>
              </div>

              {/* Add to Cart */}
              <button className="w-full py-4 bg-pool-blue text-white rounded-xl font-semibold hover:bg-pool-dark transition-colors flex items-center justify-center gap-2 text-lg">
                <ShoppingCart className="w-5 h-5" />
                {t('addToCart')}
              </button>
            </div>

            {/* Features */}
            <div className="grid grid-cols-2 gap-4">
              <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-lg">
                <Truck className="w-5 h-5 text-pool-blue" />
                <div>
                  <p className="font-medium text-slate-900 text-sm">{t('fastDelivery')}</p>
                  <p className="text-xs text-slate-500">
                    {product.deliveryDays ? t('deliveryDays', { days: product.deliveryDays }) : t('businessDays')}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-lg">
                <Shield className="w-5 h-5 text-pool-blue" />
                <div>
                  <p className="font-medium text-slate-900 text-sm">{t('warranty')}</p>
                  <p className="text-xs text-slate-500">{product.warranty || t('defaultWarranty')}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Specifications */}
        <div className="bg-white rounded-xl border border-slate-200 p-6 mb-12">
          <h2 className="text-xl font-bold text-slate-900 mb-4">{t('specifications')}</h2>
          <div className="grid md:grid-cols-2 gap-x-8 gap-y-3">
            {Object.entries(product.specifications).map(([key, value]) => (
              <div key={key} className="flex justify-between py-2 border-b border-slate-100">
                <span className="text-slate-600">{key}</span>
                <span className="font-medium text-slate-900">{value}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Tags */}
        <div className="mb-12">
          <h3 className="text-lg font-semibold text-slate-900 mb-3">{t('tags')}</h3>
          <div className="flex flex-wrap gap-2">
            {product.tags.map(tag => (
              <Link
                key={tag}
                href={`/marketplace?search=${tag}`}
                className="bg-slate-100 text-slate-600 text-sm px-3 py-1.5 rounded-full hover:bg-pool-blue hover:text-white transition-colors"
              >
                {tag}
              </Link>
            ))}
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-slate-900">{t('relatedProducts')}</h2>
              <Link href="/marketplace" className="text-pool-blue font-medium hover:underline flex items-center gap-1">
                {tCommon('viewAll')} <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {relatedProducts.map((relatedProduct, index) => (
                <motion.div
                  key={relatedProduct.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <ProductCard product={relatedProduct} currencySymbol={currencySymbol} />
                </motion.div>
              ))}
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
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
