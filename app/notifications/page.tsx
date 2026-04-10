'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { useTranslations } from 'next-intl';
import {
  Bell,
  Calendar,
  FileText,
  MessageCircle,
  CreditCard,
  AlertCircle,
  CheckCircle,
  Trash2,
  Check
} from 'lucide-react';
import DashboardLayout from '@/components/dashboard/DashboardLayout';

type NotificationType = 'all' | 'booking' | 'estimate' | 'message' | 'billing' | 'system';

interface Notification {
  id: string;
  type: 'booking' | 'estimate' | 'message' | 'billing' | 'system';
  title: string;
  message: string;
  date: string;
  time: string;
  read: boolean;
  actionUrl?: string;
}

const mockNotifications: Notification[] = [
  {
    id: '1',
    type: 'booking',
    title: 'Booking Confirmed',
    message: 'Your pool maintenance with John\'s Pool Service has been confirmed for Dec 18, 2024 at 10:00 AM.',
    date: '2024-12-13',
    time: '2 hours ago',
    read: false,
    actionUrl: '/my-bookings'
  },
  {
    id: '2',
    type: 'estimate',
    title: 'AI Analysis Complete',
    message: 'Your pool health analysis is ready. Your pool scored 72/100 and needs attention.',
    date: '2024-12-13',
    time: '5 hours ago',
    read: false,
    actionUrl: '/my-estimates'
  },
  {
    id: '3',
    type: 'message',
    title: 'New Message from Crystal Clear Pool Co.',
    message: 'The water chemistry results look good now! Let me know if you have any questions.',
    date: '2024-12-12',
    time: '1 day ago',
    read: false,
    actionUrl: '/messages'
  },
  {
    id: '4',
    type: 'billing',
    title: 'Payment Successful',
    message: 'Your subscription payment of $9.99 for the Basic plan has been processed.',
    date: '2024-12-11',
    time: '2 days ago',
    read: true,
    actionUrl: '/settings'
  },
  {
    id: '5',
    type: 'system',
    title: 'AI Checks Reset',
    message: 'Your monthly AI check allowance has been reset. You now have 5 checks available.',
    date: '2024-12-10',
    time: '3 days ago',
    read: true
  },
  {
    id: '6',
    type: 'booking',
    title: 'Upcoming Service Reminder',
    message: 'Reminder: You have a pool cleaning scheduled tomorrow at 10:00 AM with John\'s Pool Service.',
    date: '2024-12-09',
    time: '4 days ago',
    read: true,
    actionUrl: '/my-bookings'
  },
  {
    id: '7',
    type: 'estimate',
    title: 'New Construction Quote',
    message: 'Your pool construction estimate of $42,500 has been saved. Find builders to get started.',
    date: '2024-12-08',
    time: '5 days ago',
    read: true,
    actionUrl: '/my-estimates'
  },
  {
    id: '8',
    type: 'billing',
    title: 'Subscription Renewal Coming',
    message: 'Your Basic plan will renew on Dec 15, 2024. Update your payment method if needed.',
    date: '2024-12-07',
    time: '6 days ago',
    read: true,
    actionUrl: '/settings'
  }
];

