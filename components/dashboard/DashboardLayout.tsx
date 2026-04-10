'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard,
  Calculator,
  FileText,
  Calendar,
  Search,
  Settings,
  MessageCircle,
  Menu,
  X,
  Bell,
  LogOut,
  User,
  HelpCircle,
  CreditCard,
  ShoppingBag,
  Package
} from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Image from 'next/image';
import LanguageSwitcher from '@/components/LanguageSwitcher';

interface DashboardLayoutProps {
  children: React.ReactNode;
}

const navigationItems = [
  { key: 'dashboard', href: '/dashboard', icon: LayoutDashboard },
  { key: 'aiEstimation', href: '/ai-estimation', icon: Calculator },
  { key: 'myEstimates', href: '/my-estimates', icon: FileText },
  { key: 'myBookings', href: '/my-bookings', icon: Calendar },
  { key: 'findProviders', href: '/find-providers', icon: Search },
  { key: 'marketplace', href: '/marketplace', icon: ShoppingBag },
  { key: 'myOrders', href: '/my-orders', icon: Package },
  { key: 'messages', href: '/messages', icon: MessageCircle },
  { key: 'pricing', href: '/pricing', icon: CreditCard },
  { key: 'settings', href: '/settings', icon: Settings },
  { key: 'support', href: '/support', icon: HelpCircle },
];

interface Notification {
  id: string;
  type: 'booking' | 'estimate' | 'message' | 'system';
  title: string;
  message: string;
  time: string;
  read: boolean;
}

