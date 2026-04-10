'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { useTranslations } from 'next-intl';
import { ArrowLeft, ArrowRight, Calendar, Clock, CheckCircle, CreditCard, Plus, Shield } from 'lucide-react';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import DashboardLayout from '@/components/dashboard/DashboardLayout';
import Avatar from '@/components/ui/Avatar';
import { mockProviders, mockPaymentMethods } from '@/lib/mockData';

type Step = 1 | 2 | 3 | 4;

export default function BookingConfirmPage() {
  const t = useTranslations('bookings.bookingConfirm');
  const tCommon = useTranslations('common');
  const params = useParams();
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState<Step>(1);
  const [selectedService, setSelectedService] = useState('');
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [notes, setNotes] = useState('');
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState(mockPaymentMethods[0]?.id || '');
  const [bookingComplete, setBookingComplete] = useState(false);

  const provider = mockProviders.find(p => p.id === params.id);

  if (!provider) {
    return (
      <DashboardLayout>
        <div className="text-center py-12">
          <p className="text-slate-600">{t('providerNotFound')}</p>
          <Link href="/find-providers" className="text-pool-blue hover:text-pool-dark mt-4 inline-block">
            {t('backToProviders')}
          </Link>
        </div>
      </DashboardLayout>
    );
  }

  const timeSlots = ['9:00 AM', '10:00 AM', '11:00 AM', '1:00 PM', '2:00 PM', '3:00 PM', '4:00 PM'];
  const progress = (currentStep / 4) * 100;

  const selectedServiceData = provider.services.find(s => s.id === selectedService);

  const getCardIcon = (type: string) => {
    switch (type) {
      case 'visa':
        return (
          <div className="w-10 h-6 bg-blue-600 rounded flex items-center justify-center text-white text-xs font-bold">
            VISA
          </div>
        );
      case 'mastercard':
        return (
          <div className="w-10 h-6 bg-red-500 rounded flex items-center justify-center text-white text-xs font-bold">
            MC
          </div>
        );
      case 'amex':
        return (
          <div className="w-10 h-6 bg-blue-400 rounded flex items-center justify-center text-white text-xs font-bold">
            AMEX
          </div>
        );
      default:
        return <CreditCard className="w-6 h-6 text-slate-400" />;
    }
  };

  const handleBooking = () => {
    setBookingComplete(true);
  };

  // Success Screen
  if (bookingComplete) {
    return (
      <DashboardLayout>
        <div className="max-w-lg mx-auto py-12">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-xl shadow-lg p-8 text-center"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 260, damping: 20, delay: 0.2 }}
              className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6"
            >
              <CheckCircle className="w-10 h-10 text-green-600" />
            </motion.div>

            <h1 className="text-2xl font-bold text-slate-900 mb-2">{t('bookingConfirmed')}</h1>
            <p className="text-slate-600 mb-6">
              {t('bookingConfirmedDesc')}
            </p>

            <div className="bg-slate-50 rounded-lg p-4 mb-6 text-left">
              <div className="flex items-center gap-3 mb-3">
                <Avatar
                  src={provider.avatar}
                  alt={provider.name}
                  size="lg"
                />
                <div>
                  <p className="font-semibold text-slate-900">{provider.name}</p>
                  <p className="text-sm text-slate-500">{selectedServiceData?.name}</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div className="flex items-center gap-2 text-slate-600">
                  <Calendar className="w-4 h-4" />
                  {selectedDate}
                </div>
                <div className="flex items-center gap-2 text-slate-600">
                  <Clock className="w-4 h-4" />
                  {selectedTime}
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-3">
              <Link href="/my-bookings">
                <button className="w-full py-3 bg-gradient-primary text-white rounded-lg font-semibold hover:shadow-lg transition-all">
                  {t('viewBookings')}
                </button>
              </Link>
              <Link href={`/messages`}>
                <button className="w-full py-3 border border-slate-200 text-slate-700 rounded-lg font-semibold hover:bg-slate-50 transition-all">
                  {t('messageProvider')}
                </button>
              </Link>
              <Link href="/dashboard">
                <button className="w-full py-3 text-slate-500 hover:text-slate-700 font-medium transition-colors">
                  {t('backToDashboard')}
                </button>
              </Link>
            </div>
          </motion.div>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <Link
            href={`/providers/${provider.id}`}
            className="inline-flex items-center gap-2 text-pool-blue hover:text-pool-dark font-semibold mb-4"
          >
            <ArrowLeft className="w-4 h-4" />
            {t('backToProvider')}
          </Link>
          <h1 className="text-3xl font-bold text-slate-900 mb-2">{t('title')} {provider.name}</h1>
          <p className="text-slate-600">{t('subtitle')}</p>
        </div>

        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-slate-700">{t('step')} {currentStep} {t('of')} 4</span>
            <span className="text-sm text-slate-600">{Math.round(progress)}% {t('complete')}</span>
          </div>
          <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.5 }}
              className="h-full bg-gradient-primary"
            />
          </div>
          {/* Step Indicators */}
          <div className="flex justify-between mt-3">
            {[t('step1'), t('step2'), t('step3'), t('step4')].map((step, idx) => (
              <div key={idx} className={`text-xs font-medium ${
                idx + 1 <= currentStep ? 'text-pool-blue' : 'text-slate-400'
              }`}>
                {step}
              </div>
            ))}
          </div>
        </div>

        {/* Step Content */}
        <div className="bg-white rounded-xl shadow-md p-8">
          {/* Step 1: Select Service */}
          {currentStep === 1 && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-6"
            >
              <div>
                <h2 className="text-2xl font-bold text-slate-900 mb-2">{t('selectService')}</h2>
                <p className="text-slate-600">{t('selectServiceDesc')}</p>
              </div>

              <div className="space-y-3">
                {provider.services.map((service) => (
                  <button
                    key={service.id}
                    onClick={() => setSelectedService(service.id)}
                    className={`w-full flex items-center justify-between p-4 border-2 rounded-lg transition-all ${
                      selectedService === service.id
                        ? 'border-pool-blue bg-pool-blue/5'
                        : 'border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <div className="text-left">
                      <p className="font-semibold text-slate-900">{service.name}</p>
                      <p className="text-sm text-slate-600">{service.description}</p>
                      <p className="text-xs text-slate-500 mt-1">{t('duration')}: {service.duration}</p>
                    </div>
                    <p className="text-2xl font-bold text-slate-900">${service.price}</p>
                  </button>
                ))}
              </div>
            </motion.div>
          )}

          {/* Step 2: Choose Date & Time */}
          {currentStep === 2 && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-6"
            >
              <div>
                <h2 className="text-2xl font-bold text-slate-900 mb-2">{t('chooseDateTime')}</h2>
                <p className="text-slate-600">{t('chooseDateTimeDesc')}</p>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">{t('date')}</label>
                <input
                  type="date"
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  min={new Date().toISOString().split('T')[0]}
                  className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-pool-blue focus:border-transparent outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-3">{t('availableSlots')}</label>
                <div className="grid grid-cols-3 md:grid-cols-4 gap-3">
                  {timeSlots.map(time => (
                    <button
                      key={time}
                      onClick={() => setSelectedTime(time)}
                      className={`p-3 rounded-lg border-2 font-semibold transition-all ${
                        selectedTime === time
                          ? 'border-pool-blue bg-pool-blue/5 text-pool-blue'
                          : 'border-slate-200 text-slate-700 hover:border-slate-300'
                      }`}
                    >
                      {time}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">{t('additionalNotes')}</label>
                <textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  rows={4}
                  placeholder={t('notesPlaceholder')}
                  className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-pool-blue focus:border-transparent outline-none"
                />
              </div>
            </motion.div>
          )}

          {/* Step 3: Payment Method */}
          {currentStep === 3 && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-6"
            >
              <div>
                <h2 className="text-2xl font-bold text-slate-900 mb-2">{t('paymentMethod')}</h2>
                <p className="text-slate-600">{t('paymentMethodDesc')}</p>
              </div>

              {/* Order Summary */}
              <div className="bg-slate-50 rounded-xl p-4">
                <h3 className="font-semibold text-slate-900 mb-3">{t('orderSummary')}</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-slate-600">{selectedServiceData?.name}</span>
                    <span className="text-slate-900">${selectedServiceData?.price}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-600">{t('serviceFee')}</span>
                    <span className="text-slate-900">$5.00</span>
                  </div>
                  <div className="border-t border-slate-200 pt-2 mt-2 flex justify-between font-semibold">
                    <span className="text-slate-900">{t('total')}</span>
                    <span className="text-slate-900">${(selectedServiceData?.price || 0) + 5}</span>
                  </div>
                </div>
              </div>

              {/* Saved Payment Methods */}
              <div>
                <h3 className="font-semibold text-slate-900 mb-3">{t('savedPaymentMethods')}</h3>
                <div className="space-y-3">
                  {mockPaymentMethods.map((card) => (
                    <button
                      key={card.id}
                      onClick={() => setSelectedPaymentMethod(card.id)}
                      className={`w-full flex items-center justify-between p-4 border-2 rounded-xl transition-all ${
                        selectedPaymentMethod === card.id
                          ? 'border-pool-blue bg-pool-blue/5'
                          : 'border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      <div className="flex items-center gap-4">
                        {getCardIcon(card.type)}
                        <div className="text-left">
                          <p className="font-semibold text-slate-900 capitalize">
                            {card.type} ending in {card.last4}
                          </p>
                          <p className="text-sm text-slate-500">
                            Expires {card.expiryMonth.toString().padStart(2, '0')}/{card.expiryYear}
                          </p>
                        </div>
                      </div>
                      <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                        selectedPaymentMethod === card.id
                          ? 'border-pool-blue bg-pool-blue'
                          : 'border-slate-300'
                      }`}>
                        {selectedPaymentMethod === card.id && (
                          <CheckCircle className="w-3 h-3 text-white" />
                        )}
                      </div>
                    </button>
                  ))}

                  {/* Add New Card */}
                  <button className="w-full flex items-center gap-3 p-4 border-2 border-dashed border-slate-200 rounded-xl text-slate-600 hover:border-slate-300 hover:text-slate-700 transition-all">
                    <Plus className="w-5 h-5" />
                    <span className="font-medium">{t('addPaymentMethod')}</span>
                  </button>
                </div>
              </div>

              {/* Security Note */}
              <div className="flex items-start gap-3 p-4 bg-green-50 rounded-lg">
                <Shield className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-green-800">{t('securePayment')}</p>
                  <p className="text-xs text-green-700">
                    {t('securePaymentDesc')}
                  </p>
                </div>
              </div>
            </motion.div>
          )}

          {/* Step 4: Confirm */}
          {currentStep === 4 && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-6"
            >
              <div className="text-center">
                <h2 className="text-2xl font-bold text-slate-900 mb-2">{t('confirmBooking')}</h2>
                <p className="text-slate-600">{t('reviewDetails')}</p>
              </div>

              {/* Provider Info */}
              <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-lg">
                <Avatar
                  src={provider.avatar}
                  alt={provider.name}
                  size="xl"
                />
                <div>
                  <p className="font-semibold text-slate-900">{provider.name}</p>
                  <p className="text-sm text-slate-600">{provider.location}</p>
                </div>
              </div>

              {/* Booking Details */}
              <div className="space-y-3">
                <div className="flex items-center justify-between p-4 border border-slate-200 rounded-lg">
                  <span className="text-slate-600">{t('service')}</span>
                  <span className="font-semibold text-slate-900">{selectedServiceData?.name}</span>
                </div>

                <div className="flex items-center justify-between p-4 border border-slate-200 rounded-lg">
                  <span className="text-slate-600">{t('date')}</span>
                  <span className="font-semibold text-slate-900">{selectedDate}</span>
                </div>

                <div className="flex items-center justify-between p-4 border border-slate-200 rounded-lg">
                  <span className="text-slate-600">{t('time')}</span>
                  <span className="font-semibold text-slate-900">{selectedTime}</span>
                </div>

                <div className="flex items-center justify-between p-4 border border-slate-200 rounded-lg">
                  <span className="text-slate-600">{t('payment')}</span>
                  <span className="font-semibold text-slate-900 capitalize">
                    {mockPaymentMethods.find(c => c.id === selectedPaymentMethod)?.type} ****
                    {mockPaymentMethods.find(c => c.id === selectedPaymentMethod)?.last4}
                  </span>
                </div>

                <div className="flex items-center justify-between p-6 bg-pool-blue/5 border-2 border-pool-blue rounded-lg">
                  <span className="font-semibold text-slate-900">{t('total')}</span>
                  <span className="text-2xl font-bold text-pool-blue">
                    ${(selectedServiceData?.price || 0) + 5}
                  </span>
                </div>
              </div>

              {notes && (
                <div className="p-4 bg-slate-50 rounded-lg">
                  <p className="text-sm font-semibold text-slate-900 mb-1">{t('notes')}:</p>
                  <p className="text-sm text-slate-600">{notes}</p>
                </div>
              )}
            </motion.div>
          )}

          {/* Navigation Buttons */}
          <div className="flex items-center justify-between mt-8 pt-6 border-t border-slate-200">
            {currentStep > 1 && (
              <motion.button
                whileHover={{ x: -4 }}
                onClick={() => setCurrentStep((currentStep - 1) as Step)}
                className="flex items-center gap-2 px-6 py-3 border-2 border-slate-200 text-slate-700 rounded-lg font-semibold hover:bg-slate-50 transition-all"
              >
                <ArrowLeft className="w-4 h-4" />
                {tCommon('back')}
              </motion.button>
            )}

            {currentStep < 4 ? (
              <motion.button
                whileHover={{ x: 4 }}
                onClick={() => setCurrentStep((currentStep + 1) as Step)}
                disabled={
                  (currentStep === 1 && !selectedService) ||
                  (currentStep === 2 && (!selectedDate || !selectedTime)) ||
                  (currentStep === 3 && !selectedPaymentMethod)
                }
                className="flex items-center gap-2 px-6 py-3 bg-gradient-primary text-white rounded-lg font-semibold shadow-lg hover:shadow-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed ml-auto"
              >
                {tCommon('continue')}
                <ArrowRight className="w-4 h-4" />
              </motion.button>
            ) : (
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleBooking}
                className="flex items-center gap-2 px-6 py-3 bg-gradient-primary text-white rounded-lg font-semibold shadow-lg hover:shadow-xl transition-all ml-auto"
              >
                <CheckCircle className="w-4 h-4" />
                {t('confirmAndPay')} ${(selectedServiceData?.price || 0) + 5}
              </motion.button>
            )}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
