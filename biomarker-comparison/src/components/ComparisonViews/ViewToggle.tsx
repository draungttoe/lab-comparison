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
    <div className="flex flex-wrap gap-2 p-4 bg-black/20 backdrop-blur-sm rounded-lg shadow-lg border border-purple-500/30">
      <span className="text-sm font-medium text-gray-300 self-center mr-2">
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
                ? 'bg-purple-600 text-white shadow-lg shadow-purple-500/50 hover:bg-purple-700'
                : 'bg-black/30 text-gray-300 hover:bg-black/40 active:bg-black/50 border border-purple-400/20'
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

