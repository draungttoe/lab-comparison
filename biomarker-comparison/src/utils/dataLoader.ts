/**
 * Data loader utility for loading and parsing JSON data files
 */

import type { BiomarkerData, Company, Biomarker, Category } from '../types/data';
import companiesData from '../data/companies.json';
import biomarkersData from '../data/biomarkers.json';
import categoriesData from '../data/categories.json';

/**
 * Loads all biomarker comparison data from JSON files
 * @returns Promise that resolves to BiomarkerData object
 */
export async function loadBiomarkerData(): Promise<BiomarkerData> {
  try {
    // In a real application, these might be async imports or fetch calls
    // For now, we're importing JSON files directly
    const companies = companiesData.companies as Company[];
    const biomarkers = biomarkersData.biomarkers as Biomarker[];
    const categories = categoriesData.categories as Category[];

    return {
      companies,
      biomarkers,
      categories,
    };
  } catch (error) {
    console.error('Error loading biomarker data:', error);
    throw new Error('Failed to load biomarker data');
  }
}

/**
 * Synchronously loads all biomarker comparison data from JSON files
 * Useful for initial app load or when data is already available
 * @returns BiomarkerData object
 */
export function loadBiomarkerDataSync(): BiomarkerData {
  try {
    const companies = companiesData.companies as Company[];
    const biomarkers = biomarkersData.biomarkers as Biomarker[];
    const categories = categoriesData.categories as Category[];

    return {
      companies,
      biomarkers,
      categories,
    };
  } catch (error) {
    console.error('Error loading biomarker data:', error);
    throw new Error('Failed to load biomarker data');
  }
}

/**
 * Loads only company data
 * @returns Array of Company objects
 */
export function loadCompanies(): Company[] {
  try {
    return companiesData.companies as Company[];
  } catch (error) {
    console.error('Error loading companies data:', error);
    throw new Error('Failed to load companies data');
  }
}

/**
 * Loads only biomarker data
 * @returns Array of Biomarker objects
 */
export function loadBiomarkers(): Biomarker[] {
  try {
    return biomarkersData.biomarkers as Biomarker[];
  } catch (error) {
    console.error('Error loading biomarkers data:', error);
    throw new Error('Failed to load biomarkers data');
  }
}

/**
 * Loads only category data
 * @returns Array of Category objects
 */
export function loadCategories(): Category[] {
  try {
    return categoriesData.categories as Category[];
  } catch (error) {
    console.error('Error loading categories data:', error);
    throw new Error('Failed to load categories data');
  }
}

/**
 * Gets a company by ID
 * @param companyId - The ID of the company to retrieve
 * @returns Company object or undefined if not found
 */
export function getCompanyById(companyId: string): Company | undefined {
  const companies = loadCompanies();
  return companies.find((company) => company.id === companyId);
}

/**
 * Gets a biomarker by ID
 * @param biomarkerId - The ID of the biomarker to retrieve
 * @returns Biomarker object or undefined if not found
 */
export function getBiomarkerById(biomarkerId: string): Biomarker | undefined {
  const biomarkers = loadBiomarkers();
  return biomarkers.find((biomarker) => biomarker.id === biomarkerId);
}

/**
 * Gets a category by ID
 * @param categoryId - The ID of the category to retrieve
 * @returns Category object or undefined if not found
 */
export function getCategoryById(categoryId: string): Category | undefined {
  const categories = loadCategories();
  return categories.find((category) => category.id === categoryId);
}

/**
 * Gets all biomarkers for a specific category
 * @param categoryId - The ID of the category
 * @returns Array of Biomarker objects in that category
 */
export function getBiomarkersByCategory(categoryId: string): Biomarker[] {
  const biomarkers = loadBiomarkers();
  return biomarkers.filter((biomarker) => biomarker.category === categoryId);
}

/**
 * Gets all biomarkers tested by a specific company
 * @param companyId - The ID of the company
 * @returns Array of Biomarker objects tested by that company
 */
export function getBiomarkersByCompany(companyId: string): Biomarker[] {
  const company = getCompanyById(companyId);
  if (!company) {
    return [];
  }

  const biomarkers = loadBiomarkers();
  return biomarkers.filter((biomarker) => company.biomarkers.includes(biomarker.id));
}

