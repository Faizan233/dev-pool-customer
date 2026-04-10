'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { useTranslations, useLocale } from 'next-intl';
import {
  User,
  Shield,
  Bell,
  Settings as SettingsIcon,
  Camera,
  Save,
  CreditCard,
  Crown,
  Plus,
  Trash2,
  Check,
  Zap
} from 'lucide-react';
import Link from 'next/link';
import DashboardLayout from '@/components/dashboard/DashboardLayout';
import {
  mockUserSubscription,
  mockPaymentMethods,
  mockTransactions,
  subscriptionPlans
} from '@/lib/mockData';
import { locales, localeNames, type Locale } from '@/i18n/config';

type TabType = 'profile' | 'subscription' | 'payment' | 'security' | 'notifications' | 'preferences';

export default function SettingsPage() {
  const t = useTranslations('settings');
  const locale = useLocale() as Locale;
  const [activeTab, setActiveTab] = useState<TabType>('profile');
  const [profileData, setProfileData] = useState({
    name: 'John Doe',
    email: 'john@example.com',
    phone: '+1 (555) 123-4567',
    address: '123 Main St, Miami, FL 33101'
  });

  const tabs: { id: TabType; labelKey: string; icon: React.ElementType }[] = [
    { id: 'profile', labelKey: 'profile', icon: User },
    { id: 'subscription', labelKey: 'subscription', icon: Crown },
    { id: 'payment', labelKey: 'payment', icon: CreditCard },
    { id: 'security', labelKey: 'security', icon: Shield },
    { id: 'notifications', labelKey: 'notifications', icon: Bell },
    { id: 'preferences', labelKey: 'preferences', icon: SettingsIcon }
  ];

  const currentPlan = subscriptionPlans.find(p => p.id === mockUserSubscription.planId);

  const changeLocale = (newLocale: string) => {
    document.cookie = `NEXT_LOCALE=${newLocale};path=/;max-age=31536000`;
    window.location.reload();
  };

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

  return (
    <DashboardLayout>
      <div className="max-w-7xl mx-auto space-y-8 py-2">
        {/* Page Header */}
        <div>
          <h1 className="text-4xl font-semibold text-slate-900 mb-2 tracking-tight">{t('title')}</h1>
          <p className="text-lg text-slate-500">{t('subtitle')}</p>
        </div>

        {/* Settings Container */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Sidebar Tabs */}
          <div className="lg:col-span-1">
            <div className="bg-white border border-slate-200 rounded-xl p-2">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-sm ${
                      activeTab === tab.id
                        ? 'bg-slate-900 text-white'
                        : 'text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span className="font-medium">{t(`tabs.${tab.labelKey}`)}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Content Area */}
          <div className="lg:col-span-3">
            <div className="bg-white border border-slate-200 rounded-xl p-6">
              {/* Profile Tab */}
              {activeTab === 'profile' && (
                <div className="space-y-8">
                  <div>
                    <h2 className="text-2xl font-semibold text-slate-900 mb-1">{t('profile.title')}</h2>
                    <p className="text-sm text-slate-500">{t('profile.subtitle')}</p>
                  </div>

                  {/* Avatar Upload */}
                  <div className="flex items-center gap-5">
                    <div className="relative w-20 h-20 rounded-full bg-gradient-primary flex items-center justify-center text-white text-2xl font-semibold">
                      JD
                    </div>
                    <div>
                      <button className="flex items-center gap-2 px-3 py-2 border border-slate-200 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50 transition-all">
                        <Camera className="w-3.5 h-3.5" />
                        {t('profile.changePhoto')}
                      </button>
                      <p className="text-xs text-slate-400 mt-1.5">{t('profile.photoRequirements')}</p>
                    </div>
                  </div>

                  {/* Form Fields */}
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">{t('profile.fullName')}</label>
                      <input
                        type="text"
                        value={profileData.name}
                        onChange={(e) => setProfileData({ ...profileData, name: e.target.value })}
                        className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-pool-blue focus:border-transparent outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">{t('profile.email')}</label>
                      <input
                        type="email"
                        value={profileData.email}
                        onChange={(e) => setProfileData({ ...profileData, email: e.target.value })}
                        className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-pool-blue focus:border-transparent outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">{t('profile.phone')}</label>
                      <input
                        type="tel"
                        value={profileData.phone}
                        onChange={(e) => setProfileData({ ...profileData, phone: e.target.value })}
                        className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-pool-blue focus:border-transparent outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">{t('profile.address')}</label>
                      <textarea
                        value={profileData.address}
                        onChange={(e) => setProfileData({ ...profileData, address: e.target.value })}
                        rows={3}
                        className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-pool-blue focus:border-transparent outline-none"
                      />
                    </div>
                  </div>

                  <button className="flex items-center gap-2 px-5 py-2.5 bg-slate-900 text-white rounded-lg text-sm font-medium hover:bg-slate-800 transition-all">
                    <Save className="w-4 h-4" />
                    {t('profile.saveChanges')}
                  </button>
                </div>
              )}

              {/* Subscription Tab */}
              {activeTab === 'subscription' && (
                <div className="space-y-8">
                  <div>
                    <h2 className="text-2xl font-semibold text-slate-900 mb-1">{t('subscription.title')}</h2>
                    <p className="text-sm text-slate-500">{t('subscription.subtitle')}</p>
                  </div>

                  {/* Current Plan Card */}
                  <div className="bg-gradient-to-br from-pool-blue to-pool-cyan rounded-xl p-6 text-white">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <Zap className="w-5 h-5" />
                          <span className="text-sm font-medium text-white/80">{t('subscription.currentPlan')}</span>
                        </div>
                        <h3 className="text-2xl font-bold">{mockUserSubscription.planName}</h3>
                      </div>
                      <div className="text-right">
                        <p className="text-3xl font-bold">${mockUserSubscription.price}</p>
                        <p className="text-sm text-white/80">/month</p>
                      </div>
                    </div>

                    {/* Usage Bar */}
                    <div className="mb-4">
                      <div className="flex justify-between text-sm mb-2">
                        <span>{t('subscription.aiChecksUsed')}</span>
                        <span>{mockUserSubscription.aiChecksUsed} / {mockUserSubscription.aiChecksTotal}</span>
                      </div>
                      <div className="h-2 bg-white/20 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-white rounded-full transition-all"
                          style={{
                            width: `${(mockUserSubscription.aiChecksUsed / (mockUserSubscription.aiChecksTotal as number)) * 100}%`
                          }}
                        />
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-4 text-sm">
                      <div>
                        <p className="text-white/70">{t('subscription.status')}</p>
                        <p className="font-semibold capitalize">{mockUserSubscription.status}</p>
                      </div>
                      <div>
                        <p className="text-white/70">{t('subscription.nextBilling')}</p>
                        <p className="font-semibold">{mockUserSubscription.nextBillingDate}</p>
                      </div>
                      <div>
                        <p className="text-white/70">{t('subscription.memberSince')}</p>
                        <p className="font-semibold">{mockUserSubscription.startDate}</p>
                      </div>
                    </div>
                  </div>

                  {/* Plan Features */}
                  {currentPlan && (
                    <div className="border border-slate-200 rounded-xl p-6">
                      <h3 className="font-semibold text-slate-900 mb-4">{t('subscription.planFeatures')}</h3>
                      <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        {currentPlan.features.map((feature, idx) => (
                          <li key={idx} className="flex items-center gap-2 text-sm text-slate-600">
                            <Check className="w-4 h-4 text-green-500" />
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Action Buttons */}
                  <div className="flex flex-wrap gap-3">
                    <Link href="/pricing">
                      <button className="flex items-center gap-2 px-5 py-2.5 bg-slate-900 text-white rounded-lg text-sm font-medium hover:bg-slate-800 transition-all">
                        <Crown className="w-4 h-4" />
                        {t('subscription.upgradePlan')}
                      </button>
                    </Link>
                    <button className="px-5 py-2.5 border border-slate-200 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50 transition-all">
                      {t('subscription.cancelSubscription')}
                    </button>
                  </div>

                  {/* Billing History */}
                  <div>
                    <h3 className="font-semibold text-slate-900 mb-4">{t('subscription.billingHistory')}</h3>
                    <div className="border border-slate-200 rounded-xl overflow-hidden">
                      <table className="w-full">
                        <thead className="bg-slate-50">
                          <tr>
                            <th className="text-left text-xs font-semibold text-slate-600 px-4 py-3">Description</th>
                            <th className="text-left text-xs font-semibold text-slate-600 px-4 py-3">Date</th>
                            <th className="text-left text-xs font-semibold text-slate-600 px-4 py-3">Amount</th>
                            <th className="text-left text-xs font-semibold text-slate-600 px-4 py-3">Status</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                          {mockTransactions.map((transaction) => (
                            <tr key={transaction.id} className="hover:bg-slate-50">
                              <td className="px-4 py-3 text-sm text-slate-900">{transaction.description}</td>
                              <td className="px-4 py-3 text-sm text-slate-600">{transaction.date}</td>
                              <td className="px-4 py-3 text-sm font-medium text-slate-900">${transaction.amount.toFixed(2)}</td>
                              <td className="px-4 py-3">
                                <span className={`inline-block px-2 py-1 rounded-lg text-xs font-medium ${
                                  transaction.status === 'completed'
                                    ? 'bg-green-50 text-green-700'
                                    : transaction.status === 'pending'
                                      ? 'bg-yellow-50 text-yellow-700'
                                      : 'bg-red-50 text-red-700'
                                }`}>
                                  {transaction.status}
                                </span>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              )}

              {/* Payment Methods Tab */}
              {activeTab === 'payment' && (
                <div className="space-y-8">
                  <div>
                    <h2 className="text-2xl font-semibold text-slate-900 mb-1">{t('payment.title')}</h2>
                    <p className="text-sm text-slate-500">{t('payment.subtitle')}</p>
                  </div>

                  {/* Saved Cards */}
                  <div className="space-y-3">
                    {mockPaymentMethods.map((card) => (
                      <div
                        key={card.id}
                        className={`flex items-center justify-between p-4 border-2 rounded-xl transition-all ${
                          card.isDefault ? 'border-pool-blue bg-pool-blue/5' : 'border-slate-200'
                        }`}
                      >
                        <div className="flex items-center gap-4">
                          {getCardIcon(card.type)}
                          <div>
                            <p className="font-semibold text-slate-900 capitalize">
                              {card.type} ending in {card.last4}
                            </p>
                            <p className="text-sm text-slate-500">
                              Expires {card.expiryMonth.toString().padStart(2, '0')}/{card.expiryYear}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          {card.isDefault ? (
                            <span className="px-2 py-1 bg-pool-blue/10 text-pool-blue text-xs font-semibold rounded-lg">
                              {t('payment.default')}
                            </span>
                          ) : (
                            <button className="text-sm text-pool-blue hover:text-pool-dark font-medium">
                              {t('payment.setDefault')}
                            </button>
                          )}
                          <button className="p-2 text-slate-400 hover:text-red-500 transition-colors">
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Add New Card */}
                  <div className="border-2 border-dashed border-slate-200 rounded-xl p-6">
                    <h3 className="font-semibold text-slate-900 mb-4">{t('payment.addNewCard')}</h3>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">{t('payment.cardNumber')}</label>
                        <input
                          type="text"
                          placeholder="1234 5678 9012 3456"
                          className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-pool-blue focus:border-transparent outline-none"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-slate-700 mb-2">{t('payment.expiryDate')}</label>
                          <input
                            type="text"
                            placeholder="MM/YY"
                            className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-pool-blue focus:border-transparent outline-none"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-slate-700 mb-2">{t('payment.cvc')}</label>
                          <input
                            type="text"
                            placeholder="123"
                            className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-pool-blue focus:border-transparent outline-none"
                          />
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">{t('payment.nameOnCard')}</label>
                        <input
                          type="text"
                          placeholder="John Doe"
                          className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-pool-blue focus:border-transparent outline-none"
                        />
                      </div>
                      <button className="flex items-center gap-2 px-5 py-2.5 bg-slate-900 text-white rounded-lg text-sm font-medium hover:bg-slate-800 transition-all">
                        <Plus className="w-4 h-4" />
                        {t('payment.addCard')}
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* Security Tab */}
              {activeTab === 'security' && (
                <div className="space-y-8">
                  <div>
                    <h2 className="text-2xl font-semibold text-slate-900 mb-1">{t('security.title')}</h2>
                    <p className="text-sm text-slate-500">{t('security.subtitle')}</p>
                  </div>

                  {/* Change Password */}
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">{t('security.currentPassword')}</label>
                      <input
                        type="password"
                        className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-pool-blue focus:border-transparent outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">{t('security.newPassword')}</label>
                      <input
                        type="password"
                        className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-pool-blue focus:border-transparent outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">{t('security.confirmPassword')}</label>
                      <input
                        type="password"
                        className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-pool-blue focus:border-transparent outline-none"
                      />
                    </div>
                  </div>

                  <button className="px-5 py-2.5 bg-slate-900 text-white rounded-lg text-sm font-medium hover:bg-slate-800 transition-all">
                    {t('security.updatePassword')}
                  </button>

                  {/* 2FA */}
                  <div className="pt-6 border-t border-slate-200">
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <h3 className="text-lg font-bold text-slate-900">{t('security.twoFactor')}</h3>
                        <p className="text-sm text-slate-600">{t('security.twoFactorDesc')}</p>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input type="checkbox" className="sr-only peer" />
                        <div className="w-11 h-6 bg-slate-300 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-pool-blue/20 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-pool-blue"></div>
                      </label>
                    </div>
                  </div>

                  {/* Active Sessions */}
                  <div className="pt-6 border-t border-slate-200">
                    <h3 className="text-lg font-bold text-slate-900 mb-4">{t('security.activeSessions')}</h3>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between p-4 border border-slate-200 rounded-lg">
                        <div>
                          <p className="font-semibold text-slate-900">Windows Chrome</p>
                          <p className="text-sm text-slate-600">Miami, FL Active now</p>
                        </div>
                        <span className="text-xs text-green-600 font-semibold">{t('security.current')}</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Notifications Tab */}
              {activeTab === 'notifications' && (
                <div className="space-y-8">
                  <div>
                    <h2 className="text-2xl font-semibold text-slate-900 mb-1">{t('notificationPrefs.title')}</h2>
                    <p className="text-sm text-slate-500">{t('notificationPrefs.subtitle')}</p>
                  </div>

                  <div className="space-y-4">
                    {[
                      { id: 'email', labelKey: 'email', descKey: 'emailDesc' },
                      { id: 'push', labelKey: 'push', descKey: 'pushDesc' },
                      { id: 'sms', labelKey: 'sms', descKey: 'smsDesc' },
                      { id: 'bookings', labelKey: 'bookingUpdates', descKey: 'bookingUpdatesDesc' },
                      { id: 'estimates', labelKey: 'newEstimates', descKey: 'newEstimatesDesc' },
                      { id: 'messages', labelKey: 'messagesNotif', descKey: 'messagesNotifDesc' },
                      { id: 'subscription', labelKey: 'subscriptionAlerts', descKey: 'subscriptionAlertsDesc' },
                      { id: 'marketing', labelKey: 'marketing', descKey: 'marketingDesc' }
                    ].map((item) => (
                      <div key={item.id} className="flex items-center justify-between p-4 border border-slate-200 rounded-lg">
                        <div>
                          <p className="font-semibold text-slate-900">{t(`notificationPrefs.${item.labelKey}`)}</p>
                          <p className="text-sm text-slate-600">{t(`notificationPrefs.${item.descKey}`)}</p>
                        </div>
                        <label className="relative inline-flex items-center cursor-pointer">
                          <input type="checkbox" defaultChecked={item.id !== 'marketing'} className="sr-only peer" />
                          <div className="w-11 h-6 bg-slate-300 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-pool-blue/20 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-pool-blue"></div>
                        </label>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Preferences Tab */}
              {activeTab === 'preferences' && (
                <div className="space-y-8">
                  <div>
                    <h2 className="text-2xl font-semibold text-slate-900 mb-1">{t('preferences.title')}</h2>
                    <p className="text-sm text-slate-500">{t('preferences.subtitle')}</p>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">{t('preferences.language')}</label>
                      <select
                        value={locale}
                        onChange={(e) => changeLocale(e.target.value)}
                        className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-pool-blue focus:border-transparent outline-none"
                      >
                        {locales.map((loc) => (
                          <option key={loc} value={loc}>
                            {localeNames[loc]}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">{t('preferences.currency')}</label>
                      <select className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-pool-blue focus:border-transparent outline-none">
                        <option>USD ($)</option>
                        <option>EUR</option>
                        <option>GBP</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">{t('preferences.distanceUnit')}</label>
                      <select className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-pool-blue focus:border-transparent outline-none">
                        <option>{t('preferences.kilometers')}</option>
                        <option>{t('preferences.miles')}</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">{t('preferences.measurementUnit')}</label>
                      <select className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-pool-blue focus:border-transparent outline-none">
                        <option>{t('preferences.centimeters')}</option>
                        <option>{t('preferences.feet')}</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">{t('preferences.dateFormat')}</label>
                      <select className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-pool-blue focus:border-transparent outline-none">
                        <option>MM/DD/YYYY</option>
                        <option>DD/MM/YYYY</option>
                        <option>YYYY-MM-DD</option>
                      </select>
                    </div>
                  </div>

                  <button className="flex items-center gap-2 px-5 py-2.5 bg-slate-900 text-white rounded-lg text-sm font-medium hover:bg-slate-800 transition-all">
                    <Save className="w-4 h-4" />
                    {t('preferences.savePreferences')}
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
