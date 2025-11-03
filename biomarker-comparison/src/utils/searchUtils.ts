/**
 * Search utilities for fuzzy matching biomarker names
 */

import type { Biomarker } from '../types/data';

/**
 * Common abbreviations and variations for biomarkers
 */
const biomarkerAbbreviations: Record<string, string[]> = {
  'hba1c': ['hemoglobin a1c', 'a1c', 'glycated hemoglobin'],
  'vitamin d': ['vit d', 'vitd', '25-oh vitamin d', '25ohd', 'cholecalciferol'],
  'vitamin b12': ['vit b12', 'vitb12', 'b12', 'cobalamin'],
  'ldl cholesterol': ['ldl', 'low-density lipoprotein'],
  'hdl cholesterol': ['hdl', 'high-density lipoprotein'],
  'tsh': ['thyroid stimulating hormone'],
  'crp': ['c-reactive protein', 'c reactive protein'],
  'alt': ['alanine aminotransferase', 'sgot'],
  'creatinine': ['creat'],
};

/**
 * Normalize a string for comparison (lowercase, remove special chars, trim)
 */
function normalizeString(str: string): string {
  return str
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, '')
    .trim()
    .replace(/\s+/g, ' ');
}

/**
 * Check if query matches biomarker name with fuzzy matching
 */
function fuzzyMatch(biomarkerName: string, query: string): boolean {
  const normalizedQuery = normalizeString(query);
  const normalizedName = normalizeString(biomarkerName);

  // Exact match (after normalization)
  if (normalizedName.includes(normalizedQuery)) {
    return true;
  }

  // Check word-by-word partial matching
  const queryWords = normalizedQuery.split(/\s+/);
  const nameWords = normalizedName.split(/\s+/);

  // All query words should match somewhere in the name
  const allWordsMatch = queryWords.every((queryWord) =>
    nameWords.some((nameWord) => nameWord.startsWith(queryWord) || nameWord.includes(queryWord))
  );

  if (allWordsMatch) {
    return true;
  }

  // Check abbreviations
  const lowerName = biomarkerName.toLowerCase();
  const lowerQuery = query.toLowerCase();

  // Check if query matches any known abbreviation
  for (const [fullName, abbreviations] of Object.entries(biomarkerAbbreviations)) {
    if (lowerName.includes(fullName) || lowerName === fullName) {
      if (
        abbreviations.some((abbr) => abbr === lowerQuery || lowerQuery.includes(abbr))
      ) {
        return true;
      }
    }
  }

  // Check if biomarker name matches query as abbreviation
  for (const [fullName, abbreviations] of Object.entries(biomarkerAbbreviations)) {
    if (abbreviations.some((abbr) => abbr === lowerQuery)) {
      if (lowerName.includes(fullName) || lowerName === fullName) {
        return true;
      }
    }
  }

  // Partial character matching (for typos/variations)
  // Allow up to 30% character difference for short queries
  if (normalizedQuery.length <= 10) {
    const similarity = calculateSimilarity(normalizedName, normalizedQuery);
    if (similarity >= 0.7) {
      return true;
    }
  }

  return false;
}

/**
 * Calculate string similarity using Levenshtein-like approach
 * Returns a value between 0 and 1 (1 = exact match)
 */
function calculateSimilarity(str1: string, str2: string): number {
  const longer = str1.length > str2.length ? str1 : str2;
  const shorter = str1.length > str2.length ? str2 : str1;

  if (longer.length === 0) {
    return 1.0;
  }

  // Simple similarity: count matching characters in order
  let matches = 0;
  let shorterIndex = 0;

  for (let i = 0; i < longer.length && shorterIndex < shorter.length; i++) {
    if (longer[i] === shorter[shorterIndex]) {
      matches++;
      shorterIndex++;
    }
  }

  return matches / longer.length;
}

/**
 * Search biomarkers using fuzzy matching
 * @param biomarkers - Array of biomarkers to search
 * @param query - Search query string
 * @returns Array of matching biomarkers
 */
export function searchBiomarkers(biomarkers: Biomarker[], query: string): Biomarker[] {
  if (!query || query.trim().length === 0) {
    return biomarkers;
  }

  const trimmedQuery = query.trim();

  return biomarkers.filter((biomarker) => {
    // Search by name
    if (fuzzyMatch(biomarker.name, trimmedQuery)) {
      return true;
    }

    // Search by category name
    if (fuzzyMatch(biomarker.category.replace(/-/g, ' '), trimmedQuery)) {
      return true;
    }

    // Search in short description
    if (biomarker.shortDescription) {
      const normalizedDesc = normalizeString(biomarker.shortDescription);
      const normalizedQuery = normalizeString(trimmedQuery);
      if (normalizedDesc.includes(normalizedQuery)) {
        return true;
      }
    }

    return false;
  });
}

/**
 * Check if a biomarker matches the search query
 * @param biomarker - Biomarker to check
 * @param query - Search query string
 * @returns true if biomarker matches the query
 */
export function matchesSearch(biomarker: Biomarker, query: string): boolean {
  if (!query || query.trim().length === 0) {
    return true;
  }

  return fuzzyMatch(biomarker.name, query.trim());
}

/**
 * Highlight matching text in a string
 * @param text - Text to highlight
 * @param query - Search query
 * @returns Array of text segments with highlight markers
 */
export function highlightMatch(text: string, query: string): Array<{ text: string; highlight: boolean }> {
  if (!query || query.trim().length === 0) {
    return [{ text, highlight: false }];
  }

  const normalizedText = text.toLowerCase();
  const normalizedQuery = normalizeString(query).toLowerCase();

  // Find match position
  const matchIndex = normalizedText.indexOf(normalizedQuery);

  if (matchIndex === -1) {
    return [{ text, highlight: false }];
  }

  const segments: Array<{ text: string; highlight: boolean }> = [];

  // Before match
  if (matchIndex > 0) {
    segments.push({
      text: text.substring(0, matchIndex),
      highlight: false,
    });
  }

  // Match
  segments.push({
    text: text.substring(matchIndex, matchIndex + query.length),
    highlight: true,
  });

  // After match
  if (matchIndex + query.length < text.length) {
    segments.push({
      text: text.substring(matchIndex + query.length),
      highlight: false,
    });
  }

  return segments;
}

