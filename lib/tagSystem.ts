// Re-export shim — single source of truth is @shared/

// Types
export type { SystemTag, ProductRecommendation, TagSelection } from '@shared/types';

// Data & Functions
export {
  SYSTEM_TAGS,
  ISSUE_TO_TAG_MAP,
  getTagsByCategory,
  getTagById,
  issuesToTags,
  calculateRelevanceScore,
  getRecommendationReason,
  getRecommendedProductsForIssues,
  createEmptyTagSelection,
  flattenTagSelection
} from '@shared/data/tags';
