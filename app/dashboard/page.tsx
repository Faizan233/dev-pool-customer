'use client';

import { motion } from 'framer-motion';
import { useTranslations } from 'next-intl';
import {
  FileText,
  Calendar,
  TrendingUp,
  Droplet,
  Wrench,
  CheckCircle,
  ArrowRight
} from 'lucide-react';
import Link from 'next/link';
import DashboardLayout from '@/components/dashboard/DashboardLayout';
import RecommendationsWidget from '@/components/dashboard/RecommendationsWidget';
import Avatar from '@/components/ui/Avatar';
import { mockBookings, mockEstimates } from '@/lib/mockData';

interface StatCardProps {
  icon: React.ReactNode;
  value: string;
  label: string;
  trend?: string;
  trendUp?: boolean;
}

function StatCard({ icon, value, label, trend, trendUp }: StatCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -2 }}
      transition={{ duration: 0.2 }}
      className="bg-white rounded-xl border border-slate-200 p-6 hover:border-slate-300 hover:shadow-sm transition-all"
    >
      <div className="flex items-center justify-between mb-4">
        <div className="w-10 h-10 rounded-lg bg-slate-50 flex items-center justify-center text-slate-600">
          {icon}
        </div>
        {trend && (
          <div className={`flex items-center gap-1 text-xs font-medium ${trendUp ? 'text-green-600' : 'text-slate-500'}`}>
            {trendUp && <TrendingUp className="w-3.5 h-3.5" />}
            <span>{trend}</span>
          </div>
        )}
      </div>
      <div>
        <p className="text-3xl font-semibold text-slate-900 mb-1">{value}</p>
        <p className="text-sm text-slate-500">{label}</p>
      </div>
    </motion.div>
  );
}

interface ActionCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  href: string;
  gradient: string;
}

