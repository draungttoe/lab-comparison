/**
 * Data validation utility for validating data structure and providing fallbacks for missing fields
 */

import type {
  Company,
  CompanyWithOptionalFields,
  Biomarker,
  BiomarkerWithOptionalFields,
  Category,
  BiomarkerData,
} from '../types/data';

/**
 * Default fallback values for missing data
 */
export const FALLBACK_VALUES = {
  LOGO: 'https://via.placeholder.com/150x75?text=Logo+Unavailable',
  PRICING: 'Pricing: Not available',
  COLLECTION_METHOD: 'Collection method: Not available',
  TURNAROUND_TIME: 'Turnaround time: Not available',
  WEBSITE: '#',
  SHORT_DESCRIPTION: 'Information coming soon',
  FULL_DESCRIPTION: 'Detailed information is not currently available for this biomarker.',
  NORMAL_RANGE: 'Normal range: Not available',
  ABNORMAL_INDICATIONS: 'Information not available',
  CATEGORY_DESCRIPTION: 'Category description not available',
} as const;

/**
 * Validates if a value is a non-empty string
 */
function isValidString(value: unknown): value is string {
  return typeof value === 'string' && value.trim().length > 0;
}

/**
 * Validates and normalizes a company object, providing fallbacks for missing fields
 * @param company - Company object that may have missing optional fields
 * @returns Validated Company object with fallbacks applied
 */
export function validateCompany(company: CompanyWithOptionalFields | Company): Company {
  const validated: Company = {
    id: isValidString(company.id) ? company.id : 'unknown',
    name: isValidString(company.name) ? company.name : 'Unknown Company',
    logo: isValidString(company.logo) ? company.logo : FALLBACK_VALUES.LOGO,
    pricing: isValidString(company.pricing) ? company.pricing : FALLBACK_VALUES.PRICING,
    collectionMethod: isValidString(company.collectionMethod)
      ? company.collectionMethod
      : FALLBACK_VALUES.COLLECTION_METHOD,
    turnaroundTime: isValidString(company.turnaroundTime)
      ? company.turnaroundTime
      : FALLBACK_VALUES.TURNAROUND_TIME,
    website: isValidString(company.website) ? company.website : FALLBACK_VALUES.WEBSITE,
    biomarkers: Array.isArray(company.biomarkers) ? company.biomarkers : [],
    totalBiomarkers:
      company.totalBiomarkers !== undefined
        ? company.totalBiomarkers
        : (Array.isArray(company.biomarkers) ? company.biomarkers.length : 0),
  };

  return validated;
}

/**
 * Validates and normalizes a biomarker object, providing fallbacks for missing fields
 * @param biomarker - Biomarker object that may have missing optional fields
 * @returns Validated Biomarker object with fallbacks applied
 */
export function validateBiomarker(
  biomarker: BiomarkerWithOptionalFields | Biomarker
): Biomarker {
  const validated: Biomarker = {
    id: isValidString(biomarker.id) ? biomarker.id : 'unknown',
    name: isValidString(biomarker.name) ? biomarker.name : 'Unknown Biomarker',
    category: isValidString(biomarker.category) ? (biomarker.category as any) : 'other-advanced',
    shortDescription: isValidString(biomarker.shortDescription)
      ? biomarker.shortDescription
      : FALLBACK_VALUES.SHORT_DESCRIPTION,
    fullDescription: isValidString(biomarker.fullDescription)
      ? biomarker.fullDescription
      : FALLBACK_VALUES.FULL_DESCRIPTION,
    normalRange: biomarker.normalRange !== undefined ? biomarker.normalRange : undefined,
    abnormalIndications:
      biomarker.abnormalIndications !== undefined
        ? biomarker.abnormalIndications
        : undefined,
    relatedConditions: Array.isArray(biomarker.relatedConditions)
      ? biomarker.relatedConditions
      : undefined,
  };

  return validated;
}

/**
 * Validates and normalizes a category object, providing fallbacks for missing fields
 * @param category - Category object that may have missing optional fields
 * @returns Validated Category object with fallbacks applied
 */
export function validateCategory(category: Partial<Category>): Category {
  const validated: Category = {
    id: isValidString(category.id) ? (category.id as any) : 'other-advanced',
    name: isValidString(category.name) ? category.name : 'Unknown Category',
    description: isValidString(category.description)
      ? category.description
      : FALLBACK_VALUES.CATEGORY_DESCRIPTION,
    icon: category.icon !== undefined ? category.icon : undefined,
    order: typeof category.order === 'number' ? category.order : 999,
  };

  return validated;
}

