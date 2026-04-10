'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { useTranslations } from 'next-intl';
import { FileText, Calendar, TrendingUp, Filter, Download, Trash2, MessageSquare, ChevronRight, Users, Clock } from 'lucide-react';
import Link from 'next/link';
import DashboardLayout from '@/components/dashboard/DashboardLayout';
import { mockEstimates, mockQuoteRequests, EstimateType, EstimateStatus } from '@/lib/mockData';

export default function MyEstimatesPage() {
  const t = useTranslations('estimates');
  const tCommon = useTranslations('common');

  const [filterType, setFilterType] = useState<EstimateType | 'all'>('all');
  const [filterStatus, setFilterStatus] = useState<EstimateStatus | 'all'>('all');

  const filteredEstimates = mockEstimates.filter(estimate => {
    const matchesType = filterType === 'all' || estimate.type === filterType;
    const matchesStatus = filterStatus === 'all' || estimate.status === filterStatus;
    return matchesType && matchesStatus;
  });

  return (
    <DashboardLayout>
      <div className="max-w-7xl mx-auto space-y-8 py-2">
        {/* Page Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-semibold text-slate-900 mb-2 tracking-tight">{t('title')}</h1>
            <p className="text-lg text-slate-500">{t('subtitle')}</p>
          </div>
          <Link href="/ai-estimation/maintenance">
            <button className="px-5 py-2.5 bg-slate-900 text-white rounded-lg text-sm font-medium hover:bg-slate-800 transition-all">
              {t('newEstimate')}
            </button>
          </Link>
        </div>

        {/* Quote Requests Section */}
        {mockQuoteRequests.length > 0 && (
          <div className="space-y-4">
            <h2 className="text-2xl font-semibold text-slate-900 tracking-tight">Construction Quote Requests</h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {mockQuoteRequests.map((request) => (
                <Link key={request.id} href={`/my-estimates/quotes/${request.id}`}>
                  <motion.div
                    whileHover={{ y: -2 }}
                    className="bg-gradient-to-br from-purple-50 to-pink-50 border border-purple-200 rounded-xl p-5 hover:shadow-md transition-all cursor-pointer group"
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <div className="flex items-center gap-2 mb-2">
                          <h3 className="text-lg font-semibold text-slate-900">Pool Construction</h3>
                          <span className={`px-2.5 py-0.5 rounded-lg text-xs font-medium ${
                            request.status === 'quotes_received' ? 'bg-green-100 text-green-700' :
                            request.status === 'pending' ? 'bg-yellow-100 text-yellow-700' :
                            request.status === 'accepted' ? 'bg-blue-100 text-blue-700' :
                            'bg-slate-100 text-slate-600'
                          }`}>
                            {request.status === 'quotes_received' ? 'Quotes Ready' : request.status}
                          </span>
                        </div>
                        <div className="flex items-center gap-3 text-sm text-slate-600">
                          <span className="flex items-center gap-1">
                            <Clock className="w-3.5 h-3.5" />
                            {new Date(request.createdAt).toLocaleDateString()}
                          </span>
                          <span>{request.contact.city}, {request.contact.region}</span>
                        </div>
                      </div>
                      <ChevronRight className="w-5 h-5 text-slate-400 group-hover:text-purple-600 group-hover:translate-x-1 transition-all" />
                    </div>

                    <div className="flex items-center justify-between p-3 bg-white/60 rounded-lg mb-3">
                      <div>
                        <p className="text-xs text-slate-500">Configuration</p>
                        <p className="text-sm font-medium text-slate-900 capitalize">
                          {request.configuration.model} - {request.configuration.dimensions.length}x{request.configuration.dimensions.width}m
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-xs text-slate-500">AI Estimate</p>
                        <p className="text-sm font-medium text-slate-900">
                          {tCommon('currencySymbol')}{request.aiEstimate.low.toLocaleString()} - {tCommon('currencySymbol')}{request.aiEstimate.high.toLocaleString()}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 text-purple-700">
                        <Users className="w-4 h-4" />
                        <span className="text-sm font-semibold">{request.quotes.length} quotes received</span>
                      </div>
                      <span className="text-sm font-medium text-purple-600 group-hover:text-purple-700">
                        View & Compare
                      </span>
                    </div>
                  </motion.div>
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* Filters */}
        <div className="bg-white border border-slate-200 rounded-xl p-4">
          <div className="flex items-center gap-4 flex-wrap">
            <div className="flex items-center gap-2">
              <Filter className="w-5 h-5 text-slate-600" />
              <span className="font-semibold text-slate-700">{t('filters')}:</span>
            </div>

            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value as EstimateType | 'all')}
              className="px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-pool-blue focus:border-transparent outline-none"
            >
              <option value="all">{t('tabs.all')}</option>
              <option value="maintenance">{t('tabs.maintenance')}</option>
              <option value="construction">{t('tabs.construction')}</option>
              <option value="repair">{t('repair')}</option>
            </select>

            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value as EstimateStatus | 'all')}
              className="px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-pool-blue focus:border-transparent outline-none"
            >
              <option value="all">{t('allStatus')}</option>
              <option value="pending">{t('status.pending')}</option>
              <option value="accepted">{t('status.accepted')}</option>
              <option value="rejected">{t('status.rejected')}</option>
            </select>

            <div className="ml-auto text-sm text-slate-600">
              {filteredEstimates.length} {t('estimatesFound')}
            </div>
          </div>
        </div>

        {/* Estimates Grid */}
        {filteredEstimates.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            {filteredEstimates.map((estimate) => (
              <div
                key={estimate.id}
                className="bg-white border border-slate-200 rounded-xl p-5 hover:border-slate-300 hover:shadow-sm transition-all"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <h3 className="text-lg font-semibold text-slate-900 capitalize">{estimate.type}</h3>
                      <span className={`px-2.5 py-0.5 rounded-lg text-xs font-medium ${
                        estimate.status === 'pending' ? 'bg-yellow-50 text-yellow-700' :
                        estimate.status === 'accepted' ? 'bg-green-50 text-green-700' :
                        'bg-red-50 text-red-700'
                      }`}>
                        {estimate.status}
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5 text-xs text-slate-500">
                      <Calendar className="w-3.5 h-3.5" />
                      <span>{estimate.date}</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-semibold text-slate-900">${estimate.cost}</p>
                  </div>
                </div>

                {/* Health Score for Maintenance */}
                {estimate.healthScore && (
                  <div className="mb-4">
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-xs font-medium text-slate-600">{t('healthScore')}</span>
                      <span className="text-xs font-semibold text-slate-900">{estimate.healthScore}%</span>
                    </div>
                    <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
                      <div
                        className={`h-full ${
                          estimate.healthScore >= 80 ? 'bg-green-500' :
                          estimate.healthScore >= 60 ? 'bg-yellow-500' :
                          'bg-red-500'
                        }`}
                        style={{ width: `${estimate.healthScore}%` }}
                      />
                    </div>
                  </div>
                )}

                {/* Pool Dimensions for Construction */}
                {estimate.dimensions && (
                  <div className="mb-4 p-3 bg-slate-50 border border-slate-100 rounded-lg">
                    <p className="text-xs font-semibold text-slate-900 mb-1">{estimate.poolType}</p>
                    <p className="text-xs text-slate-600">
                      {estimate.dimensions.length}&apos; x {estimate.dimensions.width}&apos; x {estimate.dimensions.depth}&apos;
                    </p>
                  </div>
                )}

                {/* Issues */}
                {estimate.issues.length > 0 && (
                  <div className="mb-4">
                    <p className="text-xs font-semibold text-slate-900 mb-2">{t('issues')}:</p>
                    <div className="space-y-1">
                      {estimate.issues.slice(0, 3).map((issue, index) => (
                        <p key={index} className="text-xs text-slate-600">• {issue}</p>
                      ))}
                      {estimate.issues.length > 3 && (
                        <p className="text-xs text-pool-blue font-medium">+{estimate.issues.length - 3} {t('more')}</p>
                      )}
                    </div>
                  </div>
                )}

                {/* Products/Items */}
                <div className="mb-4">
                  <p className="text-xs font-semibold text-slate-900 mb-2">
                    {estimate.type === 'construction' ? t('costBreakdown') : t('products')}:
                  </p>
                  <div className="space-y-1.5">
                    {estimate.products.slice(0, 3).map((product, index) => (
                      <div key={index} className="flex justify-between text-xs">
                        <span className="text-slate-600">{product.name}</span>
                        <span className="text-slate-900 font-medium">${product.price}</span>
                      </div>
                    ))}
                    {estimate.products.length > 3 && (
                      <p className="text-xs text-pool-blue font-medium">+{estimate.products.length - 3} {t('moreItems')}</p>
                    )}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-2 pt-4 border-t border-slate-100">
                  <button className="flex-1 px-3 py-2 bg-slate-900 text-white rounded-lg text-xs font-medium hover:bg-slate-800 transition-all flex items-center justify-center gap-1.5">
                    <Download className="w-3.5 h-3.5" />
                    {t('downloadPdf')}
                  </button>
                  <Link href="/find-providers" className="flex-1">
                    <button className="w-full px-3 py-2 border border-slate-200 text-slate-700 rounded-lg text-xs font-medium hover:bg-slate-50 transition-all">
                      {t('findProviders')}
                    </button>
                  </Link>
                  <button className="px-3 py-2 border border-red-200 text-red-600 rounded-lg text-xs font-medium hover:bg-red-50 transition-all">
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-16 bg-white border border-slate-200 rounded-xl">
            <FileText className="w-12 h-12 text-slate-200 mx-auto mb-3" />
            <h3 className="text-lg font-semibold text-slate-900 mb-2">{t('noEstimates')}</h3>
            <p className="text-sm text-slate-500 mb-4">{t('getStarted')}</p>
            <Link href="/ai-estimation/maintenance">
              <button className="px-5 py-2.5 bg-slate-900 text-white rounded-lg text-sm font-medium hover:bg-slate-800 transition-all">
                {t('createEstimate')}
              </button>
            </Link>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
