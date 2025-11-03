/**
 * TableView component
 * Side-by-side table comparison view
 */

import { useState, useMemo, useEffect } from 'react';
import { useComparison } from '../../context/ComparisonContext';
import {
  loadCategories,
  getCompanyById,
  getBiomarkersByCategory,
} from '../../utils/dataLoader';
import { searchBiomarkers, highlightMatch, matchesSearch } from '../../utils/searchUtils';
import { getCategoryColor } from '../../styles/theme';
import type { Company } from '../../types/data';
import { BiomarkerTooltip } from '../Tooltip/BiomarkerTooltip';

export function TableView() {
  const { selectedCompanies, searchQuery } = useComparison();
  const [expandedCategories, setExpandedCategories] = useState<Set<string>>(new Set());

  const categories = loadCategories();
  const selectedCompaniesData = selectedCompanies
    .map((id) => getCompanyById(id))
    .filter((company): company is Company => company !== undefined);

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

  // Process data for table with search filtering
  const categoryData = useMemo(() => {
    return categories.map((category) => {
      let categoryBiomarkers = getBiomarkersByCategory(category.id);
      
      // Apply search filter if query exists
      if (searchQuery.trim().length > 0) {
        categoryBiomarkers = searchBiomarkers(categoryBiomarkers, searchQuery);
      }
      
      const biomarkerData = categoryBiomarkers.map((biomarker) => {
        const companyIds = selectedCompaniesData
          .filter((company) => company.biomarkers.includes(biomarker.id))
          .map((company) => company.id);

        // Calculate stats per company
        const companyStats = selectedCompaniesData.map((company) => ({
          companyId: company.id,
          testsBiomarker: company.biomarkers.includes(biomarker.id),
          totalInCategory: categoryBiomarkers.filter((b) =>
            company.biomarkers.includes(b.id)
          ).length,
        }));

        return {
          biomarker,
          companyIds,
          companyStats,
        };
      }).filter((item) => item.companyIds.length > 0); // Only show biomarkers tested by at least one company

      return {
        category,
        biomarkers: biomarkerData,
        totalBiomarkers: categoryBiomarkers.length,
      };
    });
  }, [categories, selectedCompaniesData, searchQuery]);

  if (selectedCompanies.length < 2) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500">Please select at least 2 companies to compare.</p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      {/* Header Info */}
      <div className="mb-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
        <p className="text-sm text-blue-800">
          <strong>Comparing {selectedCompanies.length} companies:</strong>{' '}
          {selectedCompaniesData.map((c) => c.name).join(', ')}
        </p>
      </div>

      {/* Table */}
      <table className="min-w-full divide-y divide-gray-200">
        {/* Table Header */}
        <thead className="bg-gray-50 sticky top-0 z-10">
          <tr>
            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Category / Biomarker
            </th>
            {selectedCompaniesData.map((company) => (
              <th
                key={company.id}
                className="px-4 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider border-l border-gray-200"
              >
                {company.name}
              </th>
            ))}
          </tr>
        </thead>

        <tbody className="bg-white divide-y divide-gray-200">
          {categoryData.map(({ category, biomarkers, totalBiomarkers }) => {
            const categoryColor = getCategoryColor(category.id);
            const isExpanded = expandedCategories.has(category.id);

            // Calculate summary stats
            const summaryStats = selectedCompaniesData.map((company) => {
              const testedCount = biomarkers.filter((item) =>
                item.companyIds.includes(company.id)
              ).length;
              return {
                companyId: company.id,
                tested: testedCount,
                total: totalBiomarkers,
              };
            });

            return (
              <>
                {/* Category Header Row */}
                <tr
                  className="bg-gray-50 hover:bg-gray-100 cursor-pointer"
                  onClick={() => toggleCategory(category.id)}
                  style={{ borderLeft: `4px solid ${categoryColor}` }}
                >
                  <td className="px-4 py-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div
                          className="w-3 h-3 rounded-full"
                          style={{ backgroundColor: categoryColor }}
                        ></div>
                        <span className="font-semibold text-gray-900">
                          {category.name}
                        </span>
                      </div>
                      <svg
                        className={`w-4 h-4 text-gray-500 transition-transform ${
                          isExpanded ? 'transform rotate-180' : ''
                        }`}
                        fill="none"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path d="M19 9l-7 7-7-7"></path>
                      </svg>
                    </div>
                  </td>
                  {summaryStats.map((stat) => (
                    <td
                      key={stat.companyId}
                      className="px-4 py-4 text-center border-l border-gray-200"
                    >
                      <span className="text-sm font-medium text-gray-700">
                        {stat.tested}/{stat.total}
                      </span>
                      <p className="text-xs text-gray-500 mt-1">tests</p>
                    </td>
                  ))}
                </tr>

                {/* Biomarker Rows (when expanded) */}
                {isExpanded &&
                  biomarkers.map(({ biomarker, companyIds }) => {
                    const isUnique = companyIds.length === 1;
                    const matches = searchQuery && matchesSearch(biomarker, searchQuery);
                    const nameSegments = searchQuery
                      ? highlightMatch(biomarker.name, searchQuery)
                      : [{ text: biomarker.name, highlight: false }];

                    return (
                      <tr
                        key={biomarker.id}
                        className={`${isUnique ? 'bg-amber-50' : 'hover:bg-gray-50'} ${
                          matches ? 'ring-2 ring-blue-300' : ''
                        }`}
                      >
                        <td className="px-4 py-3 pl-8">
                          <div className="flex items-center gap-2">
                            <BiomarkerTooltip biomarker={biomarker} placement="right">
                              <span className="text-sm font-medium text-gray-900">
                                {nameSegments.map((segment, index) => (
                                  <span
                                    key={index}
                                    className={
                                      segment.highlight ? 'bg-yellow-200 font-semibold' : ''
                                    }
                                  >
                                    {segment.text}
                                  </span>
                                ))}
                              </span>
                            </BiomarkerTooltip>
                            {isUnique && (
                              <span className="px-2 py-0.5 text-xs font-semibold bg-amber-100 text-amber-800 rounded-full">
                                Unique
                              </span>
                            )}
                          </div>
                        </td>
                        {selectedCompaniesData.map((company) => {
                          const isTested = companyIds.includes(company.id);
                          return (
                            <td
                              key={company.id}
                              className="px-4 py-3 text-center border-l border-gray-200"
                            >
                              {isTested ? (
                                <div className="inline-flex items-center justify-center w-6 h-6 bg-green-100 text-green-700 rounded-full">
                                  <svg
                                    className="w-4 h-4"
                                    fill="none"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth="2"
                                    viewBox="0 0 24 24"
                                    stroke="currentColor"
                                  >
                                    <path d="M5 13l4 4L19 7"></path>
                                  </svg>
                                </div>
                              ) : (
                                <div className="inline-flex items-center justify-center w-6 h-6 bg-gray-100 text-gray-400 rounded-full">
                                  <svg
                                    className="w-4 h-4"
                                    fill="none"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth="2"
                                    viewBox="0 0 24 24"
                                    stroke="currentColor"
                                  >
                                    <path d="M6 18L18 6M6 6l12 12"></path>
                                  </svg>
                                </div>
                              )}
                            </td>
                          );
                        })}
                      </tr>
                    );
                  })}
              </>
            );
          })}
        </tbody>
      </table>

      {/* No Results Message */}
      {searchQuery.trim().length > 0 &&
        categoryData.every((cat) => cat.biomarkers.length === 0) && (
          <div className="mt-6 text-center py-12 bg-gray-50 rounded-lg border border-gray-200">
            <p className="text-gray-500 text-lg mb-2">No results found</p>
            <p className="text-sm text-gray-400">
              No biomarkers match your search query "{searchQuery}". Try a different
              search term.
            </p>
          </div>
        )}

      {/* Mobile View Note */}
      <div className="mt-4 p-3 bg-blue-50 rounded-lg border border-blue-200 md:hidden">
        <p className="text-xs text-blue-800">
          💡 Tip: Scroll horizontally to see all companies. On larger screens, this table
          displays side-by-side.
        </p>
      </div>
    </div>
  );
}
