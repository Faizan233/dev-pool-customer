// Re-export shim — single source of truth is @shared/

// Types
export type { ConfigOption, PoolConfiguration } from '@shared/types';

// Data & Functions
export {
  locationOptions,
  poolModels,
  floorTypes,
  linerColors,
  borderTypes,
  borderColors,
  pavingTypes,
  pavingColors,
  lightingOptions,
  equipmentOptions,
  defaultConfiguration,
  stepLabels,
  calculateBasePrice,
  calculateTotalPrice,
  getEstimateRange
} from '@shared/data/configurator';
