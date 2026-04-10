'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Filter, X, ChevronDown, Check } from 'lucide-react';
import { EquipmentCategory, equipmentCategories } from '@/lib/marketplaceData';

interface ProductFiltersProps {
  selectedCategory: EquipmentCategory | 'all';
  onCategoryChange: (category: EquipmentCategory | 'all') => void;
  priceRange: { min: number; max: number };
  onPriceRangeChange: (range: { min: number; max: number }) => void;
  inStockOnly: boolean;
  onInStockChange: (value: boolean) => void;
  installationIncluded: boolean;
  onInstallationChange: (value: boolean) => void;
  sortBy: string;
  onSortChange: (value: string) => void;
  currencySymbol?: string;
}

const priceRanges = [
  { label: 'Any Price', min: 0, max: Infinity },
  { label: 'Under €500', min: 0, max: 500 },
  { label: '€500 - €1,000', min: 500, max: 1000 },
  { label: '€1,000 - €2,500', min: 1000, max: 2500 },
  { label: '€2,500 - €5,000', min: 2500, max: 5000 },
  { label: 'Over €5,000', min: 5000, max: Infinity },
];

const sortOptions = [
  { value: 'recommended', label: 'Recommended' },
  { value: 'price-low', label: 'Price: Low to High' },
  { value: 'price-high', label: 'Price: High to Low' },
  { value: 'rating', label: 'Highest Rated' },
  { value: 'newest', label: 'Newest First' },
  { value: 'bestselling', label: 'Best Selling' },
];

export default function ProductFilters({
  selectedCategory,
  onCategoryChange,
  priceRange,
  onPriceRangeChange,
  inStockOnly,
  onInStockChange,
  installationIncluded,
  onInstallationChange,
  sortBy,
  onSortChange,
  currencySymbol = '€'
}: ProductFiltersProps) {
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  const activeFiltersCount = [
    selectedCategory !== 'all',
    priceRange.max !== Infinity || priceRange.min !== 0,
    inStockOnly,
    installationIncluded
  ].filter(Boolean).length;

  return (
    <>
      {/* Mobile Filter Button */}
      <div className="lg:hidden mb-4">
        <button
          onClick={() => setShowMobileFilters(true)}
          className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-lg text-slate-700 font-medium"
        >
          <Filter className="w-4 h-4" />
          Filters
          {activeFiltersCount > 0 && (
            <span className="bg-pool-blue text-white text-xs px-2 py-0.5 rounded-full">
              {activeFiltersCount}
            </span>
          )}
        </button>
      </div>

      {/* Mobile Filters Overlay */}
      <AnimatePresence>
        {showMobileFilters && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 z-40 lg:hidden"
              onClick={() => setShowMobileFilters(false)}
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              className="fixed right-0 top-0 bottom-0 w-full max-w-sm bg-white z-50 overflow-y-auto lg:hidden"
            >
              <div className="sticky top-0 bg-white border-b border-slate-200 p-4 flex items-center justify-between">
                <h2 className="font-semibold text-slate-900">Filters</h2>
                <button onClick={() => setShowMobileFilters(false)}>
                  <X className="w-5 h-5 text-slate-500" />
                </button>
              </div>
              <div className="p-4 space-y-6">
                <FilterContent
                  selectedCategory={selectedCategory}
                  onCategoryChange={onCategoryChange}
                  priceRange={priceRange}
                  onPriceRangeChange={onPriceRangeChange}
                  inStockOnly={inStockOnly}
                  onInStockChange={onInStockChange}
                  installationIncluded={installationIncluded}
                  onInstallationChange={onInstallationChange}
                  sortBy={sortBy}
                  onSortChange={onSortChange}
                  currencySymbol={currencySymbol}
                />
              </div>
              <div className="sticky bottom-0 bg-white border-t border-slate-200 p-4">
                <button
                  onClick={() => setShowMobileFilters(false)}
                  className="w-full py-3 bg-pool-blue text-white rounded-lg font-semibold"
                >
                  Apply Filters
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Desktop Filters */}
      <div className="hidden lg:block space-y-6">
        <FilterContent
          selectedCategory={selectedCategory}
          onCategoryChange={onCategoryChange}
          priceRange={priceRange}
          onPriceRangeChange={onPriceRangeChange}
          inStockOnly={inStockOnly}
          onInStockChange={onInStockChange}
          installationIncluded={installationIncluded}
          onInstallationChange={onInstallationChange}
          sortBy={sortBy}
          onSortChange={onSortChange}
          currencySymbol={currencySymbol}
        />
      </div>
    </>
  );
}

