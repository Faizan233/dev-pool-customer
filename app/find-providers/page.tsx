'use client';

import { useState, useMemo, useCallback, useEffect, Suspense } from 'react';
import dynamic from 'next/dynamic';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslations } from 'next-intl';
import {
  Search,
  MapPin,
  Star,
  Award,
  SlidersHorizontal,
  X,
  Droplets,
  HardHat,
  Wrench,
  FlaskConical,
  CheckCircle2,
  Map,
  List,
  ArrowUpDown,
  ChevronDown,
  Calendar
} from 'lucide-react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import DashboardLayout from '@/components/dashboard/DashboardLayout';
import ImageWithFallback from '@/components/ui/ImageWithFallback';
import { mockProviders, RoleType } from '@/lib/mockData';

// Helper to format availability relative to today (returns key + params for translation)
const getAvailabilityDays = (dateStr: string): number => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const available = new Date(dateStr);
  available.setHours(0, 0, 0, 0);
  const diffTime = available.getTime() - today.getTime();
  return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
};

const sortOptionIds = ['recommended', 'soonest', 'price-low', 'price-high', 'rating', 'distance', 'reviews'] as const;

// Dynamic import for the map
const ProviderMap = dynamic(
  () => import('@/components/providers/ProviderMap'),
  {
    ssr: false,
    loading: () => (
      <div className="w-full h-full bg-gradient-to-br from-slate-100 to-slate-50 animate-pulse flex items-center justify-center">
        <div className="text-center">
          <MapPin className="w-10 h-10 text-slate-300 mx-auto mb-2" />
          <p className="text-sm text-slate-400">Loading map...</p>
        </div>
      </div>
    )
  }
);

const serviceFilterDefs: { id: RoleType | 'all'; labelKey: string; icon: React.ElementType; color: string }[] = [
  { id: 'all', labelKey: 'all', icon: CheckCircle2, color: 'bg-slate-900 text-white' },
  { id: 'Maintainer', labelKey: 'maintenance', icon: Droplets, color: 'bg-blue-500 text-white' },
  { id: 'Builder', labelKey: 'construction', icon: HardHat, color: 'bg-orange-500 text-white' },
  { id: 'Repair Specialist', labelKey: 'repairs', icon: Wrench, color: 'bg-red-500 text-white' },
  { id: 'Chemical Expert', labelKey: 'chemical', icon: FlaskConical, color: 'bg-purple-500 text-white' }
];

// Helper to format currency
const formatCurrency = (value: number, symbol: string) => {
  return `${symbol}${value.toLocaleString()}`;
};

// Helper to generate budget ranges with dynamic currency
const getMaintenanceBudgetRanges = (symbol: string, anyLabel: string) => [
  { id: 'any', label: anyLabel, min: 0, max: Infinity },
  { id: '0-100', label: `${symbol}0 - ${symbol}100`, min: 0, max: 100 },
  { id: '100-200', label: `${symbol}100 - ${symbol}200`, min: 100, max: 200 },
  { id: '200-500', label: `${symbol}200 - ${symbol}500`, min: 200, max: 500 },
  { id: '500+', label: `${symbol}500+`, min: 500, max: Infinity },
];

const getConstructionBudgetRanges = (symbol: string, anyLabel: string) => [
  { id: 'any', label: anyLabel, min: 0, max: Infinity },
  { id: '5000-10000', label: `${symbol}5,000 - ${symbol}10,000`, min: 5000, max: 10000 },
  { id: '10000-20000', label: `${symbol}10,000 - ${symbol}20,000`, min: 10000, max: 20000 },
  { id: '20000-35000', label: `${symbol}20,000 - ${symbol}35,000`, min: 20000, max: 35000 },
  { id: '35000-50000', label: `${symbol}35,000 - ${symbol}50,000`, min: 35000, max: 50000 },
  { id: '50000+', label: `${symbol}50,000+`, min: 50000, max: Infinity },
];

