'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { useTranslations } from 'next-intl';
import {
  Star,
  MapPin,
  Phone,
  Mail,
  Calendar,
  MessageCircle,
  BadgeCheck,
  Shield,
  Clock,
  CheckCircle2,
  ArrowLeft,
  ShoppingBag
} from 'lucide-react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import DashboardLayout from '@/components/dashboard/DashboardLayout';
import Avatar from '@/components/ui/Avatar';
import ImageWithFallback from '@/components/ui/ImageWithFallback';
import { mockProviders } from '@/lib/mockData';

type TabType = 'overview' | 'services' | 'products' | 'projects' | 'reviews';

export default function ProviderDetailPage() {
  const t = useTranslations('providers');
  const tCommon = useTranslations('common');
  const params = useParams();
  const [activeTab, setActiveTab] = useState<TabType>('overview');

  const provider = mockProviders.find(p => p.id === params.id);

  if (!provider) {
    return (
      <DashboardLayout>
        <div className="text-center py-12">
          <p className="text-slate-600">{t('notFound')}</p>
          <Link href="/find-providers" className="text-pool-blue hover:text-pool-dark mt-4 inline-block">
            {t('backToProviders')}
          </Link>
        </div>
      </DashboardLayout>
    );
  }

  const tabs: { id: TabType; labelKey: string }[] = [
    { id: 'overview', labelKey: 'tabs.overview' },
    { id: 'services', labelKey: 'tabs.services' },
    { id: 'products', labelKey: 'tabs.products' },
    { id: 'projects', labelKey: 'tabs.projects' },
    { id: 'reviews', labelKey: 'tabs.reviews' }
  ];

  const ratingBreakdown = [
    { stars: 5, count: 85, percentage: 67 },
    { stars: 4, count: 30, percentage: 24 },
    { stars: 3, count: 8, percentage: 6 },
    { stars: 2, count: 3, percentage: 2 },
    { stars: 1, count: 1, percentage: 1 }
  ];

  return (
    <DashboardLayout>
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Back Button */}
        <Link
          href="/find-providers"
          className="inline-flex items-center gap-2 text-pool-blue hover:text-pool-dark font-semibold"
        >
          <ArrowLeft className="w-4 h-4" />
          {t('backToProviders')}
        </Link>

        {/* Cover Image */}
        <div className="relative h-64 rounded-xl overflow-hidden">
          <ImageWithFallback
            src={provider.coverImage}
            alt={provider.name}
            fill
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent z-10" />
        </div>

        {/* Provider Header */}
        <div className="bg-white rounded-xl shadow-md p-6 -mt-20 relative z-10">
          <div className="flex flex-col md:flex-row gap-6">
            {/* Avatar */}
            <div className="flex-shrink-0 w-[136px] h-[136px] rounded-full border-4 border-white shadow-lg overflow-hidden">
              <Avatar
                src={provider.avatar}
                alt={provider.name}
                size="2xl"
              />
            </div>

            {/* Info */}
            <div className="flex-1">
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                <div>
                  <h1 className="text-3xl font-bold text-slate-900 mb-2">{provider.name}</h1>
                  <div className="flex items-center gap-2 mb-3">
                    <span className="px-3 py-1 bg-gradient-primary text-white text-sm font-semibold rounded-full">
                      {provider.roleType}
                    </span>
                    {provider.verified && (
                      <div className="flex items-center gap-1 text-blue-600 text-sm">
                        <BadgeCheck className="w-4 h-4" />
                        <span>{t('verified')}</span>
                      </div>
                    )}
                  </div>

                  <div className="flex items-center gap-4 text-sm text-slate-600 mb-3">
                    <div className="flex items-center gap-1">
                      <Star className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                      <span className="font-semibold text-slate-900">{provider.rating}</span>
                      <span>({provider.reviewCount} {t('reviews')})</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <MapPin className="w-4 h-4" />
                      <span>{provider.location}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 text-sm">
                    {provider.licensed && (
                      <div className="flex items-center gap-1 text-green-600">
                        <Shield className="w-4 h-4" />
                        <span>{t('licensed')}</span>
                      </div>
                    )}
                    {provider.insured && (
                      <div className="flex items-center gap-1 text-purple-600">
                        <Shield className="w-4 h-4" />
                        <span>{t('insured')}</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-col gap-2">
                  <Link href={`/bookings/confirm/${provider.id}`}>
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="w-full px-6 py-3 bg-gradient-primary text-white rounded-lg font-semibold shadow-lg hover:shadow-xl transition-all"
                    >
                      <Calendar className="w-4 h-4 inline mr-2" />
                      {t('bookService')}
                    </motion.button>
                  </Link>
                  <button className="px-6 py-3 border-2 border-slate-200 text-slate-700 rounded-lg font-semibold hover:bg-slate-50 transition-all">
                    <MessageCircle className="w-4 h-4 inline mr-2" />
                    {t('message')}
                  </button>
                  <button className="px-6 py-3 border-2 border-slate-200 text-slate-700 rounded-lg font-semibold hover:bg-slate-50 transition-all">
                    <Phone className="w-4 h-4 inline mr-2" />
                    {t('call')}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-xl shadow-md">
          <div className="border-b border-slate-200">
            <div className="flex gap-8 px-6">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`py-4 font-semibold border-b-2 transition-colors ${
                    activeTab === tab.id
                      ? 'border-pool-blue text-pool-blue'
                      : 'border-transparent text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {t(tab.labelKey)}
                </button>
              ))}
            </div>
          </div>

          <div className="p-6">
            {/* Overview Tab */}
            {activeTab === 'overview' && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-xl font-bold text-slate-900 mb-3">{t('about')}</h2>
                  <p className="text-slate-600 leading-relaxed">{provider.description}</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="bg-slate-50 rounded-lg p-4">
                    <div className="flex items-center gap-2 text-pool-blue mb-2">
                      <Clock className="w-5 h-5" />
                      <span className="font-semibold">{t('responseTime')}</span>
                    </div>
                    <p className="text-slate-900 font-bold">{provider.responseTime}</p>
                  </div>

                  <div className="bg-slate-50 rounded-lg p-4">
                    <div className="flex items-center gap-2 text-pool-blue mb-2">
                      <CheckCircle2 className="w-5 h-5" />
                      <span className="font-semibold">{t('completionRate')}</span>
                    </div>
                    <p className="text-slate-900 font-bold">{provider.completionRate}%</p>
                  </div>

                  <div className="bg-slate-50 rounded-lg p-4">
                    <div className="flex items-center gap-2 text-pool-blue mb-2">
                      <Star className="w-5 h-5" />
                      <span className="font-semibold">{t('experience')}</span>
                    </div>
                    <p className="text-slate-900 font-bold">{provider.experience}</p>
                  </div>
                </div>

                <div>
                  <h2 className="text-xl font-bold text-slate-900 mb-3">{t('availability')}</h2>
                  <div className="flex flex-wrap gap-2">
                    {['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'].map(day => (
                      <span
                        key={day}
                        className={`px-4 py-2 rounded-lg font-medium ${
                          provider.availability.includes(day)
                            ? 'bg-green-100 text-green-700'
                            : 'bg-slate-100 text-slate-400'
                        }`}
                      >
                        {day}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Services Tab */}
            {activeTab === 'services' && (
              <div className="space-y-4">
                {provider.services.map((service) => (
                  <motion.div
                    key={service.id}
                    whileHover={{ x: 4 }}
                    className="flex items-center justify-between p-4 border border-slate-200 rounded-lg hover:border-pool-blue transition-colors"
                  >
                    <div className="flex-1">
                      <h3 className="text-lg font-bold text-slate-900 mb-1">{service.name}</h3>
                      <p className="text-sm text-slate-600 mb-2">{service.description}</p>
                      <p className="text-xs text-slate-500">{t('duration')}: {service.duration}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-bold text-slate-900">${service.price}</p>
                      <Link href={`/bookings/confirm/${provider.id}?service=${service.id}`}>
                        <button className="mt-2 px-4 py-2 bg-gradient-primary text-white rounded-lg text-sm font-semibold hover:shadow-lg transition-all">
                          {t('bookNow')}
                        </button>
                      </Link>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}

            {/* Products Tab */}
            {activeTab === 'products' && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {provider.products && provider.products.length > 0 ? (
                  provider.products.map((product) => (
                    <motion.div
                      key={product.id}
                      whileHover={{ scale: 1.02 }}
                      className="border border-slate-200 rounded-lg overflow-hidden hover:border-pool-blue hover:shadow-lg transition-all"
                    >
                      <div className="p-4">
                        <div className="flex items-start justify-between mb-3">
                          <h3 className="text-lg font-bold text-slate-900">{product.name}</h3>
                        </div>
                        <div className="space-y-2 text-sm">
                          <div className="flex items-center justify-between">
                            <span className="text-slate-500">{t('brand')}:</span>
                            <span className="font-medium text-slate-900">{product.brand}</span>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-slate-500">{t('type')}:</span>
                            <span className="font-medium text-slate-900">{product.type}</span>
                          </div>
                        </div>
                        <Link href={`/marketplace/${product.id}`}>
                          <button className="mt-4 w-full px-4 py-2 bg-gradient-primary text-white rounded-lg text-sm font-semibold hover:shadow-lg transition-all">
                            {t('viewProduct')}
                          </button>
                        </Link>
                      </div>
                    </motion.div>
                  ))
                ) : (
                  <div className="col-span-full text-center py-12">
                    <p className="text-slate-500">{t('noProducts')}</p>
                  </div>
                )}
              </div>
            )}

            {/* Projects Tab */}
            {activeTab === 'projects' && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {provider.projects.map((project) => (
                  <motion.div
                    key={project.id}
                    whileHover={{ scale: 1.05 }}
                    className="rounded-lg overflow-hidden shadow-md"
                  >
                    <div className="relative aspect-[4/3]">
                      <ImageWithFallback
                        src={project.image}
                        alt={project.title}
                        fill
                      />
                    </div>
                    <div className="p-4 bg-white">
                      <h3 className="font-bold text-slate-900 mb-1">{project.title}</h3>
                      <p className="text-sm text-slate-600 mb-2">{project.description}</p>
                      <p className="text-xs text-slate-500">{project.date}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}

            {/* Reviews Tab */}
            {activeTab === 'reviews' && (
              <div className="space-y-6">
                {/* Rating Breakdown */}
                <div className="bg-slate-50 rounded-lg p-6">
                  <div className="flex items-center gap-8">
                    <div className="text-center">
                      <div className="text-5xl font-bold text-slate-900 mb-2">{provider.rating}</div>
                      <div className="flex items-center gap-1 justify-center mb-1">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                        ))}
                      </div>
                      <p className="text-sm text-slate-600">{provider.reviewCount} {t('reviews')}</p>
                    </div>

                    <div className="flex-1 space-y-2">
                      {ratingBreakdown.map((item) => (
                        <div key={item.stars} className="flex items-center gap-3">
                          <span className="text-sm text-slate-600 w-12">{item.stars} star</span>
                          <div className="flex-1 h-2 bg-slate-200 rounded-full overflow-hidden">
                            <div
                              className="h-full bg-yellow-400"
                              style={{ width: `${item.percentage}%` }}
                            />
                          </div>
                          <span className="text-sm text-slate-600 w-12">{item.count}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Reviews List */}
                <div className="space-y-4">
                  {provider.reviews.map((review) => (
                    <div key={review.id} className="border-b border-slate-200 pb-4 last:border-0">
                      <div className="flex items-start gap-4">
                        <Avatar
                          src={review.userAvatar}
                          alt={review.userName}
                          size="lg"
                        />
                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-2">
                            <div>
                              <h4 className="font-semibold text-slate-900">{review.userName}</h4>
                              <p className="text-sm text-slate-500">{review.date}</p>
                            </div>
                            <div className="flex items-center gap-1">
                              {[...Array(5)].map((_, i) => (
                                <Star
                                  key={i}
                                  className={`w-4 h-4 ${
                                    i < review.rating
                                      ? 'text-yellow-400 fill-yellow-400'
                                      : 'text-slate-300'
                                  }`}
                                />
                              ))}
                            </div>
                          </div>
                          <p className="text-slate-600">{review.text}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Shop Equipment & Chemicals CTA */}
        <div className="bg-gradient-to-r from-pool-blue to-pool-cyan rounded-xl p-6 text-white">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                <ShoppingBag className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-lg font-bold">{t('shopEquipmentTitle')}</h3>
                <p className="text-white/80 text-sm">{t('shopEquipmentDesc')}</p>
              </div>
            </div>
            <Link href="/marketplace">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="px-6 py-3 bg-white text-pool-blue rounded-lg font-semibold hover:bg-white/90 transition-all shadow-lg whitespace-nowrap"
              >
                {t('browseMarketplace')}
              </motion.button>
            </Link>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
