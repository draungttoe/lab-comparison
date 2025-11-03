/**
 * CategorySection component
 * Category headers and summary stats
 */

import { getCategoryColor } from '../../styles/theme';
import type { Category } from '../../types/data';

interface CategorySectionProps {
  /** Category data */
  category: Category;
  /** Number of companies that test biomarkers in this category */
  companiesTesting: number;
  /** Total number of selected companies */
  totalCompanies: number;
  /** Total number of biomarkers in this category */
  totalBiomarkers: number;
  /** Is category expanded */
  isExpanded: boolean;
  /** Toggle expansion handler */
  onToggle: () => void;
}

export function CategorySection({
  category,
  companiesTesting,
  totalCompanies,
  totalBiomarkers,
  isExpanded,
  onToggle,
}: CategorySectionProps) {
  const categoryColor = getCategoryColor(category.id);

  return (
    <div className="border border-gray-200 rounded-lg overflow-hidden mb-4">
      {/* Category Header */}
      <button
        type="button"
        onClick={onToggle}
        className="w-full flex items-center justify-between p-4 md:p-4 bg-gray-50 hover:bg-gray-100 active:bg-gray-200 transition-colors focus-ring min-h-[44px]"
        style={{ borderLeft: `4px solid ${categoryColor}` }}
        aria-expanded={isExpanded}
        aria-controls={`category-${category.id}-content`}
      >
        <div className="flex items-center gap-3 flex-1 text-left">
          <div
            className="w-3 h-3 rounded-full"
            style={{ backgroundColor: categoryColor }}
            aria-hidden="true"
          ></div>
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-gray-900">{category.name}</h3>
            <p className="text-sm text-gray-600 mt-0.5">
              {companiesTesting} of {totalCompanies} companies test this category
              {totalBiomarkers > 0 && ` • ${totalBiomarkers} biomarker${totalBiomarkers !== 1 ? 's' : ''}`}
            </p>
          </div>
        </div>

        {/* Expand/Collapse Icon */}
        <svg
          className={`w-5 h-5 text-gray-500 transition-transform duration-200 ${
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
      </button>
    </div>
  );
}

