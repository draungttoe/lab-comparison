/**
 * Unit tests for data loader utilities
 */

import { describe, it, expect } from 'vitest';
import {
  loadBiomarkerData,
  loadBiomarkerDataSync,
  loadCompanies,
  loadBiomarkers,
  loadCategories,
  getCompanyById,
  getBiomarkerById,
  getCategoryById,
  getBiomarkersByCategory,
  getBiomarkersByCompany,
} from './dataLoader';

describe('dataLoader', () => {
  describe('loadBiomarkerData', () => {
    it('should load all biomarker data asynchronously', async () => {
      const data = await loadBiomarkerData();

      expect(data).toHaveProperty('companies');
      expect(data).toHaveProperty('biomarkers');
      expect(data).toHaveProperty('categories');
      expect(Array.isArray(data.companies)).toBe(true);
      expect(Array.isArray(data.biomarkers)).toBe(true);
      expect(Array.isArray(data.categories)).toBe(true);
    });

    it('should load at least the initial 3 companies', async () => {
      const data = await loadBiomarkerData();
      expect(data.companies.length).toBeGreaterThanOrEqual(3);
    });

    it('should load at least some biomarkers', async () => {
      const data = await loadBiomarkerData();
      expect(data.biomarkers.length).toBeGreaterThan(0);
    });

    it('should load all 14 categories', async () => {
      const data = await loadBiomarkerData();
      expect(data.categories.length).toBe(14);
    });
  });

  describe('loadBiomarkerDataSync', () => {
    it('should load all biomarker data synchronously', () => {
      const data = loadBiomarkerDataSync();

      expect(data).toHaveProperty('companies');
      expect(data).toHaveProperty('biomarkers');
      expect(data).toHaveProperty('categories');
      expect(Array.isArray(data.companies)).toBe(true);
      expect(Array.isArray(data.biomarkers)).toBe(true);
      expect(Array.isArray(data.categories)).toBe(true);
    });
  });

  describe('loadCompanies', () => {
    it('should load company data', () => {
      const companies = loadCompanies();

      expect(Array.isArray(companies)).toBe(true);
      expect(companies.length).toBeGreaterThanOrEqual(3);

      // Verify company structure
      if (companies.length > 0) {
        const company = companies[0];
        expect(company).toHaveProperty('id');
        expect(company).toHaveProperty('name');
        expect(company).toHaveProperty('biomarkers');
      }
    });
  });

  describe('loadBiomarkers', () => {
    it('should load biomarker data', () => {
      const biomarkers = loadBiomarkers();

      expect(Array.isArray(biomarkers)).toBe(true);
      expect(biomarkers.length).toBeGreaterThan(0);

      // Verify biomarker structure
      if (biomarkers.length > 0) {
        const biomarker = biomarkers[0];
        expect(biomarker).toHaveProperty('id');
        expect(biomarker).toHaveProperty('name');
        expect(biomarker).toHaveProperty('category');
        expect(biomarker).toHaveProperty('shortDescription');
      }
    });
  });

  describe('loadCategories', () => {
    it('should load all 14 categories', () => {
      const categories = loadCategories();

      expect(Array.isArray(categories)).toBe(true);
      expect(categories.length).toBe(14);

      // Verify category structure
      if (categories.length > 0) {
        const category = categories[0];
        expect(category).toHaveProperty('id');
        expect(category).toHaveProperty('name');
        expect(category).toHaveProperty('description');
      }
    });
  });

  describe('getCompanyById', () => {
    it('should return a company when found', () => {
      const company = getCompanyById('function-health');

      expect(company).toBeDefined();
      expect(company?.id).toBe('function-health');
      expect(company?.name).toBe('Function Health');
    });

    it('should return undefined when company not found', () => {
      const company = getCompanyById('non-existent-company');

      expect(company).toBeUndefined();
    });
  });

  describe('getBiomarkerById', () => {
    it('should return a biomarker when found', () => {
      const biomarker = getBiomarkerById('hba1c');

      expect(biomarker).toBeDefined();
      expect(biomarker?.id).toBe('hba1c');
      expect(biomarker?.name).toBe('HbA1c');
    });

    it('should return undefined when biomarker not found', () => {
      const biomarker = getBiomarkerById('non-existent-biomarker');

      expect(biomarker).toBeUndefined();
    });
  });

  describe('getCategoryById', () => {
    it('should return a category when found', () => {
      const category = getCategoryById('metabolic-health');

      expect(category).toBeDefined();
      expect(category?.id).toBe('metabolic-health');
    });

    it('should return undefined when category not found', () => {
      const category = getCategoryById('non-existent-category' as any);

      expect(category).toBeUndefined();
    });
  });

  describe('getBiomarkersByCategory', () => {
    it('should return biomarkers for a specific category', () => {
      const biomarkers = getBiomarkersByCategory('metabolic-health');

      expect(Array.isArray(biomarkers)).toBe(true);
      biomarkers.forEach((biomarker) => {
        expect(biomarker.category).toBe('metabolic-health');
      });
    });

    it('should return empty array for non-existent category', () => {
      const biomarkers = getBiomarkersByCategory('non-existent-category');

      expect(Array.isArray(biomarkers)).toBe(true);
      expect(biomarkers.length).toBe(0);
    });
  });

  describe('getBiomarkersByCompany', () => {
    it('should return biomarkers for a specific company', () => {
      const biomarkers = getBiomarkersByCompany('function-health');

      expect(Array.isArray(biomarkers)).toBe(true);
      // Note: This will be empty until biomarkers are assigned to companies
    });

    it('should return empty array for non-existent company', () => {
      const biomarkers = getBiomarkersByCompany('non-existent-company');

      expect(Array.isArray(biomarkers)).toBe(true);
      expect(biomarkers.length).toBe(0);
    });
  });
});

