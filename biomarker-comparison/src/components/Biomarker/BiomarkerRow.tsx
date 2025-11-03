/**
 * BiomarkerRow component
 * Displays individual biomarker with company indicators
 */

import type { Biomarker } from '../../types/data';
import { highlightMatch, matchesSearch } from '../../utils/searchUtils';
import { BiomarkerTooltip } from '../Tooltip/BiomarkerTooltip';

interface BiomarkerRowProps {
  /** Biomarker to display */
  biomarker: Biomarker;
  /** Array of company IDs that test this biomarker */
  companyIds: string[];
  /** Array of all selected company IDs for comparison */
  selectedCompanyIds: string[];
  /** Optional: highlight if unique to one company */
  isUnique?: boolean;
  /** Optional: search query for highlighting matches */
  searchQuery?: string;
}

export function BiomarkerRow({
  biomarker,
  companyIds,
  selectedCompanyIds,
  isUnique = false,
  searchQuery = '',
}: BiomarkerRowProps) {
  const nameSegments = searchQuery
    ? highlightMatch(biomarker.name, searchQuery)
    : [{ text: biomarker.name, highlight: false }];

  return (
    <div
      className={`
        flex items-center justify-between p-3 rounded-md border
        transition-colors
        ${
          isUnique
            ? 'bg-amber-50 border-amber-200'
            : 'bg-white border-gray-200 hover:bg-gray-50'
        }
        ${searchQuery && matchesSearch(biomarker, searchQuery) ? 'ring-2 ring-blue-300' : ''}
      `}
    >
      <div className="flex-1">
        <div className="flex items-center gap-2">
          <BiomarkerTooltip biomarker={biomarker} placement="top">
            <span className="font-medium text-gray-900">
              {nameSegments.map((segment, index) => (
                <span
                  key={index}
                  className={segment.highlight ? 'bg-yellow-200 font-semibold' : ''}
                >
                  {segment.text}
                </span>
              ))}
            </span>
          </BiomarkerTooltip>
          {isUnique && (
            <span
              className="px-2 py-0.5 text-xs font-semibold bg-amber-100 text-amber-800 rounded-full"
              title="Unique to one company"
            >
              Unique
            </span>
          )}
        </div>
      </div>

      {/* Company indicators */}
      <div className="flex items-center gap-2 ml-4">
        {selectedCompanyIds.map((companyId) => {
          const isTested = companyIds.includes(companyId);
          return (
            <div
              key={companyId}
              className={`
                w-6 h-6 flex items-center justify-center rounded-full
                ${isTested ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-400'}
              `}
              title={isTested ? `${companyId} tests this` : `${companyId} does not test this`}
            >
              {isTested ? (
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
              ) : (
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
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