export default function NotificationsPage() {
  const t = useTranslations('notifications');
  const [notifications, setNotifications] = useState<Notification[]>(mockNotifications);
  const [activeFilter, setActiveFilter] = useState<NotificationType>('all');

  const filters: { id: NotificationType; labelKey: string; icon: React.ElementType }[] = [
    { id: 'all', labelKey: 'types.all', icon: Bell },
    { id: 'booking', labelKey: 'types.bookings', icon: Calendar },
    { id: 'estimate', labelKey: 'types.estimates', icon: FileText },
    { id: 'message', labelKey: 'types.messages', icon: MessageCircle },
    { id: 'billing', labelKey: 'types.billing', icon: CreditCard },
    { id: 'system', labelKey: 'types.system', icon: AlertCircle }
  ];

  const filteredNotifications = activeFilter === 'all'
    ? notifications
    : notifications.filter(n => n.type === activeFilter);

  const unreadCount = notifications.filter(n => !n.read).length;

  const markAsRead = (id: string) => {
    setNotifications(notifications.map(n =>
      n.id === id ? { ...n, read: true } : n
    ));
  };

  const markAllAsRead = () => {
    setNotifications(notifications.map(n => ({ ...n, read: true })));
  };

  const deleteNotification = (id: string) => {
    setNotifications(notifications.filter(n => n.id !== id));
  };

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case 'booking': return <Calendar className="w-5 h-5" />;
      case 'estimate': return <FileText className="w-5 h-5" />;
      case 'message': return <MessageCircle className="w-5 h-5" />;
      case 'billing': return <CreditCard className="w-5 h-5" />;
      case 'system': return <AlertCircle className="w-5 h-5" />;
      default: return <Bell className="w-5 h-5" />;
    }
  };

  const getNotificationColor = (type: string) => {
    switch (type) {
      case 'booking': return 'bg-blue-50 text-blue-600';
      case 'estimate': return 'bg-green-50 text-green-600';
      case 'message': return 'bg-purple-50 text-purple-600';
      case 'billing': return 'bg-orange-50 text-orange-600';
      case 'system': return 'bg-slate-50 text-slate-600';
      default: return 'bg-slate-50 text-slate-600';
    }
  };

  return (
    <DashboardLayout>
      <div className="max-w-4xl mx-auto space-y-6 py-2">
        {/* Page Header */}
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-4xl font-semibold text-slate-900 mb-2 tracking-tight">{t('title')}</h1>
            <p className="text-lg text-slate-500">
              {t('subtitle')}
              {unreadCount > 0 && (
                <span className="ml-2 px-2 py-0.5 bg-red-500 text-white text-sm font-semibold rounded-full">
                  {unreadCount} {t('unread')}
                </span>
              )}
            </p>
          </div>
          {unreadCount > 0 && (
            <button
              onClick={markAllAsRead}
              className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-pool-blue hover:bg-pool-blue/5 rounded-lg transition-colors"
            >
              <CheckCircle className="w-4 h-4" />
              {t('markAllRead')}
            </button>
          )}
        </div>

        {/* Filters */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2">
          {filters.map((filter) => {
            const Icon = filter.icon;
            const count = filter.id === 'all'
              ? notifications.length
              : notifications.filter(n => n.type === filter.id).length;

            return (
              <button
                key={filter.id}
                onClick={() => setActiveFilter(filter.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-all ${
                  activeFilter === filter.id
                    ? 'bg-slate-900 text-white'
                    : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
                }`}
              >
                <Icon className="w-4 h-4" />
                {t(filter.labelKey)}
                <span className={`px-1.5 py-0.5 rounded text-xs ${
                  activeFilter === filter.id
                    ? 'bg-white/20 text-white'
                    : 'bg-slate-100 text-slate-600'
                }`}>
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Notifications List */}
        <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
          {filteredNotifications.length > 0 ? (
            <div className="divide-y divide-slate-100">
              {filteredNotifications.map((notification, index) => (
                <motion.div
                  key={notification.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className={`p-4 hover:bg-slate-50 transition-colors ${
                    !notification.read ? 'bg-blue-50/30' : ''
                  }`}
                >
                  <div className="flex items-start gap-4">
                    {/* Icon */}
                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${
                      getNotificationColor(notification.type)
                    }`}>
                      {getNotificationIcon(notification.type)}
                    </div>

                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-4 mb-1">
                        <div className="flex items-center gap-2">
                          <h3 className={`font-semibold ${
                            !notification.read ? 'text-slate-900' : 'text-slate-700'
                          }`}>
                            {notification.title}
                          </h3>
                          {!notification.read && (
                            <div className="w-2 h-2 bg-pool-blue rounded-full" />
                          )}
                        </div>
                        <span className="text-xs text-slate-400 flex-shrink-0">
                          {notification.time}
                        </span>
                      </div>
                      <p className="text-sm text-slate-600 mb-3">
                        {notification.message}
                      </p>

                      {/* Actions */}
                      <div className="flex items-center gap-3">
                        {notification.actionUrl && (
                          <a
                            href={notification.actionUrl}
                            className="text-sm font-medium text-pool-blue hover:text-pool-dark"
                          >
                            {t('viewDetails')}
                          </a>
                        )}
                        {!notification.read && (
                          <button
                            onClick={() => markAsRead(notification.id)}
                            className="text-sm text-slate-500 hover:text-slate-700 flex items-center gap-1"
                          >
                            <Check className="w-3.5 h-3.5" />
                            {t('markAsRead')}
                          </button>
                        )}
                        <button
                          onClick={() => deleteNotification(notification.id)}
                          className="text-sm text-slate-400 hover:text-red-500 flex items-center gap-1 ml-auto"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="py-16 text-center">
              <Bell className="w-12 h-12 text-slate-200 mx-auto mb-3" />
              <h3 className="text-lg font-semibold text-slate-900 mb-2">{t('noNotifications')}</h3>
              <p className="text-sm text-slate-500">
                {activeFilter === 'all'
                  ? t('allCaughtUp')
                  : t('noTypeNotifications', { type: t(`types.${activeFilter === 'booking' ? 'bookings' : activeFilter === 'estimate' ? 'estimates' : activeFilter === 'message' ? 'messages' : activeFilter}`) })}
              </p>
            </div>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
}
