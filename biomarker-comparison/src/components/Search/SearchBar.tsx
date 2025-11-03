/**
 * SearchBar component
 * Search input with real-time filtering and clear button
 */

import { useComparison } from '../../context/ComparisonContext';

export function SearchBar() {
  const { searchQuery, setSearchQuery } = useComparison();

  const handleClear = () => {
    setSearchQuery('');
  };

  return (
    <div className="relative w-full max-w-2xl">
      <div className="relative flex items-center">
        {/* Search Icon */}
        <div className="absolute left-3 pointer-events-none">
          <svg
            className="w-5 h-5 text-gray-400"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
          </svg>
        </div>

        {/* Input Field */}
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search biomarkers (e.g., 'HbA1c', 'vitamin D', 'LDL')..."
          className="
            w-full pl-10 pr-10 py-3
            border border-purple-400/30 rounded-lg
            bg-black/20 backdrop-blur-sm
            focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500/50
            text-white placeholder-gray-400
            transition-all duration-200
          "
          aria-label="Search biomarkers"
        />

        {/* Clear Button */}
          {searchQuery.length > 0 && (
          <button
            type="button"
            onClick={handleClear}
            className="absolute right-3 p-2 text-gray-400 hover:text-gray-600 active:text-gray-700 transition-colors focus-ring rounded min-w-[44px] min-h-[44px] flex items-center justify-center"
            aria-label="Clear search"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path d="M6 18L18 6M6 6l12 12"></path>
            </svg>
          </button>
        )}
      </div>

      {/* Search hint */}
      {searchQuery.length === 0 && (
        <p className="mt-2 text-xs text-gray-400">
          Try searching for biomarker names, abbreviations, or categories
        </p>
      )}
    </div>
  );
}

