// Re-export shim — single source of truth is @shared/

// Types
export type { RoleType, BookingStatus, EstimateStatus, EstimateType } from '@shared/types';
export type { Provider, Service, Project, Product, Review } from '@shared/types';
export type { Estimate, EstimateProduct, QuoteRequest, ProviderQuote } from '@shared/types';
export type { SubscriptionPlan, UserSubscription, PaymentMethod, Message, Conversation } from '@shared/types';
export type { BookingCustomer as Booking } from '@shared/types';
export type { CustomerTransaction as Transaction } from '@shared/types';

// Data
export { mockProviders } from '@shared/data';
export { mockCustomerBookings as mockBookings } from '@shared/data';
export { mockEstimates, mockQuoteRequests } from '@shared/data';
export { mockNotifications } from '@shared/data';
export { subscriptionPlans, mockUserSubscription, mockPaymentMethods } from '@shared/data';
export { mockCustomerTransactions as mockTransactions } from '@shared/data';
export { mockConversations } from '@shared/data';
export { mockCustomerFAQs as mockFAQs } from '@shared/data';
