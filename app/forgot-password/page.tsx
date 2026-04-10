'use client';

import { useForm } from 'react-hook-form';
import { motion } from 'framer-motion';
import { useTranslations } from 'next-intl';
import { Mail, ArrowLeft, Droplet } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';

interface ForgotPasswordForm {
  email: string;
}

export default function ForgotPasswordPage() {
  const t = useTranslations('auth.forgotPassword');
  const tValidation = useTranslations('auth.validation');
  const tCommon = useTranslations('common');

  const [submitted, setSubmitted] = useState(false);
  const { register, handleSubmit, formState: { errors } } = useForm<ForgotPasswordForm>();

  const onSubmit = (data: ForgotPasswordForm) => {
    console.log('Forgot password:', data);
    setSubmitted(true);
  };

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
              <span className="text-2xl font-bold">PoolMatch</span>
            </div>

            {!submitted ? (
              <>
                <h2 className="text-2xl font-bold text-slate-900 mb-2">{t('title')}</h2>
                <p className="text-slate-600">
                  {t('subtitle')}
                </p>
              </>
            ) : (
              <>
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Mail className="w-8 h-8 text-green-600" />
                </div>
                <h2 className="text-2xl font-bold text-slate-900 mb-2">{t('checkEmail')}</h2>
                <p className="text-slate-600">
                  {t('emailSent')}
                </p>
              </>
            )}
          </div>

          {!submitted ? (
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
              {/* Email Input */}
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-2">
                  {t('email')}
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                  <input
                    {...register('email', {
                      required: tValidation('emailRequired'),
                      pattern: {
                        value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                        message: tValidation('emailInvalid')
                      }
                    })}
                    type="email"
                    id="email"
                    placeholder={t('enterEmail')}
                    className="w-full pl-11 pr-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-pool-blue focus:border-transparent transition-all outline-none"
                  />
                </div>
                {errors.email && (
                  <p className="mt-1 text-sm text-red-500">{errors.email.message}</p>
                )}
              </div>

              {/* Submit Button */}
              <motion.button
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                className="w-full bg-gradient-primary text-white py-3 rounded-lg font-semibold shadow-lg hover:shadow-xl transition-all"
              >
                {t('resetPassword')}
              </motion.button>
            </form>
          ) : (
            <div className="space-y-4">
              <motion.button
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setSubmitted(false)}
                className="w-full bg-gradient-primary text-white py-3 rounded-lg font-semibold shadow-lg hover:shadow-xl transition-all"
              >
                {t('resendEmail')}
              </motion.button>

              <p className="text-center text-sm text-slate-600">
                {t('checkSpam')}
              </p>
            </div>
          )}

          {/* Back to Login */}
          <Link
            href="/login"
            className="flex items-center justify-center gap-2 mt-6 text-sm text-pool-blue hover:text-pool-dark transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            {t('backToLogin')}
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
