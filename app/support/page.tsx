'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { useTranslations } from 'next-intl';
import { Search, ChevronDown, Mail, Phone, MessageCircle, Clock } from 'lucide-react';
import DashboardLayout from '@/components/dashboard/DashboardLayout';
import { mockFAQs } from '@/lib/mockData';

export default function SupportPage() {
  const t = useTranslations('support');
  const tCommon = useTranslations('common');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [expandedFAQ, setExpandedFAQ] = useState<string | null>(null);

  const categories = ['all', 'General', 'Pricing', 'Booking', 'AI Estimation'];

  const filteredFAQs = mockFAQs.filter(faq => {
    const matchesSearch = searchTerm === '' ||
      faq.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || faq.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <DashboardLayout>
      <div className="max-w-5xl mx-auto space-y-8">
        {/* Page Header */}
        <div className="text-center">
          <h1 className="text-4xl font-bold text-slate-900 mb-3">{t('title')}</h1>
          <p className="text-lg text-slate-600">{t('subtitle')}</p>
        </div>

        {/* Search Bar */}
        <div className="relative max-w-2xl mx-auto">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
          <input
            type="text"
            placeholder={t('searchPlaceholder')}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-12 pr-4 py-4 border border-slate-300 rounded-xl focus:ring-2 focus:ring-pool-blue focus:border-transparent transition-all outline-none text-lg"
          />
        </div>

        {/* Category Tabs */}
        <div className="flex gap-2 justify-center flex-wrap">
          {categories.map(category => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-6 py-2 rounded-full font-semibold transition-all ${
                selectedCategory === category
                  ? 'bg-gradient-primary text-white'
                  : 'bg-white border border-slate-200 text-slate-700 hover:border-pool-blue'
              }`}
            >
              {category === 'all' ? t('categories.all') : t(`categories.${category.toLowerCase().replace(' ', '')}`)}
            </button>
          ))}
        </div>

        {/* FAQ Accordion */}
        <div className="bg-white rounded-xl shadow-md">
          <div className="p-6 border-b border-slate-200">
            <h2 className="text-2xl font-bold text-slate-900">{t('faq')}</h2>
            <p className="text-slate-600 mt-1">{filteredFAQs.length} {t('articlesFound')}</p>
          </div>

          <div className="divide-y divide-slate-200">
            {filteredFAQs.map((faq) => (
              <motion.div
                key={faq.id}
                initial={false}
                className="p-6"
              >
                <button
                  onClick={() => setExpandedFAQ(expandedFAQ === faq.id ? null : faq.id)}
                  className="w-full flex items-center justify-between text-left group"
                >
                  <span className="text-lg font-semibold text-slate-900 group-hover:text-pool-blue transition-colors pr-4">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-slate-400 flex-shrink-0 transition-transform ${
                      expandedFAQ === faq.id ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                <motion.div
                  initial={false}
                  animate={{
                    height: expandedFAQ === faq.id ? 'auto' : 0,
                    opacity: expandedFAQ === faq.id ? 1 : 0
                  }}
                  transition={{ duration: 0.3 }}
                  className="overflow-hidden"
                >
                  <p className="text-slate-600 mt-3 leading-relaxed">{faq.answer}</p>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Contact Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <motion.div
            whileHover={{ y: -4 }}
            className="bg-white rounded-xl shadow-md p-6 text-center"
          >
            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Mail className="w-6 h-6 text-blue-600" />
            </div>
            <h3 className="text-lg font-bold text-slate-900 mb-2">{t('contact.emailSupport')}</h3>
            <p className="text-slate-600 text-sm mb-4">{t('contact.emailDesc')}</p>
            <a
              href="mailto:support@poolmatch.com"
              className="text-pool-blue hover:text-pool-dark font-semibold"
            >
              support@poolmatch.com
            </a>
          </motion.div>

          <motion.div
            whileHover={{ y: -4 }}
            className="bg-white rounded-xl shadow-md p-6 text-center"
          >
            <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Phone className="w-6 h-6 text-green-600" />
            </div>
            <h3 className="text-lg font-bold text-slate-900 mb-2">{t('contact.phoneSupport')}</h3>
            <p className="text-slate-600 text-sm mb-4">{t('contact.phoneDesc')}</p>
            <a
              href="tel:+15551234567"
              className="text-pool-blue hover:text-pool-dark font-semibold"
            >
              +1 (555) 123-4567
            </a>
          </motion.div>

          <motion.div
            whileHover={{ y: -4 }}
            className="bg-white rounded-xl shadow-md p-6 text-center"
          >
            <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <MessageCircle className="w-6 h-6 text-purple-600" />
            </div>
            <h3 className="text-lg font-bold text-slate-900 mb-2">{t('contact.liveChat')}</h3>
            <p className="text-slate-600 text-sm mb-4">{t('contact.liveChatDesc')}</p>
            <button className="text-pool-blue hover:text-pool-dark font-semibold">
              {t('contact.startChat')}
            </button>
          </motion.div>
        </div>

        {/* Contact Form */}
        <div className="bg-white rounded-xl shadow-md p-6">
          <h2 className="text-2xl font-bold text-slate-900 mb-4">{t('form.title')}</h2>
          <p className="text-slate-600 mb-6">{t('form.subtitle')}</p>

          <form className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">{t('name')}</label>
                <input
                  type="text"
                  className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-pool-blue focus:border-transparent outline-none"
                  placeholder={t('form.namePlaceholder')}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">{t('email')}</label>
                <input
                  type="email"
                  className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-pool-blue focus:border-transparent outline-none"
                  placeholder={t('form.emailPlaceholder')}
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">{t('subject')}</label>
              <input
                type="text"
                className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-pool-blue focus:border-transparent outline-none"
                placeholder={t('form.subjectPlaceholder')}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">{t('message')}</label>
              <textarea
                rows={5}
                className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-pool-blue focus:border-transparent outline-none"
                placeholder={t('form.messagePlaceholder')}
              />
            </div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              className="w-full px-6 py-3 bg-gradient-primary text-white rounded-lg font-semibold shadow-lg hover:shadow-xl transition-all"
            >
              {t('sendMessage')}
            </motion.button>
          </form>
        </div>

        {/* Business Hours */}
        <div className="bg-slate-50 rounded-xl p-6 text-center">
          <Clock className="w-8 h-8 text-slate-600 mx-auto mb-3" />
          <h3 className="text-lg font-bold text-slate-900 mb-2">{t('hours.title')}</h3>
          <p className="text-slate-600">{t('hours.weekdays')}</p>
          <p className="text-slate-600">{t('hours.weekends')}</p>
        </div>
      </div>
    </DashboardLayout>
  );
}
