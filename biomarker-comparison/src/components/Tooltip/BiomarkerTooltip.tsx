/**
 * BiomarkerTooltip component
 * Educational tooltips with tiered information disclosure
 */

import { useState, useRef, useEffect } from 'react';
import type { Biomarker } from '../../types/data';
import { getBiomarkerDescription } from '../../utils/dataValidation';
import { FALLBACK_VALUES } from '../../utils/dataValidation';

interface BiomarkerTooltipProps {
  /** Biomarker to display tooltip for */
  biomarker: Biomarker;
  /** Children element that triggers the tooltip */
  children: React.ReactNode;
  /** Optional: custom placement */
  placement?: 'top' | 'bottom' | 'left' | 'right';
}

export function BiomarkerTooltip({
  biomarker,
  children,
  placement = 'top',
}: BiomarkerTooltipProps) {
  const [showBrief, setShowBrief] = useState(false);
  const [showExpanded, setShowExpanded] = useState(false);
  const tooltipRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLDivElement>(null);

  // Handle click outside to close expanded tooltip
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        tooltipRef.current &&
        !tooltipRef.current.contains(event.target as Node) &&
        triggerRef.current &&
        !triggerRef.current.contains(event.target as Node)
      ) {
        setShowExpanded(false);
        setShowBrief(false);
      }
    };

    if (showExpanded) {
      document.addEventListener('mousedown', handleClickOutside);
      return () => document.removeEventListener('mousedown', handleClickOutside);
    }
  }, [showExpanded]);

  // Get tooltip content
  const shortDescription = getBiomarkerDescription(biomarker, 'short');
  const fullDescription = getBiomarkerDescription(biomarker, 'full');

  const handleMouseEnter = () => {
    if (!showExpanded) {
      setShowBrief(true);
    }
  };

  const handleMouseLeave = () => {
    if (!showExpanded) {
      setShowBrief(false);
    }
  };

  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    setShowExpanded(true);
    setShowBrief(false);
  };

  // Calculate tooltip position - ensure it doesn't overflow viewport
  const getTooltipClasses = () => {
    const base = 'absolute z-50 pointer-events-none';
    // Use max-width constraints to prevent overflow
    const widthConstraint = 'max-w-[calc(100vw-2rem)]';
    switch (placement) {
      case 'top':
        return `${base} bottom-full left-1/2 transform -translate-x-1/2 mb-2 ${widthConstraint}`;
      case 'bottom':
        return `${base} top-full left-1/2 transform -translate-x-1/2 mt-2 ${widthConstraint}`;
      case 'left':
        return `${base} right-full top-1/2 transform -translate-y-1/2 mr-2 ${widthConstraint}`;
      case 'right':
        return `${base} left-full top-1/2 transform -translate-y-1/2 ml-2 ${widthConstraint}`;
      default:
        return `${base} bottom-full left-1/2 transform -translate-x-1/2 mb-2 ${widthConstraint}`;
    }
  };

  return (
    <>
      {/* Trigger Element */}
      <div
        ref={triggerRef}
        className="inline-flex items-center gap-1 cursor-help relative"
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        onClick={handleClick}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            handleClick(e as any);
          }
        }}
        aria-label={`Learn more about ${biomarker.name}`}
      >
        {children}
        {/* Info Icon */}
        <svg
          className="w-4 h-4 text-blue-500 hover:text-blue-600 transition-colors"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
          viewBox="0 0 24 24"
          stroke="currentColor"
          aria-hidden="true"
        >
          <path d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
        </svg>
      </div>

      {/* Brief Tooltip (hover) */}
      {showBrief && !showExpanded && (
        <div
          ref={tooltipRef}
          className={`${getTooltipClasses()}`}
          style={{ pointerEvents: 'auto', width: '16rem' }}
        >
          <div className="bg-gray-900 text-white text-sm rounded-lg shadow-lg px-3 py-2">
            <p className="break-words">{shortDescription}</p>
            <button
              onClick={(e) => {
                e.stopPropagation();
                handleClick(e as any);
              }}
              className="mt-2 text-blue-300 hover:text-blue-100 text-xs font-medium underline"
            >
              Learn More →
            </button>
          </div>
          {/* Tooltip Arrow */}
          <div
            className={`absolute left-1/2 transform -translate-x-1/2 w-0 h-0 border-4 border-transparent ${
              placement === 'top'
                ? 'border-t-gray-900 top-full'
                : placement === 'bottom'
                  ? 'border-b-gray-900 bottom-full'
                  : placement === 'left'
                    ? 'border-l-gray-900 left-full'
                    : 'border-r-gray-900 right-full'
            }`}
          ></div>
        </div>
      )}

      {/* Expanded Tooltip (click/modal) */}
      {showExpanded && (
        <>
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-black bg-opacity-20 z-40"
            onClick={() => {
              setShowExpanded(false);
              setShowBrief(false);
            }}
          ></div>

          {/* Expanded Modal */}
          <div
            ref={tooltipRef}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-white rounded-lg shadow-2xl max-w-2xl w-full max-h-[80vh] overflow-y-auto">
              {/* Header */}
              <div className="sticky top-0 bg-gradient-to-r from-blue-600 to-blue-700 text-white px-6 py-4 rounded-t-lg flex items-center justify-between">
                <h3 className="text-xl font-bold">{biomarker.name}</h3>
                <button
                  onClick={() => {
                    setShowExpanded(false);
                    setShowBrief(false);
                  }}
                  className="text-white hover:text-gray-200 transition-colors"
                  aria-label="Close tooltip"
                >
                  <svg
                    className="w-6 h-6"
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
              </div>

              {/* Content */}
              <div className="p-6 space-y-4">
                {/* Full Description */}
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">What it measures</h4>
                  <p className="text-gray-700">{fullDescription}</p>
                </div>

                {/* Normal Range */}
                {biomarker.normalRange && (
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">Normal Range</h4>
                    <p className="text-gray-700">{biomarker.normalRange}</p>
                  </div>
                )}

                {/* Abnormal Indications */}
                {biomarker.abnormalIndications && (
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">
                      What abnormal results may indicate
                    </h4>
                    <p className="text-gray-700">{biomarker.abnormalIndications}</p>
                  </div>
                )}

                {/* Related Conditions */}
                {biomarker.relatedConditions && biomarker.relatedConditions.length > 0 && (
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">Related Conditions</h4>
                    <ul className="list-disc list-inside space-y-1 text-gray-700">
                      {biomarker.relatedConditions.map((condition, index) => (
                        <li key={index}>{condition}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Missing Content Fallback */}
                {!biomarker.fullDescription ||
                  (biomarker.fullDescription === FALLBACK_VALUES.FULL_DESCRIPTION && (
                    <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
                      <p className="text-sm text-amber-800">
                        Information coming soon. We're working on adding more details about this
                        biomarker.
                      </p>
                    </div>
                  ))}
              </div>

              {/* Footer with Disclaimer */}
              <div className="sticky bottom-0 bg-gray-50 border-t border-gray-200 px-6 py-3 rounded-b-lg">
                <p className="text-xs text-gray-500 italic">
                  ⚠️ This is educational information only, not medical advice. Consult with a
                  healthcare provider for interpretation of test results.
                </p>
              </div>
            </div>
          </div>
        </>
      )}
    </>
  );
}