function ActionCard({ icon, title, description, href, gradient }: ActionCardProps) {
  return (
    <Link href={href}>
      <motion.div
        whileHover={{ y: -2 }}
        transition={{ duration: 0.2 }}
        className="relative bg-white border border-slate-200 rounded-xl p-6 hover:border-slate-300 hover:shadow-sm transition-all cursor-pointer group"
      >
        <div className="flex items-start gap-4">
          <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${gradient} flex items-center justify-center text-white flex-shrink-0`}>
            {icon}
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="text-lg font-semibold text-slate-900 mb-1">{title}</h3>
            <p className="text-sm text-slate-500 leading-relaxed">{description}</p>
          </div>
          <ArrowRight className="w-5 h-5 text-slate-400 group-hover:text-slate-600 group-hover:translate-x-1 transition-all flex-shrink-0" />
        </div>
      </motion.div>
    </Link>
  );
}

export default function DashboardPage() {
  const t = useTranslations('dashboard');
  const tCommon = useTranslations('common');

  const recentBookings = mockBookings.slice(0, 3);
  const recentEstimates = mockEstimates.slice(0, 3);

  const stats = {
    totalEstimates: mockEstimates.length,
    totalBookings: mockBookings.filter(b => b.status === 'confirmed' || b.status === 'pending').length,
    completedServices: mockBookings.filter(b => b.status === 'completed').length,
  };

  return (
    <DashboardLayout>
      <div className="max-w-7xl mx-auto space-y-12 py-2">
        {/* Clean Page Header - Apple Style */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-1"
        >
          <h1 className="text-4xl font-semibold text-slate-900 tracking-tight">
            {t('welcome')}, John
          </h1>
          <p className="text-lg text-slate-500">
            {t('subtitle')}
          </p>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatCard
            icon={<FileText className="w-6 h-6" />}
            value={stats.totalEstimates.toString()}
            label={t('stats.totalEstimates')}
            trend="+3 this week"
            trendUp={true}
          />
          <StatCard
            icon={<Calendar className="w-6 h-6" />}
            value={stats.totalBookings.toString()}
            label={t('stats.activeBookings')}
            trend="2 upcoming"
          />
          <StatCard
            icon={<CheckCircle className="w-6 h-6" />}
            value={stats.completedServices.toString()}
            label={t('stats.completedServices')}
            trend="Last 30 days"
          />
          <StatCard
            icon={<TrendingUp className="w-6 h-6" />}
            value="$545"
            label={t('stats.savedAmount')}
            trend="This month"
          />
        </div>

        {/* Quick Actions */}
        <div>
          <h2 className="text-2xl font-semibold text-slate-900 mb-6 tracking-tight">
            {t('quickActions.title')}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <ActionCard
              icon={<Droplet className="w-5 h-5" />}
              title={t('quickActions.maintenanceEstimate')}
              description={t('quickActions.maintenanceDesc')}
              href="/ai-estimation/maintenance"
              gradient="from-sky-500 to-cyan-500"
            />
            <ActionCard
              icon={<Wrench className="w-5 h-5" />}
              title={t('quickActions.constructionQuote')}
              description={t('quickActions.constructionDesc')}
              href="/ai-estimation/construction"
              gradient="from-purple-500 to-pink-500"
            />
            <ActionCard
              icon={<Calendar className="w-5 h-5" />}
              title={t('findProvider')}
              description={t('findProviderDesc')}
              href="/find-providers"
              gradient="from-orange-500 to-red-500"
            />
          </div>
        </div>

        {/* Equipment Recommendations */}
        <RecommendationsWidget
          recentIssues={['Algae buildup', 'pH imbalance']} // In real app, this would come from user's recent analysis
          currencySymbol="€"
        />

        {/* Recent Activity Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Recent Bookings */}
          <div className="bg-white border border-slate-200 rounded-xl p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-slate-900">
                {t('recentBookings')}
              </h2>
              <Link href="/my-bookings" className="text-sm text-pool-blue hover:text-pool-dark font-medium">
                {tCommon('viewAll')}
              </Link>
            </div>

            <div className="space-y-2">
              {recentBookings.length > 0 ? (
                recentBookings.map((booking) => (
                  <div
                    key={booking.id}
                    className="flex items-center gap-3 p-3 rounded-lg hover:bg-slate-50 transition-colors"
                  >
                    <Avatar
                      src={booking.provider.avatar}
                      alt={booking.provider.name}
                      size="md"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-slate-900 truncate text-sm">{booking.provider.name}</p>
                      <p className="text-xs text-slate-500 truncate">{booking.service.name}</p>
                    </div>
                    <div className="flex flex-col items-end gap-1">
                      <span className={`px-2 py-0.5 rounded-md text-xs font-medium ${
                        booking.status === 'confirmed' ? 'bg-green-50 text-green-700' :
                        booking.status === 'pending' ? 'bg-yellow-50 text-yellow-700' :
                        booking.status === 'completed' ? 'bg-blue-50 text-blue-700' :
                        'bg-slate-100 text-slate-600'
                      }`}>
                        {booking.status}
                      </span>
                      <p className="text-xs text-slate-400">{booking.date}</p>
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-12">
                  <Calendar className="w-12 h-12 text-slate-200 mx-auto mb-3" />
                  <p className="text-sm text-slate-500 mb-2">{t('noBookings')}</p>
                  <Link href="/find-providers" className="text-sm text-pool-blue hover:text-pool-dark font-medium">
                    {t('findProvider')}
                  </Link>
                </div>
              )}
            </div>
          </div>

          {/* Recent Estimates */}
          <div className="bg-white border border-slate-200 rounded-xl p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-slate-900">
                {t('recentEstimates')}
              </h2>
              <Link href="/my-estimates" className="text-sm text-pool-blue hover:text-pool-dark font-medium">
                {tCommon('viewAll')}
              </Link>
            </div>

            <div className="space-y-2">
              {recentEstimates.length > 0 ? (
                recentEstimates.map((estimate) => (
                  <div
                    key={estimate.id}
                    className="flex items-center justify-between p-3 rounded-lg hover:bg-slate-50 transition-colors"
                  >
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <p className="font-medium text-slate-900 capitalize text-sm">{estimate.type}</p>
                        <span className={`px-2 py-0.5 rounded-md text-xs font-medium ${
                          estimate.status === 'pending' ? 'bg-yellow-50 text-yellow-700' :
                          estimate.status === 'accepted' ? 'bg-green-50 text-green-700' :
                          'bg-red-50 text-red-700'
                        }`}>
                          {estimate.status}
                        </span>
                      </div>
                      <p className="text-xs text-slate-500">{estimate.date}</p>
                      {estimate.healthScore && (
                        <div className="flex items-center gap-2 mt-1.5">
                          <div className="flex-1 h-1 bg-slate-100 rounded-full overflow-hidden max-w-[80px]">
                            <div
                              className={`h-full ${
                                estimate.healthScore >= 80 ? 'bg-green-500' :
                                estimate.healthScore >= 60 ? 'bg-yellow-500' :
                                'bg-red-500'
                              }`}
                              style={{ width: `${estimate.healthScore}%` }}
                            />
                          </div>
                          <span className="text-xs text-slate-400">{estimate.healthScore}%</span>
                        </div>
                      )}
                    </div>
                    <div className="text-right ml-4">
                      <p className="text-base font-semibold text-slate-900">${estimate.cost}</p>
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-12">
                  <FileText className="w-12 h-12 text-slate-200 mx-auto mb-3" />
                  <p className="text-sm text-slate-500 mb-2">{t('noEstimates')}</p>
                  <Link href="/ai-estimation/maintenance" className="text-sm text-pool-blue hover:text-pool-dark font-medium">
                    Create Estimate
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
