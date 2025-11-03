/**
 * ComparisonViewContainer component
 * Manages view state and renders the appropriate comparison view
 */

import { ViewToggle } from './ViewToggle';
import { SearchBar } from '../Search/SearchBar';
import { useComparison } from '../../context/ComparisonContext';
import { CategoryBreakdownView } from './CategoryBreakdownView';
import { TableView } from './TableView';
import { VennDiagramView } from './VennDiagramView';
import { getCompanyById } from '../../utils/dataLoader';
import type { Company } from '../../types/data';

export function ComparisonViewContainer() {
  const { viewMode, selectedCompanies } = useComparison();

  // Show placeholder if no companies selected
  if (selectedCompanies.length < 2) {
    return (
      <div className="bg-black/20 backdrop-blur-sm rounded-lg shadow-lg border border-purple-500/30 p-8 text-center">
        <p className="text-gray-300">
          Please select at least 2 companies to view comparisons.
        </p>
      </div>
    );
  }

  // Get company data for logos
  const selectedCompaniesData = selectedCompanies
    .map((id) => getCompanyById(id))
    .filter((company): company is Company => company !== undefined);

  return (
    <div className="w-full space-y-6">
      {/* Company Logos */}
      <div className="mb-4 flex items-center justify-center gap-6 flex-wrap">
        {selectedCompaniesData.map((company) => (
          <div
            key={company.id}
            className="flex flex-col items-center gap-2 bg-black/20 backdrop-blur-sm rounded-lg p-4 border border-purple-500/30"
          >
            <img
              src={company.logo || 'https://via.placeholder.com/100x50?text=Logo'}
              alt={`${company.name} logo`}
              className="h-12 md:h-16 object-contain max-w-[120px]"
              onError={(e) => {
                (e.target as HTMLImageElement).src =
                  'https://via.placeholder.com/100x50?text=Logo';
              }}
            />
            <span className="text-xs text-gray-300 font-medium">{company.name}</span>
          </div>
        ))}
      </div>

      {/* Search Bar */}
      <div className="flex justify-center">
        <SearchBar />
      </div>

      {/* View Toggle */}
      <ViewToggle />

      {/* Render appropriate view based on viewMode */}
      <div className="bg-black/20 backdrop-blur-sm rounded-lg shadow-lg border border-purple-500/30 p-6">
        {viewMode === 'category-breakdown' && <CategoryBreakdownView />}
        {viewMode === 'table' && <TableView />}
        {viewMode === 'venn-diagram' && <VennDiagramView />}
      </div>
    </div>
  );
}

