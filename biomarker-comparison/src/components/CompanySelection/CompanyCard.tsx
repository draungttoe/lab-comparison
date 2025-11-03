/**
 * CompanyCard component for displaying individual company information
 * with selection state and visual feedback
 */

import { useComparison } from '../../context/ComparisonContext';
import type { Company } from '../../types/data';
import { formatCompanyInfo } from '../../utils/dataValidation';
import { validateUrl } from '../../utils/errorHandling';

interface CompanyCardProps {
  /** Company data to display */
  company: Company;
  /** Optional click handler (if not provided, uses context toggle) */
  onClick?: (companyId: string) => void;
}

export function CompanyCard({ company, onClick }: CompanyCardProps) {
  const { selectedCompanies, toggleCompany } = useComparison();
  const isSelected = selectedCompanies.includes(company.id);

  const handleClick = () => {
    if (onClick) {
      onClick(company.id);
    } else {
      toggleCompany(company.id);
    }
  };

  // Format company info with fallbacks for missing data
  const companyInfo = formatCompanyInfo(company);
  const totalBiomarkers = companyInfo.totalBiomarkers || 0;

  return (
    <button
      type="button"
      onClick={handleClick}
      className={`
        relative w-full max-w-sm p-6 rounded-lg border-2 transition-all duration-200
        text-left focus-ring backdrop-blur-sm
        ${
          isSelected
            ? 'border-purple-500 bg-purple-500/20 shadow-lg shadow-purple-500/50 hover:bg-purple-500/30'
            : 'border-purple-400/30 bg-black/20 hover:border-purple-400/50 hover:shadow-md hover:shadow-purple-500/30'
        }
      `}
      aria-pressed={isSelected}
      aria-label={`${isSelected ? 'Deselect' : 'Select'} ${company.name} for comparison`}
    >
      {/* Selection Indicator */}
      <div className="absolute top-4 right-4">
        {isSelected ? (
          <div className="flex items-center justify-center w-6 h-6 bg-blue-500 rounded-full">
            <svg
              className="w-4 h-4 text-white"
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
          <div className="w-6 h-6 border-2 border-gray-300 rounded-full"></div>
        )}
      </div>

      {/* Company Logo */}
      <div className="mb-4">
        <img
          src={companyInfo.logo}
          alt={`${companyInfo.name} logo`}
          className="h-12 object-contain"
          onError={(e) => {
            // Fallback to placeholder if logo fails to load
            (e.target as HTMLImageElement).src =
              'https://via.placeholder.com/150x75?text=Logo';
          }}
        />
      </div>

      {/* Company Name */}
      <h3 className="text-xl font-semibold text-white mb-2">{companyInfo.name}</h3>

      {/* Company Information */}
      <div className="space-y-2 text-sm text-gray-300">
        {/* Total Biomarkers */}
        <div className="flex items-center gap-2">
          <svg
            className="w-4 h-4 text-gray-400"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
          </svg>
          <span>
            <strong>{totalBiomarkers}</strong> biomarkers tested
          </span>
        </div>

        {/* Pricing */}
        <div className="flex items-center gap-2">
          <svg
            className="w-4 h-4 text-gray-400"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
          </svg>
          <span>{companyInfo.pricing}</span>
        </div>

        {/* Collection Method */}
        <div className="flex items-center gap-2">
          <svg
            className="w-4 h-4 text-gray-400"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"></path>
          </svg>
          <span>{companyInfo.collectionMethod}</span>
        </div>

        {/* Turnaround Time */}
        <div className="flex items-center gap-2">
          <svg
            className="w-4 h-4 text-gray-400"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
          </svg>
          <span>{companyInfo.turnaroundTime}</span>
        </div>
      </div>

      {/* Selected Badge */}
      {isSelected && (
        <div className="mt-4 pt-4 border-t border-purple-400/20">
          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-purple-500/30 text-white">
            Selected for comparison
          </span>
        </div>
      )}

      {/* Website Link */}
      {company.website && validateUrl(company.website) && (
        <div className="mt-4 pt-4 border-t border-purple-400/20">
          <a
            href={validateUrl(company.website) || undefined}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => {
              e.stopPropagation(); // Prevent card selection when clicking link
            }}
            className="inline-flex items-center gap-2 text-sm text-white hover:text-gray-200 font-medium"
          >
            <svg
              className="w-4 h-4"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"></path>
            </svg>
            Visit Website
          </a>
        </div>
      )}
    </button>
  );
}

