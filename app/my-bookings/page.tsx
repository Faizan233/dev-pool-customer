'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { useTranslations } from 'next-intl';
import { Calendar, Clock, MapPin, Phone, MessageCircle, XCircle, Star, CheckCircle } from 'lucide-react';
import Link from 'next/link';
import DashboardLayout from '@/components/dashboard/DashboardLayout';
import Avatar from '@/components/ui/Avatar';
import { mockBookings, BookingStatus } from '@/lib/mockData';

type TabType = 'upcoming' | 'completed' | 'cancelled';

export default function MyBookingsPage() {
  const t = useTranslations('bookings');
  const tProviders = useTranslations('providers');

  const [activeTab, setActiveTab] = useState<TabType>('upcoming');
  const [reviewingBookingId, setReviewingBookingId] = useState<string | null>(null);
  const [reviewRating, setReviewRating] = useState(0);
  const [reviewText, setReviewText] = useState('');
  const [submittedReviews, setSubmittedReviews] = useState<Set<string>>(new Set());

  const tabs: { id: TabType; labelKey: string }[] = [
    { id: 'upcoming', labelKey: 'tabs.upcoming' },
    { id: 'completed', labelKey: 'tabs.completed' },
    { id: 'cancelled', labelKey: 'tabs.cancelled' }
  ];

  const filteredBookings = mockBookings.filter(booking => {
    if (activeTab === 'upcoming') return booking.status === 'confirmed' || booking.status === 'pending';
    if (activeTab === 'completed') return booking.status === 'completed';
    if (activeTab === 'cancelled') return booking.status === 'cancelled';
    return false;
  });

  const getStatusLabel = (status: BookingStatus) => {
    return t(`status.${status}`);
  };

  return (
    <DashboardLayout>
      <div className="max-w-7xl mx-auto space-y-8 py-2">
        {/* Page Header */}
        <div>
          <h1 className="text-4xl font-semibold text-slate-900 mb-2 tracking-tight">{t('title')}</h1>
          <p className="text-lg text-slate-500">{t('subtitle')}</p>
        </div>

        {/* Tabs */}
        <div className="bg-white border border-slate-200 rounded-xl">
          <div className="border-b border-slate-200">
            <div className="flex gap-8 px-6">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`py-4 font-medium border-b-2 transition-colors text-sm ${
                    activeTab === tab.id
                      ? 'border-slate-900 text-slate-900'
                      : 'border-transparent text-slate-500 hover:text-slate-900'
                  }`}
                >
                  {t(tab.labelKey)}
                </button>
              ))}
            </div>
          </div>

          <div className="p-6">
            {filteredBookings.length > 0 ? (
              <div className="space-y-3">
                {filteredBookings.map((booking) => (
                  <div
                    key={booking.id}
                    className="border border-slate-200 rounded-xl p-5 hover:border-slate-300 hover:shadow-sm transition-all"
                  >
                    <div className="flex flex-col md:flex-row gap-5">
                      {/* Provider Image */}
                      <div className="flex-shrink-0">
                        <Avatar
                          src={booking.provider.avatar}
                          alt={booking.provider.name}
                          size="xl"
                        />
                      </div>

                      {/* Booking Info */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between mb-3">
                          <div className="flex-1 min-w-0">
                            <h3 className="text-lg font-semibold text-slate-900 mb-1">
                              {booking.provider.name}
                            </h3>
                            <p className="text-sm text-slate-500 mb-2">{booking.service.name}</p>
                            <span className={`inline-block px-2.5 py-1 rounded-lg text-xs font-medium ${
                              booking.status === 'confirmed' ? 'bg-green-50 text-green-700' :
                              booking.status === 'pending' ? 'bg-yellow-50 text-yellow-700' :
                              booking.status === 'completed' ? 'bg-blue-50 text-blue-700' :
                              'bg-red-50 text-red-700'
                            }`}>
                              {getStatusLabel(booking.status)}
                            </span>
                          </div>
                          <div className="text-right ml-4">
                            <p className="text-xl font-semibold text-slate-900">${booking.totalAmount}</p>
                          </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-2 mb-4">
                          <div className="flex items-center gap-2 text-xs text-slate-500">
                            <Calendar className="w-3.5 h-3.5" />
                            <span>{booking.date}</span>
                          </div>
                          <div className="flex items-center gap-2 text-xs text-slate-500">
                            <Clock className="w-3.5 h-3.5" />
                            <span>{booking.time}</span>
                          </div>
                          <div className="flex items-center gap-2 text-xs text-slate-500">
                            <MapPin className="w-3.5 h-3.5" />
                            <span>{booking.address}</span>
                          </div>
                        </div>

                        {booking.notes && (
                          <div className="mb-3 p-3 bg-slate-50 rounded-lg border border-slate-100">
                            <p className="text-xs text-slate-600"><span className="font-medium">{t('notes')}:</span> {booking.notes}</p>
                          </div>
                        )}

                        {/* Action Buttons */}
                        <div className="flex flex-wrap gap-2">
                          <Link href={`/providers/${booking.provider.id}`}>
                            <button className="px-3 py-1.5 border border-slate-200 rounded-lg text-xs font-medium text-slate-700 hover:bg-slate-50 transition-all">
                              {t('viewProvider')}
                            </button>
                          </Link>
                          <button className="px-3 py-1.5 border border-slate-200 rounded-lg text-xs font-medium text-slate-700 hover:bg-slate-50 transition-all flex items-center gap-1">
                            <MessageCircle className="w-3.5 h-3.5" />
                            {tProviders('message')}
                          </button>
                          <button className="px-3 py-1.5 border border-slate-200 rounded-lg text-xs font-medium text-slate-700 hover:bg-slate-50 transition-all flex items-center gap-1">
                            <Phone className="w-3.5 h-3.5" />
                            {tProviders('call')}
                          </button>
                          {booking.status === 'completed' && !submittedReviews.has(booking.id) && (
                            <button
                              onClick={() => {
                                setReviewingBookingId(booking.id);
                                setReviewRating(0);
                                setReviewText('');
                              }}
                              className="px-3 py-1.5 border border-yellow-300 rounded-lg text-xs font-medium text-yellow-700 hover:bg-yellow-50 transition-all flex items-center gap-1"
                            >
                              <Star className="w-3.5 h-3.5" />
                              {t('leaveReview')}
                            </button>
                          )}
                          {booking.status === 'completed' && submittedReviews.has(booking.id) && (
                            <span className="px-3 py-1.5 bg-green-50 border border-green-200 rounded-lg text-xs font-medium text-green-700 flex items-center gap-1">
                              <CheckCircle className="w-3.5 h-3.5" />
                              {t('reviewSubmitted')}
                            </span>
                          )}
                          {(booking.status === 'confirmed' || booking.status === 'pending') && (
                            <button className="px-3 py-1.5 border border-red-200 rounded-lg text-xs font-medium text-red-600 hover:bg-red-50 transition-all ml-auto flex items-center gap-1">
                              <XCircle className="w-3.5 h-3.5" />
                              {t('cancel')}
                            </button>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Inline Review Form */}
                    {reviewingBookingId === booking.id && (
                      <div className="mt-4 pt-4 border-t border-slate-200">
                        <h4 className="text-sm font-semibold text-slate-900 mb-3">{t('rateProvider')}</h4>

                        {/* Star Rating Selector */}
                        <div className="flex items-center gap-1 mb-4">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <button
                              key={star}
                              onClick={() => setReviewRating(star)}
                              className="p-0.5 transition-colors"
                            >
                              <Star
                                className={`w-6 h-6 ${
                                  star <= reviewRating
                                    ? 'text-yellow-400 fill-yellow-400'
                                    : 'text-gray-300'
                                }`}
                              />
                            </button>
                          ))}
                        </div>

                        {/* Review Text */}
                        <textarea
                          value={reviewText}
                          onChange={(e) => setReviewText(e.target.value)}
                          placeholder={t('writeReview')}
                          rows={3}
                          className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm text-slate-700 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-900 focus:border-transparent resize-none mb-3"
                        />

                        {/* Submit / Cancel */}
                        <div className="flex gap-2">
                          <button
                            onClick={() => {
                              if (reviewRating > 0) {
                                setSubmittedReviews((prev) => new Set(prev).add(booking.id));
                                setReviewingBookingId(null);
                                setReviewRating(0);
                                setReviewText('');
                              }
                            }}
                            disabled={reviewRating === 0}
                            className="px-4 py-2 bg-slate-900 text-white rounded-lg text-xs font-medium hover:bg-slate-800 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                          >
                            {t('submitReview')}
                          </button>
                          <button
                            onClick={() => {
                              setReviewingBookingId(null);
                              setReviewRating(0);
                              setReviewText('');
                            }}
                            className="px-4 py-2 border border-slate-200 rounded-lg text-xs font-medium text-slate-700 hover:bg-slate-50 transition-all"
                          >
                            {t('cancel')}
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-16">
                <Calendar className="w-12 h-12 text-slate-200 mx-auto mb-3" />
                <h3 className="text-lg font-semibold text-slate-900 mb-2">{t(`empty.${activeTab}.title`)}</h3>
                <p className="text-sm text-slate-500 mb-4">
                  {t(`empty.${activeTab}.description`)}
                </p>
                {activeTab === 'upcoming' && (
                  <Link href="/find-providers">
                    <button className="px-5 py-2.5 bg-slate-900 text-white rounded-lg text-sm font-medium hover:bg-slate-800 transition-all">
                      {t('findProviders')}
                    </button>
                  </Link>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
