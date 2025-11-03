/**
 * CompanySelection component for displaying and managing company selection
 * Renders all available companies as cards with a Compare button
 */

import { CompanyCard } from './CompanyCard';
import { useComparison } from '../../context/ComparisonContext';
import { loadCompanies } from '../../utils/dataLoader';
import { validateCompany } from '../../utils/dataValidation';
import type { Company } from '../../types/data';

interface CompanySelectionProps {
  /** Callback when Compare button is clicked and selection is valid */
  onCompare?: () => void;
}

export function CompanySelection({ onCompare }: CompanySelectionProps) {
  const {
    selectedCompanies,
    isSelectionValid,
    getSelectionError,
    setViewMode,
  } = useComparison();

  // Load all companies
  const companies = loadCompanies();

  // Validate and normalize company data
  const validatedCompanies = companies.map(validateCompany);

  const handleCompare = () => {
    if (isSelectionValid() && onCompare) {
      // Set default view mode to category breakdown
      setViewMode('category-breakdown');
      onCompare();
    }
  };

  const isValid = isSelectionValid();
  const errorMessage = getSelectionError();
  const selectedCount = selectedCompanies.length;

  if (validatedCompanies.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500">No companies available for comparison.</p>
      </div>
    );
  }

  return (
    <div className="w-full">
      <div className="mb-6 text-center">
        <h2 className="text-2xl font-bold text-white mb-2">
          Select Companies to Compare
        </h2>
        <p className="text-gray-300">
          Choose 2-3 companies to compare their biomarker test panels side by side.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 mb-6 md:mb-8">
        {validatedCompanies.map((company: Company) => (
          <CompanyCard key={company.id} company={company} />
        ))}
      </div>

      {/* Compare Button and Selection Status */}
      <div className="mt-8 p-6 bg-black/20 backdrop-blur-sm rounded-lg border border-purple-500/30">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex-1">
            <p className="text-sm font-medium text-gray-300 mb-1">
              Selection Status
            </p>
            {isValid ? (
              <p className="text-sm text-gray-300">
                ✓ {selectedCount} {selectedCount === 1 ? 'company' : 'companies'}{' '}
                selected. Ready to compare!
              </p>
            ) : (
              <p className="text-sm text-amber-400">
                {errorMessage ||
                  `Please select ${2 - selectedCount} more ${2 - selectedCount === 1 ? 'company' : 'companies'}`}
              </p>
            )}
          </div>

          <button
            type="button"
            onClick={handleCompare}
            disabled={!isValid}
            className={`
              px-6 py-3 rounded-lg font-semibold text-white
              transition-all duration-200 focus-ring
              ${
                isValid
                  ? 'bg-purple-600 hover:bg-purple-700 shadow-lg shadow-purple-500/50 hover:shadow-purple-500/70'
                  : 'bg-gray-700 cursor-not-allowed opacity-50'
              }
            `}
            aria-disabled={!isValid}
            aria-label={
              isValid
                ? `Compare ${selectedCount} selected companies`
                : 'Compare button disabled - select at least 2 companies'
            }
          >
            Compare Companies
          </button>
        </div>
      </div>
    </div>
  );
}