export default function DashboardLayout({ children }: DashboardLayoutProps) {
  const t = useTranslations('nav');
  const tNotif = useTranslations('notifications');
  const tCommon = useTranslations('common');
  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [showProfileDropdown, setShowProfileDropdown] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);

  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: '1',
      type: 'booking',
      title: 'Booking Confirmed',
      message: 'Your pool maintenance with AquaPro Services is confirmed for Dec 18, 2024',
      time: '5 min ago',
      read: false
    },
    {
      id: '2',
      type: 'estimate',
      title: 'Estimate Ready',
      message: 'Your AI pool maintenance estimate is ready to view',
      time: '1 hour ago',
      read: false
    },
    {
      id: '3',
      type: 'message',
      title: 'New Message',
      message: 'John Smith sent you a message about your pool service',
      time: '3 hours ago',
      read: true
    },
    {
      id: '4',
      type: 'system',
      title: 'Profile Updated',
      message: 'Your profile information has been successfully updated',
      time: '1 day ago',
      read: true
    }
  ]);

  const unreadNotifications = notifications.filter(n => !n.read).length;

  const markAsRead = (id: string) => {
    setNotifications(notifications.map(n =>
      n.id === id ? { ...n, read: true } : n
    ));
  };

  const markAllAsRead = () => {
    setNotifications(notifications.map(n => ({ ...n, read: true })));
  };

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case 'booking': return <Calendar className="w-4 h-4" />;
      case 'estimate': return <FileText className="w-4 h-4" />;
      case 'message': return <MessageCircle className="w-4 h-4" />;
      case 'system': return <Bell className="w-4 h-4" />;
      default: return <Bell className="w-4 h-4" />;
    }
  };

  const getNotificationColor = (type: string) => {
    switch (type) {
      case 'booking': return 'bg-blue-50 text-blue-600';
      case 'estimate': return 'bg-green-50 text-green-600';
      case 'message': return 'bg-purple-50 text-purple-600';
      case 'system': return 'bg-slate-50 text-slate-600';
      default: return 'bg-slate-50 text-slate-600';
    }
  };

  return (
    <div className="h-screen bg-slate-50 overflow-hidden">
      {/* Mobile Sidebar Overlay */}
      <AnimatePresence>
        {sidebarOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSidebarOpen(false)}
            className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 z-50 h-full w-64 bg-white border-r border-slate-200 transition-transform duration-300 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        } lg:translate-x-0`}
      >
        {/* Logo */}
        <div className="h-16 flex items-center justify-between px-6 border-b border-slate-200">
          <Link href="/" className="flex items-center">
            <Image
              src="/logo.svg"
              alt="PoolMatch"
              width={140}
              height={35}
              className="h-8 w-auto"
            />
          </Link>
          <button
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden text-slate-600 hover:text-slate-900"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Navigation */}
        <nav className="p-4 space-y-1">
          {navigationItems.map((item) => {
            const isActive = pathname === item.href || pathname?.startsWith(item.href + '/');
            const Icon = item.icon;

            return (
              <Link
                key={item.key}
                href={item.href}
                onClick={() => setSidebarOpen(false)}
                className={`
                  flex items-center gap-3 px-4 py-3 rounded-lg transition-all
                  ${isActive
                    ? 'bg-gradient-primary text-white shadow-md'
                    : 'text-slate-700 hover:bg-slate-100'
                  }
                `}
              >
                <Icon className="w-5 h-5" />
                <span className="font-medium">{t(item.key)}</span>
              </Link>
            );
          })}
        </nav>
      </aside>

      {/* Main Content */}
      <div className="lg:pl-64 h-full flex flex-col">
        {/* Top Navbar */}
        <header className="flex-shrink-0 z-30 h-16 bg-white/80 backdrop-blur-md border-b border-slate-200 shadow-sm">
          <div className="h-full px-4 lg:px-6 flex items-center justify-between gap-4">
            {/* Left: Menu Button */}
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden text-slate-600 hover:text-slate-900"
            >
              <Menu className="w-6 h-6" />
            </button>

            {/* Right: Actions */}
            <div className="flex items-center gap-3 ml-auto">
              {/* Language Switcher */}
              <LanguageSwitcher />

              {/* Notifications */}
              <div className="relative">
                <button
                  onClick={() => setShowNotifications(!showNotifications)}
                  className="relative p-2 rounded-lg hover:bg-slate-100 transition-colors"
                >
                  <Bell className="w-5 h-5 text-slate-600" />
                  {unreadNotifications > 0 && (
                    <span className="absolute top-1 right-1 w-4 h-4 bg-red-500 text-white text-xs rounded-full flex items-center justify-center font-medium">
                      {unreadNotifications}
                    </span>
                  )}
                </button>

                {/* Notification Dropdown */}
                <AnimatePresence>
                  {showNotifications && (
                    <>
                      {/* Backdrop */}
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setShowNotifications(false)}
                        className="fixed inset-0 z-40"
                      />

                      {/* Dropdown */}
                      <motion.div
                        initial={{ opacity: 0, y: 10, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 10, scale: 0.95 }}
                        transition={{ duration: 0.15 }}
                        className="absolute right-0 mt-2 w-96 bg-white rounded-xl shadow-lg border border-slate-200 z-50 overflow-hidden"
                      >
                        {/* Header */}
                        <div className="flex items-center justify-between px-4 py-3 border-b border-slate-100">
                          <div>
                            <h3 className="text-base font-semibold text-slate-900">{tNotif('title')}</h3>
                            {unreadNotifications > 0 && (
                              <p className="text-xs text-slate-500 mt-0.5">
                                {unreadNotifications} {tNotif('unread')}
                              </p>
                            )}
                          </div>
                          {unreadNotifications > 0 && (
                            <button
                              onClick={markAllAsRead}
                              className="text-xs font-medium text-pool-blue hover:text-pool-dark transition-colors"
                            >
                              {tNotif('markAllRead')}
                            </button>
                          )}
                        </div>

                        {/* Notifications List */}
                        <div className="max-h-[400px] overflow-y-auto">
                          {notifications.length > 0 ? (
                            <div className="divide-y divide-slate-100">
                              {notifications.map((notification) => (
                                <button
                                  key={notification.id}
                                  onClick={() => {
                                    markAsRead(notification.id);
                                    setShowNotifications(false);
                                  }}
                                  className={`w-full px-4 py-3 hover:bg-slate-50 transition-colors text-left ${
                                    !notification.read ? 'bg-blue-50/30' : ''
                                  }`}
                                >
                                  <div className="flex gap-3">
                                    {/* Icon */}
                                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${getNotificationColor(notification.type)}`}>
                                      {getNotificationIcon(notification.type)}
                                    </div>

                                    {/* Content */}
                                    <div className="flex-1 min-w-0">
                                      <div className="flex items-start justify-between gap-2 mb-1">
                                        <p className="text-sm font-medium text-slate-900">
                                          {notification.title}
                                        </p>
                                        {!notification.read && (
                                          <div className="w-2 h-2 bg-blue-600 rounded-full flex-shrink-0 mt-1.5" />
                                        )}
                                      </div>
                                      <p className="text-xs text-slate-600 mb-1 line-clamp-2">
                                        {notification.message}
                                      </p>
                                      <p className="text-xs text-slate-400">
                                        {notification.time}
                                      </p>
                                    </div>
                                  </div>
                                </button>
                              ))}
                            </div>
                          ) : (
                            <div className="px-4 py-12 text-center">
                              <Bell className="w-12 h-12 text-slate-200 mx-auto mb-3" />
                              <p className="text-sm text-slate-500">{tNotif('noNotifications')}</p>
                            </div>
                          )}
                        </div>

                        {/* Footer */}
                        {notifications.length > 0 && (
                          <div className="border-t border-slate-100">
                            <Link
                              href="/notifications"
                              onClick={() => setShowNotifications(false)}
                              className="block px-4 py-3 text-center text-sm font-medium text-pool-blue hover:bg-slate-50 transition-colors"
                            >
                              {tCommon('viewAll')} {t('notifications').toLowerCase()}
                            </Link>
                          </div>
                        )}
                      </motion.div>
                    </>
                  )}
                </AnimatePresence>
              </div>

              {/* Profile Dropdown */}
              <div className="relative">
                <button
                  onClick={() => setShowProfileDropdown(!showProfileDropdown)}
                  className="flex items-center gap-2 pl-2 pr-3 py-1.5 rounded-lg hover:bg-slate-100 transition-colors"
                >
                  <div className="w-8 h-8 rounded-full bg-gradient-primary flex items-center justify-center text-white font-semibold">
                    JD
                  </div>
                  <span className="hidden sm:inline text-sm font-medium text-slate-700">
                    John Doe
                  </span>
                </button>

                {showProfileDropdown && (
                  <div className="absolute right-0 mt-2 w-56 bg-white rounded-lg shadow-lg border border-slate-200 py-1">
                    <div className="px-4 py-3 border-b border-slate-200">
                      <p className="text-sm font-medium text-slate-900">John Doe</p>
                      <p className="text-xs text-slate-500">john@example.com</p>
                    </div>
                    <Link
                      href="/settings"
                      className="flex items-center gap-3 px-4 py-2 hover:bg-slate-50 transition-colors"
                      onClick={() => setShowProfileDropdown(false)}
                    >
                      <Settings className="w-4 h-4 text-slate-600" />
                      <span className="text-sm text-slate-700">{t('settings')}</span>
                    </Link>
                    <Link
                      href="/settings"
                      className="flex items-center gap-3 px-4 py-2 hover:bg-slate-50 transition-colors"
                      onClick={() => setShowProfileDropdown(false)}
                    >
                      <User className="w-4 h-4 text-slate-600" />
                      <span className="text-sm text-slate-700">{t('profile')}</span>
                    </Link>
                    <button
                      onClick={() => {
                        setShowProfileDropdown(false);
                        window.location.href = '/login';
                      }}
                      className="w-full flex items-center gap-3 px-4 py-2 text-red-600 hover:bg-red-50 transition-colors border-t border-slate-200 mt-1"
                    >
                      <LogOut className="w-4 h-4" />
                      <span className="text-sm font-medium">{t('logout')}</span>
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-x-hidden overflow-y-auto p-4 lg:p-6">
          {children}
        </main>
      </div>
    </div>
  );
}
