// Re-export shim — single source of truth is @shared/

// Types
export type { EquipmentCategory, MarketplaceProduct } from '@shared/types';

// Data & Functions
export { equipmentCategories } from '@shared/data/marketplace';
export { mockMarketplaceProducts as mockProducts } from '@shared/data/marketplace';
export {
  getFeaturedProducts,
  getBestSellers,
  getNewArrivals,
  getOnSaleProducts,
  getProductsByCategory,
  getProductsByTags,
  searchProducts,
  getRelatedProducts
} from '@shared/data/marketplace';
