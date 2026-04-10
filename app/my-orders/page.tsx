'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { useTranslations } from 'next-intl';
import Link from 'next/link';
import {
  Package,
  Truck,
  ShoppingBag,
  Calendar,
  MapPin,
  MessageCircle,
  RotateCcw,
  Eye,
  Store
} from 'lucide-react';
import DashboardLayout from '@/components/dashboard/DashboardLayout';

type OrderStatus = 'processing' | 'shipped' | 'delivered' | 'cancelled';
type TabType = 'all' | 'processing' | 'shipped' | 'delivered' | 'cancelled';

interface Order {
  id: string;
  orderId: string;
  productName: string;
  productImage: string;
  providerName: string;
  quantity: number;
  totalPrice: number;
  status: OrderStatus;
  orderDate: string;
  trackingNumber?: string;
  estimatedDelivery?: string;
}

const mockOrders: Order[] = [
  {
    id: '1',
    orderId: 'ORD-2024-001',
    productName: 'Hayward Super Pump VS 700',
    productImage: '/images/products/pump.jpg',
    providerName: 'AquaPro Equipment',
    quantity: 1,
    totalPrice: 849.99,
    status: 'shipped',
    orderDate: '2024-12-10',
    trackingNumber: 'TRK-9876543210',
    estimatedDelivery: '2024-12-18'
  },
  {
    id: '2',
    orderId: 'ORD-2024-002',
    productName: 'Pentair Clean & Clear Plus Filter',
    productImage: '/images/products/filter.jpg',
    providerName: 'Pool Essentials Co.',
    quantity: 1,
    totalPrice: 529.00,
    status: 'processing',
    orderDate: '2024-12-14',
    estimatedDelivery: '2024-12-22'
  },
  {
    id: '3',
    orderId: 'ORD-2024-003',
    productName: 'Zodiac Nature2 Mineral Sanitizer',
    productImage: '/images/products/sanitizer.jpg',
    providerName: 'SwimClear Supplies',
    quantity: 3,
    totalPrice: 134.97,
    status: 'delivered',
    orderDate: '2024-11-28',
    trackingNumber: 'TRK-1234567890'
  },
  {
    id: '4',
    orderId: 'ORD-2024-004',
    productName: 'Polaris P39 Robotic Cleaner',
    productImage: '/images/products/cleaner.jpg',
    providerName: 'AquaPro Equipment',
    quantity: 1,
    totalPrice: 1299.00,
    status: 'delivered',
    orderDate: '2024-11-15',
    trackingNumber: 'TRK-5678901234'
  },
  {
    id: '5',
    orderId: 'ORD-2024-005',
    productName: 'Hayward AquaRite Salt System',
    productImage: '/images/products/salt-system.jpg',
    providerName: 'Pool Essentials Co.',
    quantity: 1,
    totalPrice: 1149.00,
    status: 'cancelled',
    orderDate: '2024-12-01'
  },
  {
    id: '6',
    orderId: 'ORD-2024-006',
    productName: 'Pentair IntelliBrite LED Light',
    productImage: '/images/products/light.jpg',
    providerName: 'SwimClear Supplies',
    quantity: 2,
    totalPrice: 599.98,
    status: 'processing',
    orderDate: '2024-12-15',
    estimatedDelivery: '2024-12-24'
  }
];

