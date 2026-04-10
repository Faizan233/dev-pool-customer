'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useTranslations } from 'next-intl';
import { Mail, CheckCircle, XCircle, Loader2, Droplet } from 'lucide-react';
import Link from 'next/link';

export default function VerifyEmailPage() {
  const t = useTranslations('auth.verifyEmail');
  const tCommon = useTranslations('common');
  const [status, setStatus] = useState<'loading' | 'success' | 'error'>('loading');

  useEffect(() => {
    // Simulate email verification
    const timer = setTimeout(() => {
      // Randomly succeed or fail for demo purposes
      setStatus(Math.random() > 0.2 ? 'success' : 'error');
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center p-8 bg-gradient-to-br from-slate-50 to-slate-100">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md"
      >
        <div className="bg-white rounded-2xl shadow-xl p-8">
          {/* Logo */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-2 text-pool-blue mb-6">
              <Droplet className="w-10 h-10" />
              <span className="text-2xl font-bold">{tCommon('appName')}</span>
            </div>

            {/* Loading State */}
            {status === 'loading' && (
              <>
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                  className="w-16 h-16 mx-auto mb-4"
                >
                  <Loader2 className="w-16 h-16 text-pool-blue" />
                </motion.div>
                <h2 className="text-2xl font-bold text-slate-900 mb-2">{t('verifying')}</h2>
                <p className="text-slate-600">{t('pleaseWait')}</p>
              </>
            )}

            {/* Success State */}
            {status === 'success' && (
              <>
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', stiffness: 260, damping: 20 }}
                  className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4"
                >
                  <CheckCircle className="w-8 h-8 text-green-600" />
                </motion.div>
                <h2 className="text-2xl font-bold text-slate-900 mb-2">{t('verified')}</h2>
                <p className="text-slate-600">
                  {t('verifiedDesc')}
                </p>
              </>
            )}

            {/* Error State */}
            {status === 'error' && (
              <>
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', stiffness: 260, damping: 20 }}
                  className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4"
                >
                  <XCircle className="w-8 h-8 text-red-600" />
                </motion.div>
                <h2 className="text-2xl font-bold text-slate-900 mb-2">{t('failed')}</h2>
                <p className="text-slate-600">
                  {t('failedDesc')}
                </p>
              </>
            )}
          </div>

          {/* Action Buttons */}
          <div className="space-y-3">
            {status === 'success' && (
              <Link href="/dashboard">
                <motion.button
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full bg-gradient-primary text-white py-3 rounded-lg font-semibold shadow-lg hover:shadow-xl transition-all"
                >
                  {t('goToDashboard')}
                </motion.button>
              </Link>
            )}

            {status === 'error' && (
              <>
                <motion.button
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setStatus('loading')}
                  className="w-full bg-gradient-primary text-white py-3 rounded-lg font-semibold shadow-lg hover:shadow-xl transition-all"
                >
                  {t('resend')}
                </motion.button>
                <Link href="/support">
                  <button className="w-full py-3 rounded-lg font-semibold border-2 border-slate-200 text-slate-700 hover:bg-slate-50 transition-all">
                    {t('contactSupport')}
                  </button>
                </Link>
              </>
            )}

            {status === 'loading' && (
              <div className="bg-slate-50 rounded-lg p-4">
                <div className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-pool-blue flex-shrink-0 mt-0.5" />
                  <div className="text-sm text-slate-600">
                    <p className="font-medium text-slate-900 mb-1">{t('checkEmail')}</p>
                    <p>{t('checkEmailDesc')}</p>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Help Text */}
          <div className="mt-6 text-center">
            <p className="text-sm text-slate-600">
              {t('needHelp')}{' '}
              <Link href="/support" className="text-pool-blue hover:text-pool-dark font-semibold">
                {t('contactSupport')}
              </Link>
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
