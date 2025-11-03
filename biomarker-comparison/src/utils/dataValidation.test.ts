/**
 * Unit tests for data validation utilities
 */

import { describe, it, expect } from 'vitest';
import {
  validateCompany,
  validateBiomarker,
  validateCategory,
  validateBiomarkerData,
  getCompanyField,
  getBiomarkerDescription,
  isValidUrl,
  formatCompanyInfo,
  validateCompanySelection,
  FALLBACK_VALUES,
} from './dataValidation';
import type { Company, Biomarker, Category, BiomarkerData } from '../types/data';

describe('dataValidation', () => {
  describe('FALLBACK_VALUES', () => {
    it('should have all required fallback values defined', () => {
      expect(FALLBACK_VALUES.LOGO).toBeDefined();
      expect(FALLBACK_VALUES.PRICING).toBeDefined();
      expect(FALLBACK_VALUES.COLLECTION_METHOD).toBeDefined();
      expect(FALLBACK_VALUES.TURNAROUND_TIME).toBeDefined();
      expect(FALLBACK_VALUES.SHORT_DESCRIPTION).toBeDefined();
      expect(FALLBACK_VALUES.FULL_DESCRIPTION).toBeDefined();
    });
  });

  describe('validateCompany', () => {
    it('should validate a complete company object', () => {
      const company: Company = {
        id: 'test-company',
        name: 'Test Company',
        logo: 'https://example.com/logo.png',
        pricing: '$100/year',
        collectionMethod: 'Blood draw',
        turnaroundTime: '5-7 days',
        website: 'https://example.com',
        biomarkers: ['biomarker1', 'biomarker2'],
      };

      const validated = validateCompany(company);

      expect(validated.id).toBe('test-company');
      expect(validated.name).toBe('Test Company');
      expect(validated.logo).toBe('https://example.com/logo.png');
    });

    it('should apply fallbacks for missing optional fields', () => {
      const incompleteCompany = {
        id: 'test-company',
        name: 'Test Company',
        biomarkers: [],
      };

      const validated = validateCompany(incompleteCompany);

      expect(validated.logo).toBe(FALLBACK_VALUES.LOGO);
      expect(validated.pricing).toBe(FALLBACK_VALUES.PRICING);
      expect(validated.collectionMethod).toBe(FALLBACK_VALUES.COLLECTION_METHOD);
      expect(validated.turnaroundTime).toBe(FALLBACK_VALUES.TURNAROUND_TIME);
      expect(validated.website).toBe(FALLBACK_VALUES.WEBSITE);
    });

    it('should handle empty strings as missing values', () => {
      const companyWithEmptyFields = {
        id: 'test-company',
        name: 'Test Company',
        logo: '',
        pricing: '',
        collectionMethod: '',
        turnaroundTime: '',
        website: '',
        biomarkers: [],
      };

      const validated = validateCompany(companyWithEmptyFields);

      expect(validated.logo).toBe(FALLBACK_VALUES.LOGO);
      expect(validated.pricing).toBe(FALLBACK_VALUES.PRICING);
    });

    it('should calculate totalBiomarkers from biomarkers array if not provided', () => {
      const company = {
        id: 'test-company',
        name: 'Test Company',
        biomarkers: ['b1', 'b2', 'b3'],
      };

      const validated = validateCompany(company);

      expect(validated.totalBiomarkers).toBe(3);
    });
  });

  describe('validateBiomarker', () => {
    it('should validate a complete biomarker object', () => {
      const biomarker: Biomarker = {
        id: 'test-biomarker',
        name: 'Test Biomarker',
        category: 'metabolic-health',
        shortDescription: 'Short description',
        fullDescription: 'Full description',
        normalRange: 'Normal range',
        abnormalIndications: 'Abnormal indications',
        relatedConditions: ['Condition 1'],
      };

      const validated = validateBiomarker(biomarker);

      expect(validated.id).toBe('test-biomarker');
      expect(validated.name).toBe('Test Biomarker');
      expect(validated.shortDescription).toBe('Short description');
    });

    it('should apply fallbacks for missing description fields', () => {
      const incompleteBiomarker = {
        id: 'test-biomarker',
        name: 'Test Biomarker',
        category: 'metabolic-health' as const,
      };

      const validated = validateBiomarker(incompleteBiomarker);

      expect(validated.shortDescription).toBe(FALLBACK_VALUES.SHORT_DESCRIPTION);
      expect(validated.fullDescription).toBe(FALLBACK_VALUES.FULL_DESCRIPTION);
    });

    it('should handle optional fields correctly', () => {
      const biomarkerWithoutOptionals = {
        id: 'test-biomarker',
        name: 'Test Biomarker',
        category: 'metabolic-health' as const,
        shortDescription: 'Short',
        fullDescription: 'Full',
      };

      const validated = validateBiomarker(biomarkerWithoutOptionals);

      expect(validated.normalRange).toBeUndefined();
      expect(validated.abnormalIndications).toBeUndefined();
    });
  });

  describe('validateCategory', () => {
    it('should validate a complete category object', () => {
      const category: Category = {
        id: 'metabolic-health',
        name: 'Metabolic Health',
        description: 'Category description',
        icon: 'icon-name',
        order: 1,
      };

      const validated = validateCategory(category);

      expect(validated.id).toBe('metabolic-health');
      expect(validated.name).toBe('Metabolic Health');
    });

    it('should apply fallbacks for missing fields', () => {
      const incompleteCategory = {
        id: 'test-category' as any,
      };

      const validated = validateCategory(incompleteCategory);

      expect(validated.name).toBe('Unknown Category');
      expect(validated.description).toBe(FALLBACK_VALUES.CATEGORY_DESCRIPTION);
      expect(validated.order).toBe(999);
    });
  });

  describe('validateBiomarkerData', () => {
    it('should validate complete biomarker data', () => {
      const data: BiomarkerData = {
        companies: [],
        biomarkers: [],
        categories: [],
      };

      const validated = validateBiomarkerData(data);

      expect(validated.companies).toEqual([]);
      expect(validated.biomarkers).toEqual([]);
      expect(validated.categories).toEqual([]);
    });

    it('should handle missing arrays', () => {
      const incompleteData = {};

      const validated = validateBiomarkerData(incompleteData);

      expect(Array.isArray(validated.companies)).toBe(true);
      expect(Array.isArray(validated.biomarkers)).toBe(true);
      expect(Array.isArray(validated.categories)).toBe(true);
    });
  });

  describe('getCompanyField', () => {
    it('should return field value when present', () => {
      const company: Company = {
        id: 'test',
        name: 'Test',
        logo: 'https://example.com/logo.png',
        pricing: '$100/year',
        collectionMethod: 'Blood draw',
        turnaroundTime: '5 days',
        website: 'https://example.com',
        biomarkers: [],
      };

      expect(getCompanyField(company, 'logo')).toBe('https://example.com/logo.png');
      expect(getCompanyField(company, 'pricing')).toBe('$100/year');
    });

    it('should return fallback when field is missing', () => {
      const company = {
        id: 'test',
        name: 'Test',
        biomarkers: [],
      };

      expect(getCompanyField(company, 'logo')).toBe(FALLBACK_VALUES.LOGO);
      expect(getCompanyField(company, 'pricing')).toBe(FALLBACK_VALUES.PRICING);
    });
  });

  describe('getBiomarkerDescription', () => {
    it('should return short description when available', () => {
      const biomarker: Biomarker = {
        id: 'test',
        name: 'Test',
        category: 'metabolic-health',
        shortDescription: 'Short desc',
        fullDescription: 'Full desc',
      };

      expect(getBiomarkerDescription(biomarker, 'short')).toBe('Short desc');
    });

    it('should return full description when available', () => {
      const biomarker: Biomarker = {
        id: 'test',
        name: 'Test',
        category: 'metabolic-health',
        shortDescription: 'Short desc',
        fullDescription: 'Full desc',
      };

      expect(getBiomarkerDescription(biomarker, 'full')).toBe('Full desc');
    });

    it('should return fallback when description is missing', () => {
      const biomarker = {
        id: 'test',
        name: 'Test',
        category: 'metabolic-health' as const,
      };

      expect(getBiomarkerDescription(biomarker, 'short')).toBe(
        FALLBACK_VALUES.SHORT_DESCRIPTION
      );
      expect(getBiomarkerDescription(biomarker, 'full')).toBe(
        FALLBACK_VALUES.FULL_DESCRIPTION
      );
    });
  });

  describe('isValidUrl', () => {
    it('should return true for valid HTTP URLs', () => {
      expect(isValidUrl('http://example.com')).toBe(true);
      expect(isValidUrl('https://example.com')).toBe(true);
    });

    it('should return false for invalid URLs', () => {
      expect(isValidUrl('not-a-url')).toBe(false);
      expect(isValidUrl('')).toBe(false);
      expect(isValidUrl(undefined)).toBe(false);
    });

    it('should return false for non-HTTP protocols', () => {
      expect(isValidUrl('ftp://example.com')).toBe(false);
      expect(isValidUrl('javascript:alert(1)')).toBe(false);
    });
  });

  describe('formatCompanyInfo', () => {
    it('should format complete company information', () => {
      const company: Company = {
        id: 'test',
        name: 'Test Company',
        logo: 'https://example.com/logo.png',
        pricing: '$100/year',
        collectionMethod: 'Blood draw',
        turnaroundTime: '5 days',
        website: 'https://example.com',
        biomarkers: ['b1', 'b2'],
      };

      const formatted = formatCompanyInfo(company);

      expect(formatted.name).toBe('Test Company');
      expect(formatted.logo).toBe('https://example.com/logo.png');
      expect(formatted.totalBiomarkers).toBe(2);
    });

    it('should use fallbacks for missing fields', () => {
      const company = {
        id: 'test',
        name: 'Test Company',
        biomarkers: [],
      };

      const formatted = formatCompanyInfo(company);

      expect(formatted.pricing).toBe(FALLBACK_VALUES.PRICING);
      expect(formatted.websiteUrl).toBe(FALLBACK_VALUES.WEBSITE);
    });
  });

  describe('validateCompanySelection', () => {
    it('should validate selection of 2 companies', () => {
      const result = validateCompanySelection(['company1', 'company2']);

      expect(result.isValid).toBe(true);
      expect(result.error).toBeUndefined();
    });

    it('should validate selection of 3 companies', () => {
      const result = validateCompanySelection(['company1', 'company2', 'company3']);

      expect(result.isValid).toBe(true);
      expect(result.error).toBeUndefined();
    });

    it('should reject selection of less than 2 companies', () => {
      const result = validateCompanySelection(['company1']);

      expect(result.isValid).toBe(false);
      expect(result.error).toContain('at least 2 companies');
    });

    it('should reject selection of more than 3 companies', () => {
      const result = validateCompanySelection(['c1', 'c2', 'c3', 'c4']);

      expect(result.isValid).toBe(false);
      expect(result.error).toContain('maximum of 3 companies');
    });

    it('should reject empty selection', () => {
      const result = validateCompanySelection([]);

      expect(result.isValid).toBe(false);
      expect(result.error).toContain('at least 2 companies');
    });
  });
});