export default function FindProvidersPageWrapper() {
  return (
    <Suspense fallback={<div />}>
      <FindProvidersPage />
    </Suspense>
  );
}

function FindProvidersPage() {
  const t = useTranslations('providers');
  const tCommon = useTranslations('common');
  const searchParams = useSearchParams();
  const serviceType = searchParams.get('serviceType');
  const isMaintenanceMode = serviceType === 'maintenance';

  // Get currency symbol from translations
  const currencySymbol = tCommon('currencySymbol');

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedRole, setSelectedRole] = useState<RoleType | 'all'>(isMaintenanceMode ? 'Maintainer' : 'all');
  const [minRating, setMinRating] = useState(0);
  const [maxDistance, setMaxDistance] = useState(50);
  const [showFiltersModal, setShowFiltersModal] = useState(false);
  const [hoveredProviderId, setHoveredProviderId] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<'split' | 'list' | 'map'>('split');

  // Budget filters (Booking.com style)
  const [selectedBudgetRange, setSelectedBudgetRange] = useState('any');
  const [customMinBudget, setCustomMinBudget] = useState<string>('');
  const [customMaxBudget, setCustomMaxBudget] = useState<string>('');
  const [useCustomBudget, setUseCustomBudget] = useState(false);

  // Sort option
  const [sortBy, setSortBy] = useState(isMaintenanceMode ? 'soonest' : 'recommended');
  const [showSortDropdown, setShowSortDropdown] = useState(false);

  const anyPriceLabel = t('anyPrice');

  // Sort options with translated labels
  const sortOptions = sortOptionIds.map(id => ({
    id,
    label: t(`sort.${id === 'price-low' ? 'priceLow' : id === 'price-high' ? 'priceHigh' : id === 'rating' ? 'topRated' : id === 'reviews' ? 'mostReviews' : id}`)
  }));

  // Service filters with translated labels
  const serviceFilters = serviceFilterDefs.map(f => ({
    ...f,
    label: t(`serviceFilters.${f.labelKey}`)
  }));

  // Determine which budget ranges to show based on selected role
  const budgetRanges = selectedRole === 'Builder'
    ? getConstructionBudgetRanges(currencySymbol, anyPriceLabel)
    : getMaintenanceBudgetRanges(currencySymbol, anyPriceLabel);

  // Filter and sort providers
  const filteredProviders = useMemo(() => {
    let result = mockProviders.filter(provider => {
      const searchLower = searchTerm.toLowerCase();
      const matchesSearch = searchTerm === '' ||
        provider.name.toLowerCase().includes(searchLower) ||
        provider.services.some(service =>
          service.name.toLowerCase().includes(searchLower) ||
          service.description.toLowerCase().includes(searchLower)
        );

      const matchesRole = selectedRole === 'all' || provider.roleType === selectedRole;
      const matchesRating = provider.rating >= minRating;
      const matchesDistance = provider.distance <= maxDistance;

      // Budget filter
      let matchesBudget = true;
      if (useCustomBudget) {
        const minB = customMinBudget ? parseFloat(customMinBudget) : 0;
        const maxB = customMaxBudget ? parseFloat(customMaxBudget) : Infinity;
        matchesBudget = provider.priceFrom >= minB && provider.priceFrom <= maxB;
      } else if (selectedBudgetRange !== 'any') {
        const range = budgetRanges.find(r => r.id === selectedBudgetRange);
        if (range) {
          matchesBudget = provider.priceFrom >= range.min && provider.priceFrom <= range.max;
        }
      }

      return matchesSearch && matchesRole && matchesRating && matchesDistance && matchesBudget;
    });

    // Sort providers
    switch (sortBy) {
      case 'soonest':
        result = [...result].sort((a, b) => new Date(a.nextAvailableDate).getTime() - new Date(b.nextAvailableDate).getTime());
        break;
      case 'price-low':
        result = [...result].sort((a, b) => a.priceFrom - b.priceFrom);
        break;
      case 'price-high':
        result = [...result].sort((a, b) => b.priceFrom - a.priceFrom);
        break;
      case 'rating':
        result = [...result].sort((a, b) => b.rating - a.rating);
        break;
      case 'distance':
        result = [...result].sort((a, b) => a.distance - b.distance);
        break;
      case 'reviews':
        result = [...result].sort((a, b) => b.reviewCount - a.reviewCount);
        break;
      default:
        // 'recommended' - featured first, then by rating
        result = [...result].sort((a, b) => {
          if (a.featured && !b.featured) return -1;
          if (!a.featured && b.featured) return 1;
          return b.rating - a.rating;
        });
    }

    return result;
  }, [searchTerm, selectedRole, minRating, maxDistance, selectedBudgetRange, customMinBudget, customMaxBudget, useCustomBudget, sortBy, budgetRanges]);

  const handleMarkerHover = useCallback((id: string | null) => {
    setHoveredProviderId(id);
  }, []);

  const handleMarkerClick = useCallback((id: string) => {
    window.location.href = `/providers/${id}`;
  }, []);

  const activeFiltersCount = [
    minRating > 0,
    maxDistance < 50,
    selectedBudgetRange !== 'any',
    useCustomBudget && (customMinBudget || customMaxBudget),
  ].filter(Boolean).length;

  // Reset budget when role changes
  const handleRoleChange = (role: RoleType | 'all') => {
    setSelectedRole(role);
    setSelectedBudgetRange('any');
    setCustomMinBudget('');
    setCustomMaxBudget('');
    setUseCustomBudget(false);
  };

  return (
    <DashboardLayout>
      <div className="h-[calc(100vh-64px)] flex flex-col -mx-4 lg:-mx-6 -my-4 lg:-my-6 overflow-hidden">
        {/* Header Section */}
        <div className="flex-shrink-0 px-3 sm:px-4 lg:px-6 py-3 sm:py-4 bg-white border-b border-slate-200">
          {/* Title Row */}
          <div className="flex items-center justify-between mb-3 sm:mb-4">
            <div>
              <h1 className="text-xl sm:text-2xl font-bold text-slate-900">{t('title')}</h1>
              <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
                {t('providersAvailable', { count: filteredProviders.length })}
              </p>
            </div>

            {/* View Toggle - Tablet & Desktop */}
            <div className="hidden sm:flex items-center gap-1 bg-slate-100 rounded-lg p-1">
              <button
                onClick={() => setViewMode('split')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm font-medium transition-all ${
                  viewMode === 'split' ? 'bg-white shadow-sm text-slate-900' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <List className="w-4 h-4" />
                <Map className="w-4 h-4" />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm font-medium transition-all ${
                  viewMode === 'list' ? 'bg-white shadow-sm text-slate-900' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <List className="w-4 h-4" />
              </button>
              <button
                onClick={() => setViewMode('map')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm font-medium transition-all ${
                  viewMode === 'map' ? 'bg-white shadow-sm text-slate-900' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Map className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Search and Filters Row */}
          <div className="flex flex-col gap-2 sm:gap-3">
            {/* Search Bar and Sort */}
            <div className="flex flex-col sm:flex-row gap-2 sm:gap-3">
              <div className="relative flex-1 sm:max-w-md">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 sm:w-5 h-4 sm:h-5 text-slate-400" />
                <input
                  type="text"
                  placeholder={t('searchServices')}
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-9 sm:pl-10 pr-9 sm:pr-10 py-2 sm:py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-pool-blue focus:border-transparent focus:bg-white transition-all outline-none text-sm"
                />
                {searchTerm && (
                  <button
                    onClick={() => setSearchTerm('')}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>

              {/* Sort Dropdown - Booking.com style */}
              <div className="relative">
                <button
                  onClick={() => setShowSortDropdown(!showSortDropdown)}
                  className="flex items-center gap-2 px-3 py-2 sm:py-2.5 bg-white border border-slate-200 rounded-xl hover:border-slate-300 transition-all text-sm font-medium text-slate-700 min-w-[160px] justify-between"
                >
                  <div className="flex items-center gap-2">
                    <ArrowUpDown className="w-4 h-4 text-slate-400" />
                    <span>{sortOptions.find(o => o.id === sortBy)?.label}</span>
                  </div>
                  <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform ${showSortDropdown ? 'rotate-180' : ''}`} />
                </button>

                <AnimatePresence>
                  {showSortDropdown && (
                    <>
                      <div
                        className="fixed inset-0 z-40"
                        onClick={() => setShowSortDropdown(false)}
                      />
                      <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="absolute right-0 top-full mt-1 bg-white border border-slate-200 rounded-xl shadow-lg z-50 py-1 min-w-[200px]"
                      >
                        {sortOptions.map((option) => (
                          <button
                            key={option.id}
                            onClick={() => {
                              setSortBy(option.id);
                              setShowSortDropdown(false);
                            }}
                            className={`w-full text-left px-4 py-2.5 text-sm hover:bg-slate-50 transition-colors ${
                              sortBy === option.id ? 'text-pool-blue font-semibold bg-pool-blue/5' : 'text-slate-700'
                            }`}
                          >
                            {option.label}
                          </button>
                        ))}
                      </motion.div>
                    </>
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* Service Type Pills */}
            <div className="flex items-center gap-1.5 sm:gap-2 overflow-x-auto pb-1 scrollbar-hide -mx-3 px-3 sm:mx-0 sm:px-0">
              {isMaintenanceMode ? (
                <div className="flex items-center gap-1.5 px-3 py-2 rounded-full text-sm font-medium bg-blue-500 text-white shadow-md">
                  <Droplets className="w-4 h-4" />
                  <span>{t('maintenanceProviders')}</span>
                </div>
              ) : (
                serviceFilters.map((filter) => {
                  const Icon = filter.icon;
                  const isActive = selectedRole === filter.id;
                  return (
                    <button
                      key={filter.id}
                      onClick={() => handleRoleChange(filter.id)}
                      className={`flex items-center gap-1 sm:gap-1.5 px-2.5 sm:px-3 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-medium whitespace-nowrap transition-all ${
                        isActive
                          ? filter.color + ' shadow-md'
                          : 'bg-white border border-slate-200 text-slate-600 hover:border-slate-300 hover:bg-slate-50'
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                      <span>{filter.label}</span>
                    </button>
                  );
                })
              )}

              {/* More Filters Button */}
              <button
                onClick={() => setShowFiltersModal(true)}
                className={`flex items-center gap-1 sm:gap-1.5 px-2.5 sm:px-3 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-medium whitespace-nowrap transition-all border ${
                  activeFiltersCount > 0
                    ? 'bg-pool-blue text-white border-pool-blue'
                    : 'bg-white border-slate-200 text-slate-600 hover:border-slate-300'
                }`}
              >
                <SlidersHorizontal className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                <span>{t('filtersTitle')}</span>
                {activeFiltersCount > 0 && (
                  <span className="bg-white text-pool-blue text-xs w-4 h-4 sm:w-5 sm:h-5 rounded-full flex items-center justify-center font-bold">
                    {activeFiltersCount}
                  </span>
                )}
              </button>
            </div>

            {/* Budget Range Pills - Booking.com style */}
            <div className="flex items-center gap-1.5 sm:gap-2 overflow-x-auto overflow-y-visible py-1 scrollbar-hide -mx-3 px-3 sm:mx-0 sm:px-0">
              <div className="flex items-center gap-1.5 text-sm font-medium text-slate-600 mr-1 flex-shrink-0">
                <span className="text-base">{currencySymbol}</span>
                <span className="hidden sm:inline">{t('budget')}:</span>
              </div>
              {budgetRanges.map((range) => (
                <button
                  key={range.id}
                  onClick={() => {
                    setSelectedBudgetRange(range.id);
                    setUseCustomBudget(false);
                  }}
                  className={`px-2.5 sm:px-3 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-medium whitespace-nowrap transition-all flex-shrink-0 ${
                    selectedBudgetRange === range.id && !useCustomBudget
                      ? 'bg-slate-900 text-white shadow-md'
                      : 'bg-white border border-slate-200 text-slate-600 hover:border-slate-300 hover:bg-slate-50'
                  }`}
                >
                  {range.label}
                </button>
              ))}

              {/* Custom Budget */}
              <div className="flex items-center gap-1.5 ml-1 flex-shrink-0">
                <div className="relative">
                  <span className="absolute left-2.5 top-1/2 -translate-y-1/2 text-xs text-slate-400">{currencySymbol}</span>
                  <input
                    type="number"
                    placeholder="Min"
                    value={customMinBudget}
                    onChange={(e) => {
                      setCustomMinBudget(e.target.value);
                      setUseCustomBudget(true);
                      setSelectedBudgetRange('any');
                    }}
                    className="w-20 sm:w-24 pl-6 pr-2 py-1.5 sm:py-2 text-xs sm:text-sm border border-slate-200 rounded-lg focus:ring-2 focus:ring-pool-blue focus:border-transparent outline-none bg-white"
                  />
                </div>
                <span className="text-slate-400 text-sm">-</span>
                <div className="relative">
                  <span className="absolute left-2.5 top-1/2 -translate-y-1/2 text-xs text-slate-400">{currencySymbol}</span>
                  <input
                    type="number"
                    placeholder="Max"
                    value={customMaxBudget}
                    onChange={(e) => {
                      setCustomMaxBudget(e.target.value);
                      setUseCustomBudget(true);
                      setSelectedBudgetRange('any');
                    }}
                    className="w-20 sm:w-24 pl-6 pr-2 py-1.5 sm:py-2 text-xs sm:text-sm border border-slate-200 rounded-lg focus:ring-2 focus:ring-pool-blue focus:border-transparent outline-none bg-white"
                  />
                </div>
                {useCustomBudget && (customMinBudget || customMaxBudget) && (
                  <button
                    onClick={() => {
                      setCustomMinBudget('');
                      setCustomMaxBudget('');
                      setUseCustomBudget(false);
                    }}
                    className="p-1.5 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-full transition-colors flex-shrink-0"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 flex min-h-0">
          {/* Provider List */}
          <div
            className={`overflow-y-auto transition-all duration-300 ${
              viewMode === 'map' ? 'hidden' : viewMode === 'list' ? 'w-full' : 'w-full md:w-[45%] lg:w-[35%] xl:w-[30%]'
            }`}
          >
            <div className={`p-2 sm:p-3 pb-20 sm:pb-6 ${viewMode === 'list' ? 'max-w-6xl mx-auto px-3 sm:px-4' : ''}`}>
              <div className={`grid gap-2 sm:gap-3 ${viewMode === 'list' ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4' : 'grid-cols-1'}`}>
                {filteredProviders.map((provider, index) => (
                  <Link key={provider.id} href={`/providers/${provider.id}`}>
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.05 }}
                      onMouseEnter={() => setHoveredProviderId(provider.id)}
                      onMouseLeave={() => setHoveredProviderId(null)}
                      className={`group bg-white rounded-xl overflow-hidden transition-all duration-200 cursor-pointer shadow-sm hover:shadow-md border border-slate-100 ${viewMode === 'list' ? '' : ''}`}
                    >
                      {/* Image */}
                      <div className={`relative ${viewMode === 'list' ? 'aspect-[16/10]' : 'aspect-[16/9]'}`}>
                        <ImageWithFallback
                          src={provider.coverImage}
                          alt={provider.name}
                          fill
                          className="group-hover:scale-105 transition-transform duration-300"
                        />
                        {/* Badges overlay */}
                        <div className="absolute top-3 left-3 flex flex-col gap-1.5">
                          {provider.featured && (
                            <div className="bg-gradient-to-r from-amber-400 to-orange-400 text-white px-2 py-1 rounded-lg text-xs font-semibold flex items-center gap-1 shadow-lg">
                              <Award className="w-3 h-3" />
                              {t('featured')}
                            </div>
                          )}
                        </div>
                        {/* Price tag */}
                        <div className="absolute bottom-3 right-3 bg-white/95 backdrop-blur-sm px-2.5 py-1 rounded-lg shadow-lg">
                          <span className="text-sm font-bold text-slate-900">{currencySymbol}{provider.priceFrom.toLocaleString()}</span>
                          <span className="text-xs text-slate-500 ml-0.5">+</span>
                        </div>
                      </div>

                      {/* Content */}
                      <div className={`p-3 ${viewMode === 'list' ? '' : ''}`}>
                        <div className="flex items-start justify-between gap-2 mb-1.5">
                          <div className="min-w-0 flex-1">
                            <h3 className="font-semibold text-sm text-slate-900 group-hover:text-pool-blue transition-colors truncate">
                              {provider.name}
                            </h3>
                            <span className="text-xs text-slate-500">
                              {provider.roleType}
                            </span>
                          </div>
                          <div className="flex items-center gap-0.5 text-slate-900 flex-shrink-0">
                            <Star className="w-3.5 h-3.5 fill-yellow-400 text-yellow-400" />
                            <span className="text-sm font-semibold">{provider.rating}</span>
                          </div>
                        </div>

                        {/* Location & Price */}
                        <div className="flex items-center justify-between text-xs text-slate-500 mb-2">
                          <div className="flex items-center gap-1">
                            <MapPin className="w-3 h-3" />
                            <span>{provider.distance} km</span>
                          </div>
                          <span className="font-semibold text-slate-900">{currencySymbol}{provider.priceFrom.toLocaleString()}+</span>
                        </div>

                        {/* Next Available Date */}
                        <div className="flex items-center gap-1 text-xs text-green-600 mb-2">
                          <Calendar className="w-3 h-3" />
                          <span className="font-medium">{(() => {
                            const days = getAvailabilityDays(provider.nextAvailableDate);
                            if (days <= 0) return t('availableToday');
                            if (days === 1) return t('tomorrow');
                            return t('days', { count: days });
                          })()}</span>
                        </div>

                        {/* Services - compact */}
                        <div className="flex flex-wrap gap-1">
                          {provider.services.slice(0, 2).map((service) => (
                            <span
                              key={service.id}
                              className="text-xs text-slate-500 bg-slate-50 px-1.5 py-0.5 rounded"
                            >
                              {service.name}
                            </span>
                          ))}
                          {provider.services.length > 2 && (
                            <span className="text-xs text-slate-400">
                              +{provider.services.length - 2}
                            </span>
                          )}
                        </div>
                      </div>
                    </motion.div>
                  </Link>
                ))}
              </div>

              {/* Empty State */}
              {filteredProviders.length === 0 && (
                <div className="text-center py-16">
                  <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Search className="w-10 h-10 text-slate-300" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-2">{t('noProviders')}</h3>
                  <p className="text-slate-500 mb-6 max-w-md mx-auto">
                    {t('adjustFiltersSearch')}
                  </p>
                  <button
                    onClick={() => {
                      setSearchTerm('');
                      setSelectedRole('all');
                      setMinRating(0);
                      setMaxDistance(50);
                      setSelectedBudgetRange('any');
                      setCustomMinBudget('');
                      setCustomMaxBudget('');
                      setUseCustomBudget(false);
                      setSortBy('recommended');
                    }}
                    className="px-6 py-2.5 bg-pool-blue text-white rounded-xl font-semibold hover:bg-pool-dark transition-all"
                  >
                    {t('clearAllFilters')}
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Map Section */}
          <div
            className={`bg-slate-100 transition-all duration-300 ${
              viewMode === 'list' ? 'hidden' : viewMode === 'map' ? 'w-full' : 'hidden md:block md:w-[55%] lg:w-[65%] xl:w-[70%]'
            }`}
          >
            <div className="h-full sticky top-0">
              <ProviderMap
                providers={filteredProviders}
                hoveredProviderId={hoveredProviderId}
                onMarkerHover={handleMarkerHover}
                onMarkerClick={handleMarkerClick}
              />
            </div>
          </div>
        </div>

        {/* Mobile View Toggle - Only on small screens */}
        <div className="sm:hidden fixed bottom-6 left-1/2 -translate-x-1/2 z-50">
          <div className="flex items-center gap-1 bg-white rounded-full shadow-lg border border-slate-200 p-1.5">
            <button
              onClick={() => setViewMode('list')}
              className={`flex items-center gap-1.5 px-4 py-2.5 rounded-full text-sm font-medium transition-all ${
                viewMode === 'list' || viewMode === 'split' ? 'bg-slate-900 text-white' : 'text-slate-600'
              }`}
            >
              <List className="w-4 h-4" />
              {t('list')}
            </button>
            <button
              onClick={() => setViewMode('map')}
              className={`flex items-center gap-1.5 px-4 py-2.5 rounded-full text-sm font-medium transition-all ${
                viewMode === 'map' ? 'bg-slate-900 text-white' : 'text-slate-600'
              }`}
            >
              <Map className="w-4 h-4" />
              {t('map')}
            </button>
          </div>
        </div>

        {/* Filters Modal */}
        <AnimatePresence>
          {showFiltersModal && (
            <>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 bg-black/50 z-50"
                onClick={() => setShowFiltersModal(false)}
              />
              <motion.div
                initial={{ opacity: 0, y: '100%' }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: '100%' }}
                transition={{ type: 'spring', damping: 25, stiffness: 300 }}
                className="fixed inset-x-0 bottom-0 sm:inset-auto sm:left-1/2 sm:top-1/2 sm:-translate-x-1/2 sm:-translate-y-1/2 w-full sm:max-w-md bg-white rounded-t-2xl sm:rounded-2xl shadow-2xl z-50 overflow-hidden max-h-[85vh] sm:max-h-[80vh]"
              >
                {/* Drag handle for mobile */}
                <div className="sm:hidden flex justify-center pt-3 pb-1">
                  <div className="w-10 h-1 bg-slate-300 rounded-full" />
                </div>

                <div className="flex items-center justify-between p-4 pt-2 sm:pt-4 border-b border-slate-100">
                  <h2 className="text-lg font-bold text-slate-900">{t('filtersTitle')}</h2>
                  <button
                    onClick={() => setShowFiltersModal(false)}
                    className="p-2 hover:bg-slate-100 rounded-full transition-colors"
                  >
                    <X className="w-5 h-5 text-slate-500" />
                  </button>
                </div>

                <div className="p-4 space-y-6 overflow-y-auto max-h-[60vh] sm:max-h-none">
                  {/* Budget Filter - Booking.com style */}
                  <div>
                    <label className="block text-sm font-semibold text-slate-900 mb-3">
                      <div className="flex items-center gap-2">
                        <span className="text-base">{currencySymbol}</span>
                        {t('yourBudget')}
                      </div>
                    </label>
                    <div className="grid grid-cols-2 gap-2 mb-3">
                      {budgetRanges.map((range) => (
                        <button
                          key={range.id}
                          onClick={() => {
                            setSelectedBudgetRange(range.id);
                            setUseCustomBudget(false);
                            setCustomMinBudget('');
                            setCustomMaxBudget('');
                          }}
                          className={`py-2.5 px-3 rounded-xl text-sm font-medium transition-all text-left ${
                            selectedBudgetRange === range.id && !useCustomBudget
                              ? 'bg-slate-900 text-white'
                              : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                          }`}
                        >
                          {range.label}
                        </button>
                      ))}
                    </div>

                    {/* Custom Budget Input */}
                    <div className="flex items-center gap-2 pt-3 border-t border-slate-100">
                      <span className="text-xs text-slate-500">{t('custom')}</span>
                      <div className="relative flex-1">
                        <span className="absolute left-2.5 top-1/2 -translate-y-1/2 text-sm text-slate-400">{currencySymbol}</span>
                        <input
                          type="number"
                          placeholder="Min"
                          value={customMinBudget}
                          onChange={(e) => {
                            setCustomMinBudget(e.target.value);
                            setUseCustomBudget(true);
                            setSelectedBudgetRange('any');
                          }}
                          className="w-full pl-7 pr-2 py-2.5 text-sm border border-slate-200 rounded-lg focus:ring-2 focus:ring-pool-blue focus:border-transparent outline-none"
                        />
                      </div>
                      <span className="text-slate-400">-</span>
                      <div className="relative flex-1">
                        <span className="absolute left-2.5 top-1/2 -translate-y-1/2 text-sm text-slate-400">{currencySymbol}</span>
                        <input
                          type="number"
                          placeholder="Max"
                          value={customMaxBudget}
                          onChange={(e) => {
                            setCustomMaxBudget(e.target.value);
                            setUseCustomBudget(true);
                            setSelectedBudgetRange('any');
                          }}
                          className="w-full pl-7 pr-2 py-2.5 text-sm border border-slate-200 rounded-lg focus:ring-2 focus:ring-pool-blue focus:border-transparent outline-none"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Rating Filter */}
                  <div>
                    <label className="block text-sm font-semibold text-slate-900 mb-3">
                      {t('minimumRating')}
                    </label>
                    <div className="flex gap-2">
                      {[0, 3.5, 4.0, 4.5].map((rating) => (
                        <button
                          key={rating}
                          onClick={() => setMinRating(rating)}
                          className={`flex-1 flex items-center justify-center gap-1 py-2.5 rounded-xl text-sm font-medium transition-all ${
                            minRating === rating
                              ? 'bg-slate-900 text-white'
                              : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                          }`}
                        >
                          {rating === 0 ? (
                            t('any')
                          ) : (
                            <>
                              <Star className="w-3.5 h-3.5 fill-current" />
                              {rating}+
                            </>
                          )}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Distance Filter */}
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <label className="text-sm font-semibold text-slate-900">
                        {t('maximumDistance')}
                      </label>
                      <span className="text-sm font-medium text-pool-blue">{maxDistance} km</span>
                    </div>
                    <input
                      type="range"
                      min="5"
                      max="50"
                      step="5"
                      value={maxDistance}
                      onChange={(e) => setMaxDistance(Number(e.target.value))}
                      className="w-full h-2 bg-slate-200 rounded-full appearance-none cursor-pointer accent-pool-blue"
                    />
                    <div className="flex justify-between text-xs text-slate-400 mt-1">
                      <span>5 km</span>
                      <span>50 km</span>
                    </div>
                  </div>

                  {/* Sort By */}
                  <div>
                    <label className="block text-sm font-semibold text-slate-900 mb-3">
                      {t('sortBy')}
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      {sortOptions.map((option) => (
                        <button
                          key={option.id}
                          onClick={() => setSortBy(option.id)}
                          className={`py-2.5 px-3 rounded-xl text-sm font-medium transition-all text-left ${
                            sortBy === option.id
                              ? 'bg-pool-blue text-white'
                              : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                          }`}
                        >
                          {option.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="p-4 bg-slate-50 border-t border-slate-100 flex gap-3">
                  <button
                    onClick={() => {
                      setMinRating(0);
                      setMaxDistance(50);
                      setSelectedBudgetRange('any');
                      setCustomMinBudget('');
                      setCustomMaxBudget('');
                      setUseCustomBudget(false);
                      setSortBy('recommended');
                    }}
                    className="flex-1 py-2.5 text-slate-600 font-medium hover:bg-slate-100 rounded-xl transition-colors"
                  >
                    {t('resetAll')}
                  </button>
                  <button
                    onClick={() => setShowFiltersModal(false)}
                    className="flex-1 py-2.5 bg-slate-900 text-white font-semibold rounded-xl hover:bg-slate-800 transition-colors"
                  >
                    {t('showResults', { count: filteredProviders.length })}
                  </button>
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </div>
    </DashboardLayout>
  );
}
