'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { motion } from 'framer-motion';
import { useTranslations } from 'next-intl';
import { Mail, Lock, Eye, EyeOff, User, Droplet } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

interface SignupForm {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
  agreeToTerms: boolean;
}

export default function SignupPage() {
  const t = useTranslations('auth.signup');
  const tValidation = useTranslations('auth.validation');
  const tCommon = useTranslations('common');

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const { register, handleSubmit, watch, formState: { errors } } = useForm<SignupForm>();

  const password = watch('password', '');

  // Password strength calculator
  const getPasswordStrength = (pwd: string): { strength: number; label: string; color: string } => {
    if (!pwd) return { strength: 0, label: '', color: '' };

    let strength = 0;
    if (pwd.length >= 8) strength++;
    if (pwd.length >= 12) strength++;
    if (/[a-z]/.test(pwd) && /[A-Z]/.test(pwd)) strength++;
    if (/\d/.test(pwd)) strength++;
    if (/[^a-zA-Z0-9]/.test(pwd)) strength++;

    if (strength <= 2) return { strength: 33, label: 'Weak', color: 'bg-red-500' };
    if (strength <= 3) return { strength: 66, label: 'Medium', color: 'bg-yellow-500' };
    return { strength: 100, label: 'Strong', color: 'bg-green-500' };
  };

  const passwordStrength = getPasswordStrength(password);

  const onSubmit = (data: SignupForm) => {
    console.log('Signup:', data);
    // Redirect to verify email
    window.location.href = '/verify-email';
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
            src="https://images.unsplash.com/photo-1575429198097-0414ec08e8cd"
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

        {/* Animated Particles */}
        <div className="absolute inset-0 overflow-hidden">
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 bg-white/30 rounded-full"
              animate={{
                y: [0, -100, 0],
                x: [0, Math.random() * 100 - 50, 0],
                opacity: [0, 1, 0],
              }}
              transition={{
                duration: 3 + i,
                repeat: Infinity,
                delay: i * 0.5,
                ease: "easeInOut"
              }}
              style={{
                left: `${20 + i * 15}%`,
                top: '100%',
              }}
            />
          ))}
        </div>

        {/* Floating Shapes */}
        <div className="absolute inset-0 overflow-hidden">
          <motion.div
            className="absolute w-72 h-72 rounded-full bg-white/10 blur-3xl"
            animate={{
              x: [0, 80, 0],
              y: [0, -60, 0],
              scale: [1, 1.2, 1],
            }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
            style={{ top: '15%', left: '5%' }}
          />
          <motion.div
            className="absolute w-96 h-96 rounded-full bg-white/10 blur-3xl"
            animate={{
              x: [0, -60, 0],
              y: [0, 80, 0],
              scale: [1, 1.3, 1],
            }}
            transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            style={{ bottom: '5%', right: '5%' }}
          />
        </div>

        {/* Content */}
        <div className="relative z-10 h-full flex flex-col items-center justify-center text-white px-12">
          {/* Animated Icon */}
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ duration: 0.8, delay: 0.3, type: "spring" }}
            className="mb-8"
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
            className="text-center"
          >
            <h1 className="text-5xl font-bold mb-4 drop-shadow-lg">{t('joinTitle')}</h1>
            <p className="text-xl text-white mb-8 max-w-md drop-shadow-md">
              {t('joinDesc')}
            </p>
          </motion.div>

          {/* Benefits List */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.7 }}
            className="space-y-4 w-full max-w-md"
          >
            {[
              { icon: '✓', text: t('benefits.providers') },
              { icon: '✓', text: t('benefits.aiEstimates') },
              { icon: '✓', text: t('benefits.booking') },
            ].map((benefit, index) => (
              <motion.div
                key={index}
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.8 + index * 0.1 }}
                whileHover={{ x: 10 }}
                className="flex items-center gap-3 bg-white/20 backdrop-blur-md rounded-lg p-4 border border-white/40 shadow-lg"
              >
                <span className="text-2xl drop-shadow-md">{benefit.icon}</span>
                <span className="text-sm font-semibold drop-shadow-md">{benefit.text}</span>
              </motion.div>
            ))}
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 1.1 }}
            className="absolute bottom-8 left-8 right-8"
          >
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 1, delay: 1.2 }}
              className="h-px bg-gradient-to-r from-transparent via-white/50 to-transparent mb-6 shadow-lg"
            />
            <div className="grid grid-cols-3 gap-4 text-center">
              {[
                { value: '10k+', label: t('stats.users') },
                { value: '500+', label: t('stats.providers') },
                { value: '98%', label: t('stats.satisfaction') },
              ].map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 0.5, delay: 1.3 + index * 0.1, type: "spring" }}
                >
                  <div className="text-2xl font-bold drop-shadow-lg">{stat.value}</div>
                  <div className="text-xs text-white font-medium drop-shadow-md">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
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
            {/* Name Input */}
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-slate-700 mb-2">
                {t('fullName')}
              </label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                <input
                  {...register('name', {
                    required: tValidation('nameRequired'),
                    minLength: {
                      value: 2,
                      message: tValidation('nameMinLength')
                    }
                  })}
                  type="text"
                  id="name"
                  placeholder={t('enterFullName')}
                  className="w-full pl-11 pr-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-pool-blue focus:border-transparent transition-all outline-none"
                />
              </div>
              {errors.name && (
                <p className="mt-1 text-sm text-red-500">{errors.name.message}</p>
              )}
            </div>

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

            {/* Password Input */}
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-slate-700 mb-2">
                {t('password')}
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                <input
                  {...register('password', {
                    required: tValidation('passwordRequired'),
                    minLength: {
                      value: 8,
                      message: tValidation('passwordMinLength8')
                    }
                  })}
                  type={showPassword ? 'text' : 'password'}
                  id="password"
                  placeholder={t('createPassword')}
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

              {/* Password Strength Indicator */}
              {password && (
                <div className="mt-2">
                  <div className="flex items-center gap-2 mb-1">
                    <div className="flex-1 h-2 bg-slate-200 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${passwordStrength.strength}%` }}
                        className={`h-full ${passwordStrength.color} transition-all`}
                      />
                    </div>
                    <span className={`text-xs font-medium ${
                      passwordStrength.strength === 33 ? 'text-red-500' :
                      passwordStrength.strength === 66 ? 'text-yellow-500' :
                      'text-green-500'
                    }`}>
                      {passwordStrength.strength === 33 ? t('passwordStrength.weak') :
                       passwordStrength.strength === 66 ? t('passwordStrength.medium') :
                       t('passwordStrength.strong')}
                    </span>
                  </div>
                </div>
              )}

              {errors.password && (
                <p className="mt-1 text-sm text-red-500">{errors.password.message}</p>
              )}
            </div>

            {/* Confirm Password Input */}
            <div>
              <label htmlFor="confirmPassword" className="block text-sm font-medium text-slate-700 mb-2">
                {t('confirmPassword')}
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                <input
                  {...register('confirmPassword', {
                    required: tValidation('confirmPasswordRequired'),
                    validate: value => value === password || tValidation('passwordsNotMatch')
                  })}
                  type={showConfirmPassword ? 'text' : 'password'}
                  id="confirmPassword"
                  placeholder={t('confirmPasswordPlaceholder')}
                  className="w-full pl-11 pr-12 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-pool-blue focus:border-transparent transition-all outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors"
                >
                  {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
              {errors.confirmPassword && (
                <p className="mt-1 text-sm text-red-500">{errors.confirmPassword.message}</p>
              )}
            </div>

            {/* Terms Checkbox */}
            <div>
              <label className="flex items-start">
                <input
                  {...register('agreeToTerms', {
                    required: tValidation('agreeToTermsRequired')
                  })}
                  type="checkbox"
                  className="w-4 h-4 mt-1 text-pool-blue border-slate-300 rounded focus:ring-pool-blue"
                />
                <span className="ml-2 text-sm text-slate-600">
                  {t('agreeToTerms')}{' '}
                  <Link href="/terms" className="text-pool-blue hover:text-pool-dark">
                    {t('termsOfService')}
                  </Link>
                  {' '}{t('and')}{' '}
                  <Link href="/privacy" className="text-pool-blue hover:text-pool-dark">
                    {t('privacyPolicy')}
                  </Link>
                </span>
              </label>
              {errors.agreeToTerms && (
                <p className="mt-1 text-sm text-red-500">{errors.agreeToTerms.message}</p>
              )}
            </div>

            {/* Submit Button */}
            <motion.button
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              className="w-full bg-gradient-primary text-white py-3 rounded-lg font-semibold shadow-lg hover:shadow-xl transition-all"
            >
              {t('createAccount')}
            </motion.button>
          </form>

          {/* Divider */}
          <div className="my-6 flex items-center gap-4">
            <div className="flex-1 h-px bg-slate-200"></div>
            <span className="text-sm text-slate-500">{t('or')}</span>
            <div className="flex-1 h-px bg-slate-200"></div>
          </div>

          {/* Sign In Link */}
          <p className="text-center text-slate-600">
            {t('hasAccount')}{' '}
            <Link href="/login" className="text-pool-blue hover:text-pool-dark font-semibold transition-colors">
              {t('signIn')}
            </Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
}