/**
 * Validates and normalizes complete biomarker data structure
 * @param data - BiomarkerData object that may have incomplete data
 * @returns Validated BiomarkerData object with all fallbacks applied
 */
export function validateBiomarkerData(data: Partial<BiomarkerData>): BiomarkerData {
  const validated: BiomarkerData = {
    companies: Array.isArray(data.companies)
      ? data.companies.map(validateCompany)
      : [],
    biomarkers: Array.isArray(data.biomarkers)
      ? data.biomarkers.map(validateBiomarker)
      : [],
    categories: Array.isArray(data.categories)
      ? data.categories.map(validateCategory)
      : [],
  };

  return validated;
}

/**
 * Safely gets a company field value, returning a fallback if missing
 * @param company - Company object
 * @param field - Field name to retrieve
 * @returns Field value or appropriate fallback
 */
export function getCompanyField(
  company: Company | CompanyWithOptionalFields,
  field: 'logo' | 'pricing' | 'collectionMethod' | 'turnaroundTime' | 'website'
): string {
  const value = company[field];
  if (isValidString(value)) {
    return value;
  }

  switch (field) {
    case 'logo':
      return FALLBACK_VALUES.LOGO;
    case 'pricing':
      return FALLBACK_VALUES.PRICING;
    case 'collectionMethod':
      return FALLBACK_VALUES.COLLECTION_METHOD;
    case 'turnaroundTime':
      return FALLBACK_VALUES.TURNAROUND_TIME;
    case 'website':
      return FALLBACK_VALUES.WEBSITE;
    default:
      return 'Not available';
  }
}

/**
 * Safely gets a biomarker description, returning a fallback if missing
 * @param biomarker - Biomarker object
 * @param type - Type of description ('short' or 'full')
 * @returns Description text or fallback message
 */
export function getBiomarkerDescription(
  biomarker: Biomarker | BiomarkerWithOptionalFields,
  type: 'short' | 'full'
): string {
  if (type === 'short') {
    return isValidString(biomarker.shortDescription)
      ? biomarker.shortDescription
      : FALLBACK_VALUES.SHORT_DESCRIPTION;
  }

  return isValidString(biomarker.fullDescription)
    ? biomarker.fullDescription
    : FALLBACK_VALUES.FULL_DESCRIPTION;
}

/**
 * Checks if a URL is valid and safe to use
 * @param url - URL string to validate
 * @returns true if URL is valid, false otherwise
 */
export function isValidUrl(url: string | undefined): boolean {
  if (!url || !isValidString(url)) {
    return false;
  }

  try {
    const urlObj = new URL(url);
    return urlObj.protocol === 'http:' || urlObj.protocol === 'https:';
  } catch {
    return false;
  }
}

/**
 * Safely formats company information for display, handling missing data
 * @param company - Company object
 * @returns Formatted company information object with fallbacks
 */
export function formatCompanyInfo(company: Company | CompanyWithOptionalFields) {
  return {
    name: isValidString(company.name) ? company.name : 'Unknown Company',
    logo: getCompanyField(company, 'logo'),
    pricing: getCompanyField(company, 'pricing'),
    collectionMethod: getCompanyField(company, 'collectionMethod'),
    turnaroundTime: getCompanyField(company, 'turnaroundTime'),
    website: getCompanyField(company, 'website'),
    websiteUrl: isValidUrl(company.website) ? company.website : FALLBACK_VALUES.WEBSITE,
    totalBiomarkers:
      company.totalBiomarkers !== undefined
        ? company.totalBiomarkers
        : (Array.isArray(company.biomarkers) ? company.biomarkers.length : 0),
  };
}

/**
 * Validates company selection (minimum 2, maximum 3 companies)
 * @param selectedCompanyIds - Array of selected company IDs
 * @returns Object with isValid boolean and error message if invalid
 */
export function validateCompanySelection(selectedCompanyIds: string[]): {
  isValid: boolean;
  error?: string;
} {
  if (selectedCompanyIds.length < 2) {
    return {
      isValid: false,
      error: 'Please select at least 2 companies to compare',
    };
  }

  if (selectedCompanyIds.length > 3) {
    return {
      isValid: false,
      error: 'You can compare a maximum of 3 companies at a time',
    };
  }

  return { isValid: true };
}

