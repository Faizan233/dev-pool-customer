'use client';

import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslations } from 'next-intl';
import { Search, ShoppingBag, ArrowLeft, Flame, Sparkles, TrendingUp, ChevronRight, ChevronDown } from 'lucide-react';
import Link from 'next/link';
import DashboardLayout from '@/components/dashboard/DashboardLayout';
import ProductCard from '@/components/marketplace/ProductCard';
import ProductFilters from '@/components/marketplace/ProductFilters';
import {
  mockProducts,
  equipmentCategories,
  EquipmentCategory,
  MarketplaceProduct,
  getFeaturedProducts,
  getBestSellers,
  getNewArrivals,
  getOnSaleProducts
} from '@/lib/marketplaceData';

export default function MarketplacePage() {
  const t = useTranslations('marketplace');
  const tCommon = useTranslations('common');

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<EquipmentCategory | 'all'>('all');
  const [priceRange, setPriceRange] = useState({ min: 0, max: Infinity });
  const [inStockOnly, setInStockOnly] = useState(false);
  const [installationIncluded, setInstallationIncluded] = useState(false);
  const [sortBy, setSortBy] = useState('recommended');
  const [viewMode, setViewMode] = useState<'featured' | 'all'>('featured');
  const [showAllCategories, setShowAllCategories] = useState(false);

  // Number of categories to show before "More" button
  const VISIBLE_CATEGORIES = 4;

  const currencySymbol = tCommon('currencySymbol');

  // Get featured sections
  const featuredProducts = getFeaturedProducts();
  const bestSellers = getBestSellers();
  const newArrivals = getNewArrivals();
  const onSaleProducts = getOnSaleProducts();

  // Filter and sort products
  const filteredProducts = useMemo(() => {
    let products = [...mockProducts];

    // Search filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      products = products.filter(p =>
        p.name.toLowerCase().includes(query) ||
        p.brand.toLowerCase().includes(query) ||
        p.description.toLowerCase().includes(query) ||
        p.tags.some(t => t.toLowerCase().includes(query))
      );
    }

    // Category filter
    if (selectedCategory !== 'all') {
      products = products.filter(p => p.category === selectedCategory);
    }

    // Price filter
    products = products.filter(p =>
      p.price >= priceRange.min &&
      (priceRange.max === Infinity || p.price <= priceRange.max)
    );

    // In stock filter
    if (inStockOnly) {
      products = products.filter(p => p.inStock);
    }

    // Installation filter
    if (installationIncluded) {
      products = products.filter(p => p.installationAvailable);
    }

    // Sort
    switch (sortBy) {
      case 'price-low':
        products.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        products.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        products.sort((a, b) => b.rating - a.rating);
        break;
      case 'newest':
        products.sort((a, b) => (b.isNewArrival ? 1 : 0) - (a.isNewArrival ? 1 : 0));
        break;
      case 'bestselling':
        products.sort((a, b) => (b.isBestSeller ? 1 : 0) - (a.isBestSeller ? 1 : 0));
        break;
      default:
        // Recommended - featured first, then by rating
        products.sort((a, b) => {
          if (a.isFeatured && !b.isFeatured) return -1;
          if (!a.isFeatured && b.isFeatured) return 1;
          return b.rating - a.rating;
        });
        break;
    }

    return products;
  }, [searchQuery, selectedCategory, priceRange, inStockOnly, installationIncluded, sortBy]);

  // Check if any filters are active
  const hasActiveFilters = searchQuery || selectedCategory !== 'all' || priceRange.min > 0 || priceRange.max !== Infinity || inStockOnly || installationIncluded;

  // Show featured view or all products
  const showFeaturedView = viewMode === 'featured' && !hasActiveFilters;

  return (
    <DashboardLayout>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-2 text-pool-blue hover:text-pool-dark font-semibold mb-4"
          >
            <ArrowLeft className="w-4 h-4" />
            {t('backToDashboard')}
          </Link>
          <div className="flex items-center gap-3 mb-2">
            <ShoppingBag className="w-8 h-8 text-pool-blue" />
            <h1 className="text-3xl font-bold text-slate-900">{t('title')}</h1>
          </div>
          <p className="text-slate-600">{t('subtitle')}</p>
        </div>

        {/* Search Bar */}
        <div className="mb-6">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                if (e.target.value) setViewMode('all');
              }}
              placeholder={t('searchPlaceholder')}
              className="w-full pl-12 pr-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-pool-blue focus:border-transparent outline-none"
            />
          </div>
        </div>

        {/* Category Quick Links */}
        <div className="mb-6">
          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                setSelectedCategory('all');
                setViewMode('featured');
              }}
              className={`px-4 py-2 rounded-full font-medium transition-colors ${
                selectedCategory === 'all' && viewMode === 'featured'
                  ? 'bg-pool-blue text-white'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {t('featured')}
            </button>
            <button
              onClick={() => {
                setSelectedCategory('all');
                setViewMode('all');
              }}
              className={`px-4 py-2 rounded-full font-medium transition-colors ${
                selectedCategory === 'all' && viewMode === 'all'
                  ? 'bg-pool-blue text-white'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {t('allProducts')}
            </button>

            {/* Visible Categories */}
            {equipmentCategories.slice(0, VISIBLE_CATEGORIES).map(cat => (
              <button
                key={cat.id}
                onClick={() => {
                  setSelectedCategory(cat.id);
                  setViewMode('all');
                }}
                className={`px-4 py-2 rounded-full font-medium transition-colors flex items-center gap-2 ${
                  selectedCategory === cat.id
                    ? 'bg-pool-blue text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                <span>{cat.icon}</span>
                {cat.name}
              </button>
            ))}

            {/* More Categories Button with Dropdown */}
            {equipmentCategories.length > VISIBLE_CATEGORIES && (
              <div className="relative">
                <button
                  onClick={() => setShowAllCategories(!showAllCategories)}
                  className={`px-4 py-2 rounded-full font-medium transition-colors flex items-center gap-1 ${
                    showAllCategories || equipmentCategories.slice(VISIBLE_CATEGORIES).some(cat => cat.id === selectedCategory)
                      ? 'bg-pool-blue/10 text-pool-blue'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  {t('more')}
                  <ChevronDown className={`w-4 h-4 transition-transform ${showAllCategories ? 'rotate-180' : ''}`} />
                </button>

                {/* Dropdown Menu */}
                <AnimatePresence>
                  {showAllCategories && (
                    <>
                      {/* Backdrop to close dropdown */}
                      <div
                        className="fixed inset-0 z-10"
                        onClick={() => setShowAllCategories(false)}
                      />
                      <motion.div
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 8 }}
                        transition={{ duration: 0.15 }}
                        className="absolute top-full left-0 mt-2 bg-white rounded-xl shadow-lg border border-slate-200 py-2 z-20 min-w-[200px]"
                      >
                        {equipmentCategories.slice(VISIBLE_CATEGORIES).map((cat) => (
                          <button
                            key={cat.id}
                            onClick={() => {
                              setSelectedCategory(cat.id);
                              setViewMode('all');
                              setShowAllCategories(false);
                            }}
                            className={`w-full px-4 py-2.5 text-left font-medium transition-colors flex items-center gap-3 ${
                              selectedCategory === cat.id
                                ? 'bg-pool-blue/10 text-pool-blue'
                                : 'text-slate-700 hover:bg-slate-50'
                            }`}
                          >
                            <span className="text-lg">{cat.icon}</span>
                            {cat.name}
                          </button>
                        ))}
                      </motion.div>
                    </>
                  )}
                </AnimatePresence>
              </div>
            )}
          </div>
        </div>

        {showFeaturedView ? (
          // Featured View - E-commerce Homepage Style
          <div className="space-y-10">
            {/* On Sale Section */}
            {onSaleProducts.length > 0 && (
              <section>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <div className="p-2 bg-red-100 rounded-lg">
                      <Flame className="w-5 h-5 text-red-500" />
                    </div>
                    <h2 className="text-xl font-bold text-slate-900">{t('hotDeals')}</h2>
                  </div>
                  <button
                    onClick={() => setViewMode('all')}
                    className="text-pool-blue font-medium hover:underline flex items-center gap-1"
                  >
                    {tCommon('viewAll')} <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  {onSaleProducts.slice(0, 4).map((product, index) => (
                    <motion.div
                      key={product.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <ProductCard product={product} currencySymbol={currencySymbol} />
                    </motion.div>
                  ))}
                </div>
              </section>
            )}

            {/* Best Sellers Section */}
            {bestSellers.length > 0 && (
              <section>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <div className="p-2 bg-amber-100 rounded-lg">
                      <TrendingUp className="w-5 h-5 text-amber-500" />
                    </div>
                    <h2 className="text-xl font-bold text-slate-900">{t('bestSellers')}</h2>
                  </div>
                  <button
                    onClick={() => {
                      setSortBy('bestselling');
                      setViewMode('all');
                    }}
                    className="text-pool-blue font-medium hover:underline flex items-center gap-1"
                  >
                    {tCommon('viewAll')} <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  {bestSellers.slice(0, 4).map((product, index) => (
                    <motion.div
                      key={product.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <ProductCard product={product} currencySymbol={currencySymbol} />
                    </motion.div>
                  ))}
                </div>
              </section>
            )}

            {/* New Arrivals Section */}
            {newArrivals.length > 0 && (
              <section>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <div className="p-2 bg-green-100 rounded-lg">
                      <Sparkles className="w-5 h-5 text-green-500" />
                    </div>
                    <h2 className="text-xl font-bold text-slate-900">{t('newArrivals')}</h2>
                  </div>
                  <button
                    onClick={() => {
                      setSortBy('newest');
                      setViewMode('all');
                    }}
                    className="text-pool-blue font-medium hover:underline flex items-center gap-1"
                  >
                    {tCommon('viewAll')} <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  {newArrivals.slice(0, 4).map((product, index) => (
                    <motion.div
                      key={product.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <ProductCard product={product} currencySymbol={currencySymbol} />
                    </motion.div>
                  ))}
                </div>
              </section>
            )}

            {/* Shop by Category */}
            <section>
              <h2 className="text-xl font-bold text-slate-900 mb-4">{t('shopByCategory')}</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {equipmentCategories.map((cat, index) => (
                  <motion.button
                    key={cat.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    onClick={() => {
                      setSelectedCategory(cat.id);
                      setViewMode('all');
                    }}
                    className="p-6 bg-white rounded-xl border border-slate-200 hover:border-pool-blue hover:shadow-md transition-all text-center group"
                  >
                    <span className="text-4xl mb-3 block">{cat.icon}</span>
                    <h3 className="font-semibold text-slate-900 group-hover:text-pool-blue transition-colors">
                      {cat.name}
                    </h3>
                    <p className="text-sm text-slate-500 mt-1">{cat.description}</p>
                  </motion.button>
                ))}
              </div>
            </section>
          </div>
        ) : (
          // All Products View with Filters
          <div className="flex gap-8">
            {/* Filters Sidebar */}
            <div className="w-64 flex-shrink-0 hidden lg:block">
              <div className="bg-white rounded-xl border border-slate-200 p-4 sticky top-4">
                <ProductFilters
                  selectedCategory={selectedCategory}
                  onCategoryChange={(cat) => {
                    setSelectedCategory(cat);
                  }}
                  priceRange={priceRange}
                  onPriceRangeChange={setPriceRange}
                  inStockOnly={inStockOnly}
                  onInStockChange={setInStockOnly}
                  installationIncluded={installationIncluded}
                  onInstallationChange={setInstallationIncluded}
                  sortBy={sortBy}
                  onSortChange={setSortBy}
                  currencySymbol={currencySymbol}
                />
              </div>
            </div>

            {/* Products Grid */}
            <div className="flex-1">
              {/* Mobile Filters */}
              <div className="lg:hidden mb-4">
                <ProductFilters
                  selectedCategory={selectedCategory}
                  onCategoryChange={setSelectedCategory}
                  priceRange={priceRange}
                  onPriceRangeChange={setPriceRange}
                  inStockOnly={inStockOnly}
                  onInStockChange={setInStockOnly}
                  installationIncluded={installationIncluded}
                  onInstallationChange={setInstallationIncluded}
                  sortBy={sortBy}
                  onSortChange={setSortBy}
                  currencySymbol={currencySymbol}
                />
              </div>

              {/* Results Count & Sort */}
              <div className="flex items-center justify-between mb-4">
                <p className="text-slate-600">
                  {t('productsFound', { count: filteredProducts.length })}
                </p>
                <div className="flex items-center gap-4">
                  <div className="hidden lg:block">
                    <select
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value)}
                      className="px-3 py-2 border border-slate-200 rounded-lg text-sm text-slate-700"
                    >
                      <option value="recommended">{t('sort.recommended')}</option>
                      <option value="price-low">{t('sort.priceLow')}</option>
                      <option value="price-high">{t('sort.priceHigh')}</option>
                      <option value="rating">{t('sort.highestRated')}</option>
                      <option value="newest">{t('sort.newestFirst')}</option>
                      <option value="bestselling">{t('sort.bestSelling')}</option>
                    </select>
                  </div>
                  <div className="lg:hidden">
                    <select
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value)}
                      className="px-3 py-2 border border-slate-200 rounded-lg text-sm text-slate-700"
                    >
                      <option value="recommended">{t('sort.recommended')}</option>
                      <option value="price-low">{t('sort.priceLow')}</option>
                      <option value="price-high">{t('sort.priceHigh')}</option>
                      <option value="rating">{t('sort.highestRated')}</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Products */}
              {filteredProducts.length > 0 ? (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4"
                >
                  {filteredProducts.map((product, index) => (
                    <motion.div
                      key={product.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.05 }}
                    >
                      <ProductCard product={product} currencySymbol={currencySymbol} />
                    </motion.div>
                  ))}
                </motion.div>
              ) : (
                <div className="text-center py-16 bg-white rounded-xl border border-slate-200">
                  <ShoppingBag className="w-16 h-16 text-slate-300 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-slate-900 mb-2">{t('noProducts')}</h3>
                  <p className="text-slate-600 mb-4">{t('noProductsDesc')}</p>
                  <button
                    onClick={() => {
                      setSearchQuery('');
                      setSelectedCategory('all');
                      setPriceRange({ min: 0, max: Infinity });
                      setInStockOnly(false);
                      setInstallationIncluded(false);
                      setViewMode('featured');
                    }}
                    className="px-4 py-2 bg-pool-blue text-white rounded-lg font-medium hover:bg-pool-dark transition-colors"
                  >
                    {t('resetFilters')}
                  </button>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