export default function MyOrdersPage() {
  const t = useTranslations('orders');

  const [activeTab, setActiveTab] = useState<TabType>('all');

  const tabs: { id: TabType; labelKey: string }[] = [
    { id: 'all', labelKey: 'tabs.all' },
    { id: 'processing', labelKey: 'tabs.processing' },
    { id: 'shipped', labelKey: 'tabs.shipped' },
    { id: 'delivered', labelKey: 'tabs.delivered' },
    { id: 'cancelled', labelKey: 'tabs.cancelled' }
  ];

  const filteredOrders = activeTab === 'all'
    ? mockOrders
    : mockOrders.filter(order => order.status === activeTab);

  const getStatusBadgeClass = (status: OrderStatus) => {
    switch (status) {
      case 'processing': return 'bg-yellow-50 text-yellow-700';
      case 'shipped': return 'bg-blue-50 text-blue-700';
      case 'delivered': return 'bg-green-50 text-green-700';
      case 'cancelled': return 'bg-red-50 text-red-700';
    }
  };

  const getStatusIcon = (status: OrderStatus) => {
    switch (status) {
      case 'processing': return <Package className="w-3.5 h-3.5" />;
      case 'shipped': return <Truck className="w-3.5 h-3.5" />;
      case 'delivered': return <Package className="w-3.5 h-3.5" />;
      case 'cancelled': return <Package className="w-3.5 h-3.5" />;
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

        {/* Tabs */}
        <div className="bg-white border border-slate-200 rounded-xl">
          <div className="border-b border-slate-200">
            <div className="flex gap-8 px-6 overflow-x-auto">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`py-4 font-medium border-b-2 transition-colors text-sm whitespace-nowrap ${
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
            {filteredOrders.length > 0 ? (
              <div className="space-y-3">
                {filteredOrders.map((order, index) => (
                  <motion.div
                    key={order.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="border border-slate-200 rounded-xl p-5 hover:border-slate-300 hover:shadow-sm transition-all"
                  >
                    <div className="flex flex-col md:flex-row gap-5">
                      {/* Product Image Placeholder */}
                      <div className="flex-shrink-0">
                        <div className="w-20 h-20 bg-slate-100 rounded-xl flex items-center justify-center">
                          <Package className="w-8 h-8 text-slate-400" />
                        </div>
                      </div>

                      {/* Order Info */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between mb-3">
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 mb-1">
                              <h3 className="text-lg font-semibold text-slate-900">
                                {order.productName}
                              </h3>
                            </div>
                            <div className="flex items-center gap-1.5 text-sm text-slate-500 mb-2">
                              <Store className="w-3.5 h-3.5" />
                              <span>{order.providerName}</span>
                            </div>
                            <div className="flex items-center gap-3 flex-wrap">
                              <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-medium ${getStatusBadgeClass(order.status)}`}>
                                {getStatusIcon(order.status)}
                                {t(`status.${order.status}`)}
                              </span>
                              <span className="text-xs text-slate-400">
                                {t('orderId')}: {order.orderId}
                              </span>
                            </div>
                          </div>
                          <div className="text-right ml-4">
                            <p className="text-xl font-semibold text-slate-900">
                              &euro;{order.totalPrice.toFixed(2)}
                            </p>
                            <p className="text-xs text-slate-500">
                              {t('qty')}: {order.quantity}
                            </p>
                          </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-2 mb-4">
                          <div className="flex items-center gap-2 text-xs text-slate-500">
                            <Calendar className="w-3.5 h-3.5" />
                            <span>{t('orderedOn')}: {order.orderDate}</span>
                          </div>
                          {order.trackingNumber && (
                            <div className="flex items-center gap-2 text-xs text-slate-500">
                              <Truck className="w-3.5 h-3.5" />
                              <span>{t('tracking')}: {order.trackingNumber}</span>
                            </div>
                          )}
                          {order.estimatedDelivery && (
                            <div className="flex items-center gap-2 text-xs text-slate-500">
                              <MapPin className="w-3.5 h-3.5" />
                              <span>{t('estimatedDelivery')}: {order.estimatedDelivery}</span>
                            </div>
                          )}
                        </div>

                        {/* Action Buttons */}
                        <div className="flex flex-wrap gap-2">
                          {(order.status === 'shipped' || order.status === 'processing') && (
                            <button className="px-3 py-1.5 bg-slate-900 text-white rounded-lg text-xs font-medium hover:bg-slate-800 transition-all flex items-center gap-1">
                              <Eye className="w-3.5 h-3.5" />
                              {t('trackOrder')}
                            </button>
                          )}
                          <button className="px-3 py-1.5 border border-slate-200 rounded-lg text-xs font-medium text-slate-700 hover:bg-slate-50 transition-all flex items-center gap-1">
                            <MessageCircle className="w-3.5 h-3.5" />
                            {t('contactProvider')}
                          </button>
                          {order.status === 'delivered' && (
                            <button className="px-3 py-1.5 border border-slate-200 rounded-lg text-xs font-medium text-slate-700 hover:bg-slate-50 transition-all flex items-center gap-1">
                              <RotateCcw className="w-3.5 h-3.5" />
                              {t('reorder')}
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            ) : (
              <div className="text-center py-16">
                <ShoppingBag className="w-12 h-12 text-slate-200 mx-auto mb-3" />
                <h3 className="text-lg font-semibold text-slate-900 mb-2">{t('empty.title')}</h3>
                <p className="text-sm text-slate-500 mb-4">
                  {t('empty.description')}
                </p>
                <Link href="/marketplace">
                  <button className="px-5 py-2.5 bg-slate-900 text-white rounded-lg text-sm font-medium hover:bg-slate-800 transition-all">
                    {t('empty.browseMarketplace')}
                  </button>
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
