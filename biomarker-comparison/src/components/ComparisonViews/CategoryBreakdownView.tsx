/**
 * CategoryBreakdownView component
 * Accordion-style expandable categories showing biomarkers per category
 */

import { useState, useMemo, useEffect } from 'react';
import { useComparison } from '../../context/ComparisonContext';
import {
  loadCategories,
  getCompanyById,
  getBiomarkersByCategory,
} from '../../utils/dataLoader';
import { searchBiomarkers } from '../../utils/searchUtils';
import { CategorySection } from '../Biomarker/CategorySection';
import { BiomarkerRow } from '../Biomarker/BiomarkerRow';
import type { Biomarker, Company } from '../../types/data';

export function CategoryBreakdownView() {
  const { selectedCompanies, searchQuery } = useComparison();
  const [expandedCategories, setExpandedCategories] = useState<Set<string>>(new Set());

  // Load data
  const categories = loadCategories();
  const selectedCompaniesData = selectedCompanies
    .map((id) => getCompanyById(id))
    .filter((company): company is Company => company !== undefined);

  // Toggle category expansion
  const toggleCategory = (categoryId: string) => {
    setExpandedCategories((prev) => {
      const next = new Set(prev);
      if (next.has(categoryId)) {
        next.delete(categoryId);
      } else {
        next.add(categoryId);
      }
      return next;
    });
  };

  // Auto-expand categories containing search matches
  useEffect(() => {
    if (searchQuery.trim().length > 0) {
      const categoriesWithMatches = new Set<string>();
      
      categories.forEach((category) => {
        const categoryBiomarkers = getBiomarkersByCategory(category.id);
        const matchingBiomarkers = searchBiomarkers(categoryBiomarkers, searchQuery);
        
        if (matchingBiomarkers.length > 0) {
          categoriesWithMatches.add(category.id);
        }
      });
      
      setExpandedCategories(categoriesWithMatches);
    }
  }, [searchQuery, categories]);

  // Process biomarkers by category with search filtering
  const biomarkersByCategory = useMemo(() => {
    const map = new Map<string, {
      biomarker: Biomarker;
      companyIds: string[];
    }[]>();

    categories.forEach((category) => {
      let categoryBiomarkers = getBiomarkersByCategory(category.id);
      
      // Apply search filter if query exists
      if (searchQuery.trim().length > 0) {
        categoryBiomarkers = searchBiomarkers(categoryBiomarkers, searchQuery);
      }
      
      const biomarkerData = categoryBiomarkers.map((biomarker) => {
        // Find which selected companies test this biomarker
        const companyIds = selectedCompaniesData
          .filter((company) => company.biomarkers.includes(biomarker.id))
          .map((company) => company.id);

        return {
          biomarker,
          companyIds,
        };
      });

      if (biomarkerData.length > 0) {
        map.set(category.id, biomarkerData);
      }
    });

    return map;
  }, [categories, selectedCompaniesData, searchQuery]);

  if (selectedCompanies.length < 2) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500">Please select at least 2 companies to compare.</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Header Info */}
      <div className="mb-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
        <p className="text-sm text-blue-800">
          <strong>Comparing {selectedCompanies.length} companies:</strong>{' '}
          {selectedCompaniesData.map((c) => c.name).join(', ')}
        </p>
      </div>

      {/* No Results Message */}
      {searchQuery.trim().length > 0 &&
        Array.from(biomarkersByCategory.values()).every(
          (data) => data.length === 0
        ) && (
          <div className="text-center py-12 bg-gray-50 rounded-lg border border-gray-200">
            <p className="text-gray-500 text-lg mb-2">No results found</p>
            <p className="text-sm text-gray-400">
              No biomarkers match your search query "{searchQuery}". Try a different
              search term.
            </p>
          </div>
        )}

      {/* Categories */}
      {categories.map((category) => {
        const categoryData = biomarkersByCategory.get(category.id) || [];
        const totalBiomarkers = categoryData.length;
        const companiesTesting = new Set(
          categoryData.flatMap((item) => item.companyIds)
        ).size;
        const isExpanded = expandedCategories.has(category.id);

        return (
          <div key={category.id}>
            <CategorySection
              category={category}
              companiesTesting={companiesTesting}
              totalCompanies={selectedCompanies.length}
              totalBiomarkers={totalBiomarkers}
              isExpanded={isExpanded}
              onToggle={() => toggleCategory(category.id)}
            />

            {/* Expanded Content */}
            {isExpanded && (
              <div
                id={`category-${category.id}-content`}
                className="px-4 pb-4 space-y-2 transition-all duration-300 ease-in-out"
                style={{
                  animation: 'fadeIn 0.3s ease-in-out',
                }}
              >
                {totalBiomarkers === 0 ? (
                  <p className="text-sm text-gray-500 italic py-4">
                    No biomarkers in this category for the selected companies.
                  </p>
                ) : (
                  <>
                    {/* Company headers */}
                    <div className="flex items-center justify-between mb-3 pb-2 border-b border-gray-200">
                      <span className="text-sm font-medium text-gray-700">
                        Biomarker
                      </span>
                      <div className="flex items-center gap-2">
                        {selectedCompaniesData.map((company) => (
                          <div
                            key={company.id}
                            className="text-xs text-gray-600 text-center"
                            style={{ minWidth: '24px' }}
                            title={company.name}
                          >
                            {company.name.charAt(0)}
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Biomarker rows */}
                    {categoryData.map(({ biomarker, companyIds }) => {
                      // Check if unique (only one company tests it)
                      const isUnique = companyIds.length === 1;

                      return (
                        <BiomarkerRow
                          key={biomarker.id}
                          biomarker={biomarker}
                          companyIds={companyIds}
                          selectedCompanyIds={selectedCompanies}
                          isUnique={isUnique}
                          searchQuery={searchQuery}
                        />
                      );
                    })}
                  </>
                )}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
