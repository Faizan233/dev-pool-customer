'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { motion } from 'framer-motion';
import { useTranslations } from 'next-intl';
import { Mail, Lock, Eye, EyeOff, Droplet } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

interface LoginForm {
  email: string;
  password: string;
  rememberMe: boolean;
}

export default function LoginPage() {
  const t = useTranslations('auth.login');
  const tValidation = useTranslations('auth.validation');
  const tCommon = useTranslations('common');

  const [showPassword, setShowPassword] = useState(false);
  const { register, handleSubmit, formState: { errors } } = useForm<LoginForm>();

  const onSubmit = (data: LoginForm) => {
    console.log('Login:', data);
    // Redirect to dashboard
    window.location.href = '/dashboard';
  };

  return (
    <div className="min-h-screen flex">
      {/* Left Side - Enhanced Image */}
      <motion.div
        initial={{ x: -100, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="hidden lg:block lg:w-1/2 relative overflow-hidden"
      >
        {/* Animated Zoom Background Image */}
        <motion.div
          className="absolute inset-0"
          initial={{ scale: 1.2 }}
          animate={{ scale: 1 }}
          transition={{ duration: 20, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }}
        >
          <Image
            src="https://images.unsplash.com/photo-1566073771259-6a8506099945"
            alt="Pool"
            fill
            className="object-cover"
          />
        </motion.div>

        {/* Animated Gradient Overlay */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-br from-pool-blue/75 to-pool-cyan/75"
          animate={{
            background: [
              'linear-gradient(135deg, rgba(14, 165, 233, 0.75) 0%, rgba(6, 182, 212, 0.75) 100%)',
              'linear-gradient(135deg, rgba(6, 182, 212, 0.75) 0%, rgba(14, 165, 233, 0.75) 100%)',
              'linear-gradient(135deg, rgba(14, 165, 233, 0.75) 0%, rgba(6, 182, 212, 0.75) 100%)',
            ]
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />

        {/* Floating Circles Animation */}
        <div className="absolute inset-0 overflow-hidden">
          <motion.div
            className="absolute w-64 h-64 rounded-full bg-white/10 blur-3xl"
            animate={{
              x: [0, 100, 0],
              y: [0, -50, 0],
              scale: [1, 1.2, 1],
            }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
            style={{ top: '10%', left: '10%' }}
          />
          <motion.div
            className="absolute w-96 h-96 rounded-full bg-white/10 blur-3xl"
            animate={{
              x: [0, -80, 0],
              y: [0, 100, 0],
              scale: [1, 1.3, 1],
            }}
            transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            style={{ bottom: '10%', right: '10%' }}
          />
          <motion.div
            className="absolute w-48 h-48 rounded-full bg-white/10 blur-2xl"
            animate={{
              x: [0, 50, 0],
              y: [0, -80, 0],
              scale: [1, 1.1, 1],
            }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 2 }}
            style={{ top: '50%', left: '50%' }}
          />
        </div>

        {/* Content */}
        <div className="relative z-10 h-full flex flex-col items-center justify-center text-white px-12">
          {/* Text backdrop for better readability */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-full max-w-lg h-[500px] bg-black/20 backdrop-blur-sm rounded-3xl" />
          </div>
          {/* Animated Icon */}
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ duration: 0.8, delay: 0.3, type: "spring" }}
            className="mb-8 relative z-10"
          >
            <motion.div
              animate={{
                y: [0, -10, 0],
                rotate: [0, 5, -5, 0]
              }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="relative"
            >
              <div className="absolute inset-0 bg-white/30 rounded-2xl blur-2xl" />
              <div className="relative bg-white/20 backdrop-blur-md p-6 rounded-2xl border border-white/40 shadow-2xl">
                <Droplet className="w-16 h-16 drop-shadow-lg" />
              </div>
            </motion.div>
          </motion.div>

          {/* Animated Text */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="text-center relative z-10"
          >
            <h1 className="text-5xl font-bold mb-4 text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.5)]">{t('welcomeBack')}</h1>
            <p className="text-xl text-white/90 mb-8 max-w-md drop-shadow-[0_2px_8px_rgba(0,0,0,0.4)]">
              {t('welcomeDesc')}
            </p>
          </motion.div>

          {/* Feature Pills */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.7 }}
            className="flex flex-wrap gap-3 justify-center relative z-10"
          >
            {[t('features.aiEstimates'), t('features.verifiedProviders'), t('features.easyBooking')].map((feature, index) => (
              <motion.div
                key={feature}
                whileHover={{ scale: 1.05, y: -2 }}
                className="px-4 py-2 bg-white/20 backdrop-blur-md rounded-full text-sm font-semibold border border-white/40 shadow-lg"
              >
                {feature}
              </motion.div>
            ))}
          </motion.div>

          {/* Decorative Elements */}
          <div className="absolute bottom-8 left-8 right-8 z-10">
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 1, delay: 0.8 }}
              className="h-px bg-gradient-to-r from-transparent via-white/50 to-transparent shadow-lg"
            />
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 1 }}
              className="text-center text-white text-sm mt-4 drop-shadow-[0_2px_6px_rgba(0,0,0,0.4)] font-medium"
            >
              {t('trustedBy')}
            </motion.p>
          </div>
        </div>
      </motion.div>

      {/* Right Side - Form */}
      <motion.div
        initial={{ x: 100, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="w-full lg:w-1/2 flex items-center justify-center p-8"
      >
        <div className="w-full max-w-md">
          {/* Logo for mobile */}
          <div className="lg:hidden text-center mb-8">
            <div className="inline-flex items-center justify-center">
              <Image
                src="/logo.svg"
                alt="PoolMatch"
                width={150}
                height={40}
                className="h-10 w-auto"
              />
            </div>
          </div>

          <div className="mb-8">
            <h2 className="text-3xl font-bold text-slate-900 mb-2">{t('title')}</h2>
            <p className="text-slate-600">{t('subtitle')}</p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            {/* Email Input */}
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-2">
                {tCommon('email') || 'Email'}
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

            {/* Password Input */}
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-slate-700 mb-2">
                {tCommon('password') || 'Password'}
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                <input
                  {...register('password', {
                    required: tValidation('passwordRequired'),
                    minLength: {
                      value: 6,
                      message: tValidation('passwordMinLength')
                    }
                  })}
                  type={showPassword ? 'text' : 'password'}
                  id="password"
                  placeholder={t('enterPassword')}
                  className="w-full pl-11 pr-12 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-pool-blue focus:border-transparent transition-all outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
              {errors.password && (
                <p className="mt-1 text-sm text-red-500">{errors.password.message}</p>
              )}
            </div>

            {/* Remember Me & Forgot Password */}
            <div className="flex items-center justify-between">
              <label className="flex items-center">
                <input
                  {...register('rememberMe')}
                  type="checkbox"
                  className="w-4 h-4 text-pool-blue border-slate-300 rounded focus:ring-pool-blue"
                />
                <span className="ml-2 text-sm text-slate-600">{t('rememberMe')}</span>
              </label>
              <Link
                href="/forgot-password"
                className="text-sm text-pool-blue hover:text-pool-dark transition-colors"
              >
                {tValidation('forgotPassword') || 'Forgot password?'}
              </Link>
            </div>

            {/* Submit Button */}
            <motion.button
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              className="w-full bg-gradient-primary text-white py-3 rounded-lg font-semibold shadow-lg hover:shadow-xl transition-all"
            >
              {t('signIn')}
            </motion.button>
          </form>

          {/* Divider */}
          <div className="my-6 flex items-center gap-4">
            <div className="flex-1 h-px bg-slate-200"></div>
            <span className="text-sm text-slate-500">{t('or')}</span>
            <div className="flex-1 h-px bg-slate-200"></div>
          </div>

          {/* Sign Up Link */}
          <p className="text-center text-slate-600">
            {t('noAccount')}{' '}
            <Link href="/signup" className="text-pool-blue hover:text-pool-dark font-semibold transition-colors">
              {t('signUpFree')}
            </Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
}