function FilterContent({
  selectedCategory,
  onCategoryChange,
  priceRange,
  onPriceRangeChange,
  inStockOnly,
  onInStockChange,
  installationIncluded,
  onInstallationChange,
  sortBy,
  onSortChange,
  currencySymbol
}: Omit<ProductFiltersProps, 'showMobileFilters' | 'setShowMobileFilters'>) {
  return (
    <>
      {/* Categories */}
      <div>
        <h3 className="font-semibold text-slate-900 mb-3">Category</h3>
        <div className="space-y-2">
          <button
            onClick={() => onCategoryChange('all')}
            className={`w-full text-left px-3 py-2 rounded-lg transition-colors flex items-center justify-between ${
              selectedCategory === 'all'
                ? 'bg-pool-blue/10 text-pool-blue font-medium'
                : 'text-slate-700 hover:bg-slate-100'
            }`}
          >
            All Categories
            {selectedCategory === 'all' && <Check className="w-4 h-4" />}
          </button>
          {equipmentCategories.map(cat => (
            <button
              key={cat.id}
              onClick={() => onCategoryChange(cat.id)}
              className={`w-full text-left px-3 py-2 rounded-lg transition-colors flex items-center justify-between ${
                selectedCategory === cat.id
                  ? 'bg-pool-blue/10 text-pool-blue font-medium'
                  : 'text-slate-700 hover:bg-slate-100'
              }`}
            >
              <span className="flex items-center gap-2">
                <span>{cat.icon}</span>
                {cat.name}
              </span>
              {selectedCategory === cat.id && <Check className="w-4 h-4" />}
            </button>
          ))}
        </div>
      </div>

      {/* Price Range */}
      <div>
        <h3 className="font-semibold text-slate-900 mb-3">Price Range</h3>
        <div className="space-y-2">
          {priceRanges.map((range, index) => (
            <button
              key={index}
              onClick={() => onPriceRangeChange({ min: range.min, max: range.max })}
              className={`w-full text-left px-3 py-2 rounded-lg transition-colors flex items-center justify-between ${
                priceRange.min === range.min && priceRange.max === range.max
                  ? 'bg-pool-blue/10 text-pool-blue font-medium'
                  : 'text-slate-700 hover:bg-slate-100'
              }`}
            >
              {range.label}
              {priceRange.min === range.min && priceRange.max === range.max && (
                <Check className="w-4 h-4" />
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Availability */}
      <div>
        <h3 className="font-semibold text-slate-900 mb-3">Availability</h3>
        <label className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-slate-100 cursor-pointer">
          <input
            type="checkbox"
            checked={inStockOnly}
            onChange={(e) => onInStockChange(e.target.checked)}
            className="w-4 h-4 text-pool-blue border-slate-300 rounded focus:ring-pool-blue"
          />
          <span className="text-slate-700">In stock only</span>
        </label>
        <label className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-slate-100 cursor-pointer">
          <input
            type="checkbox"
            checked={installationIncluded}
            onChange={(e) => onInstallationChange(e.target.checked)}
            className="w-4 h-4 text-pool-blue border-slate-300 rounded focus:ring-pool-blue"
          />
          <span className="text-slate-700">Installation available</span>
        </label>
      </div>

      {/* Sort By */}
      <div>
        <h3 className="font-semibold text-slate-900 mb-3">Sort By</h3>
        <div className="space-y-2">
          {sortOptions.map(option => (
            <button
              key={option.value}
              onClick={() => onSortChange(option.value)}
              className={`w-full text-left px-3 py-2 rounded-lg transition-colors flex items-center justify-between ${
                sortBy === option.value
                  ? 'bg-pool-blue/10 text-pool-blue font-medium'
                  : 'text-slate-700 hover:bg-slate-100'
              }`}
            >
              {option.label}
              {sortBy === option.value && <Check className="w-4 h-4" />}
            </button>
          ))}
        </div>
      </div>

      {/* Reset Filters */}
      <button
        onClick={() => {
          onCategoryChange('all');
          onPriceRangeChange({ min: 0, max: Infinity });
          onInStockChange(false);
          onInstallationChange(false);
          onSortChange('recommended');
        }}
        className="w-full py-2 text-slate-600 hover:text-slate-900 font-medium text-sm"
      >
        Reset all filters
      </button>
    </>
  );
}
