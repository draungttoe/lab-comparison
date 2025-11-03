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

export function ComparisonViewContainer() {
  const { viewMode, selectedCompanies } = useComparison();

  // Show placeholder if no companies selected
  if (selectedCompanies.length < 2) {
    return (
      <div className="bg-white rounded-lg shadow-md p-8 text-center">
        <p className="text-gray-600">
          Please select at least 2 companies to view comparisons.
        </p>
      </div>
    );
  }

  return (
    <div className="w-full space-y-6">
      {/* Search Bar */}
      <div className="flex justify-center">
        <SearchBar />
      </div>

      {/* View Toggle */}
      <ViewToggle />

      {/* Render appropriate view based on viewMode */}
      <div className="bg-white rounded-lg shadow-md p-6">
        {viewMode === 'category-breakdown' && <CategoryBreakdownView />}
        {viewMode === 'table' && <TableView />}
        {viewMode === 'venn-diagram' && <VennDiagramView />}
      </div>
    </div>
  );
}

