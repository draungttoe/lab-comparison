/**
 * ViewToggle component for switching between comparison view modes
 */

import { useComparison } from '../../context/ComparisonContext';
import type { ViewMode } from '../../types/data';

const viewModes: Array<{ id: ViewMode; label: string; icon: string }> = [
  {
    id: 'category-breakdown',
    label: 'Category Breakdown',
    icon: '📊',
  },
  {
    id: 'table',
    label: 'Table View',
    icon: '📋',
  },
  {
    id: 'venn-diagram',
    label: 'Venn Diagram',
    icon: '🔵',
  },
];

export function ViewToggle() {
  const { viewMode, setViewMode } = useComparison();

  return (
    <div className="flex flex-wrap gap-2 p-4 bg-white rounded-lg shadow-sm border border-gray-200">
      <span className="text-sm font-medium text-gray-700 self-center mr-2">
        View:
      </span>
      {viewModes.map((mode) => (
        <button
          key={mode.id}
          type="button"
          onClick={() => setViewMode(mode.id)}
          className={`
            px-4 py-2.5 rounded-lg font-medium text-sm transition-all duration-200
            focus-ring min-h-[44px] min-w-[120px] md:min-w-auto
            ${
              viewMode === mode.id
                ? 'bg-blue-600 text-white shadow-md hover:bg-blue-700'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200 active:bg-gray-300'
            }
          `}
          aria-pressed={viewMode === mode.id}
          aria-label={`Switch to ${mode.label} view`}
        >
          <span className="mr-2" aria-hidden="true">
            {mode.icon}
          </span>
          {mode.label}
        </button>
      ))}
    </div>
  );
}

