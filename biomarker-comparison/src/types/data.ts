/**
 * Type definitions for the Biomarker Comparison Platform data structures
 */

/**
 * Health category identifiers
 */
export type CategoryId =
  | 'heart-vascular-health'
  | 'liver-health'
  | 'kidney-health'
  | 'metabolic-health'
  | 'hormones'
  | 'vitamins-minerals'
  | 'immune-function'
  | 'thyroid-function'
  | 'inflammation-markers'
  | 'blood-health'
  | 'bone-health'
  | 'digestive-health'
  | 'cancer-screening'
  | 'other-advanced';

/**
 * Company information
 */
export interface Company {
  /** Unique identifier for the company (e.g., "function-health") */
  id: string;
  /** Display name of the company (e.g., "Function Health") */
  name: string;
  /** URL to company logo image */
  logo: string;
  /** Pricing information (e.g., "$499/year") */
  pricing: string;
  /** Sample collection method (e.g., "Blood draw at Quest", "At-home finger prick") */
  collectionMethod: string;
  /** Turnaround time for results (e.g., "7-10 days") */
  turnaroundTime: string;
  /** URL to company website */
  website: string;
  /** Array of biomarker IDs that this company tests */
  biomarkers: string[];
  /** Total number of biomarkers tested (can be calculated from biomarkers array) */
  totalBiomarkers?: number;
}

/**
 * Company with optional fields for error handling
 * Used when data might be incomplete or missing
 */
export interface CompanyWithOptionalFields extends Omit<Company, 'logo' | 'pricing' | 'collectionMethod' | 'turnaroundTime' | 'website'> {
  logo?: string;
  pricing?: string;
  collectionMethod?: string;
  turnaroundTime?: string;
  website?: string;
}

/**
 * Biomarker information
 */
export interface Biomarker {
  /** Unique identifier for the biomarker (e.g., "hba1c") */
  id: string;
  /** Display name of the biomarker (e.g., "HbA1c") */
  name: string;
  /** Category ID this biomarker belongs to */
  category: CategoryId;
  /** Brief 1-2 sentence description for tooltip hover */
  shortDescription: string;
  /** Detailed description for expanded tooltip */
  fullDescription: string;
  /** Normal/optimal range information (optional) */
  normalRange?: string;
  /** What abnormal results might indicate (optional) */
  abnormalIndications?: string;
  /** Related health conditions (optional) */
  relatedConditions?: string[];
}

/**
 * Biomarker with optional fields for error handling
 */
export interface BiomarkerWithOptionalFields extends Omit<Biomarker, 'shortDescription' | 'fullDescription'> {
  shortDescription?: string;
  fullDescription?: string;
}

/**
 * Health category definition
 */
export interface Category {
  /** Unique identifier for the category */
  id: CategoryId;
  /** Display name of the category */
  name: string;
  /** Description of what biomarkers are in this category */
  description: string;
  /** Icon identifier or URL (optional) */
  icon?: string;
  /** Display order for sorting categories */
  order?: number;
}

/**
 * Complete data structure containing all companies, biomarkers, and categories
 */
export interface BiomarkerData {
  /** Array of all companies */
  companies: Company[];
  /** Array of all biomarkers */
  biomarkers: Biomarker[];
  /** Array of all categories */
  categories: Category[];
}

/**
 * Comparison view mode types
 */
export type ViewMode = 'category-breakdown' | 'table' | 'venn-diagram';

/**
 * Selected company IDs (minimum 2, maximum 3)
 */
export type SelectedCompanyIds = [string, string] | [string, string, string];

/**
 * Helper type for company selection state
 */
export interface ComparisonState {
  /** Currently selected company IDs */
  selectedCompanies: string[];
  /** Current view mode */
  viewMode: ViewMode;
  /** Current search query */
  searchQuery: string;
}

