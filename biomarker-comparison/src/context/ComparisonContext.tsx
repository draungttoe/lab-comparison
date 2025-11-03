/**
 * Comparison Context for managing global state
 * Manages selected companies, view mode, and search query
 */

import { createContext, useContext, useState, useCallback } from 'react';
import type { ReactNode } from 'react';
import type { ViewMode, ComparisonState } from '../types/data';
import { validateCompanySelection } from '../utils/dataValidation';

interface ComparisonContextType extends ComparisonState {
  /** Toggle company selection */
  toggleCompany: (companyId: string) => void;
  /** Select a company (adds if not selected, removes if selected) */
  selectCompany: (companyId: string) => boolean;
  /** Deselect a company */
  deselectCompany: (companyId: string) => void;
  /** Clear all selected companies */
  clearSelection: () => void;
  /** Set the view mode */
  setViewMode: (mode: ViewMode) => void;
  /** Set the search query */
  setSearchQuery: (query: string) => void;
  /** Check if company selection is valid (min 2, max 3) */
  isSelectionValid: () => boolean;
  /** Get validation error message if selection is invalid */
  getSelectionError: () => string | undefined;
}

const ComparisonContext = createContext<ComparisonContextType | undefined>(undefined);

interface ComparisonProviderProps {
  children: ReactNode;
  /** Initial selected companies */
  initialCompanies?: string[];
  /** Initial view mode */
  initialViewMode?: ViewMode;
  /** Initial search query */
  initialSearchQuery?: string;
}

export function ComparisonProvider({
  children,
  initialCompanies = [],
  initialViewMode = 'category-breakdown',
  initialSearchQuery = '',
}: ComparisonProviderProps) {
  const [selectedCompanies, setSelectedCompanies] = useState<string[]>(initialCompanies);
  const [viewMode, setViewMode] = useState<ViewMode>(initialViewMode);
  const [searchQuery, setSearchQuery] = useState<string>(initialSearchQuery);

  /**
   * Toggle company selection
   * Adds company if not selected, removes if selected
   * Enforces min 2, max 3 companies
   */
  const toggleCompany = useCallback((companyId: string) => {
    setSelectedCompanies((prev) => {
      const isSelected = prev.includes(companyId);

      if (isSelected) {
        // Deselecting: ensure we don't go below minimum of 2
        const newSelection = prev.filter((id) => id !== companyId);
        const validation = validateCompanySelection(newSelection);

        if (validation.isValid || newSelection.length === 0) {
          return newSelection;
        }
        // If removing would leave less than 2, don't remove
        return prev;
      } else {
        // Selecting: ensure we don't exceed maximum of 3
        if (prev.length >= 3) {
          return prev;
        }
        return [...prev, companyId];
      }
    });
  }, []);

  /**
   * Select a company
   * Returns true if selection was successful, false otherwise
   */
  const selectCompany = useCallback(
    (companyId: string): boolean => {
      let success = false;
      setSelectedCompanies((prev) => {
        // Don't add if already selected
        if (prev.includes(companyId)) {
          return prev;
        }

        // Don't add if already at maximum
        if (prev.length >= 3) {
          return prev;
        }

        success = true;
        return [...prev, companyId];
      });
      return success;
    },
    []
  );

  /**
   * Deselect a company
   */
  const deselectCompany = useCallback((companyId: string) => {
    setSelectedCompanies((prev) => {
      const newSelection = prev.filter((id) => id !== companyId);
      const validation = validateCompanySelection(newSelection);

      // Allow deselection if valid or if going to empty (for reset)
      if (validation.isValid || newSelection.length === 0) {
        return newSelection;
      }

      // Otherwise keep previous selection
      return prev;
    });
  }, []);

  /**
   * Clear all selected companies
   */
  const clearSelection = useCallback(() => {
    setSelectedCompanies([]);
  }, []);

  /**
   * Check if current company selection is valid
   */
  const isSelectionValid = useCallback((): boolean => {
    return validateCompanySelection(selectedCompanies).isValid;
  }, [selectedCompanies]);

  /**
   * Get validation error message if selection is invalid
   */
  const getSelectionError = useCallback((): string | undefined => {
    const validation = validateCompanySelection(selectedCompanies);
    return validation.error;
  }, [selectedCompanies]);

  const value: ComparisonContextType = {
    selectedCompanies,
    viewMode,
    searchQuery,
    toggleCompany,
    selectCompany,
    deselectCompany,
    clearSelection,
    setViewMode,
    setSearchQuery,
    isSelectionValid,
    getSelectionError,
  };

  return (
    <ComparisonContext.Provider value={value}>{children}</ComparisonContext.Provider>
  );
}

/**
 * Hook to access comparison context
 * @throws Error if used outside ComparisonProvider
 */
export function useComparison(): ComparisonContextType {
  const context = useContext(ComparisonContext);

  if (context === undefined) {
    throw new Error('useComparison must be used within a ComparisonProvider');
  }

  return context;
}

