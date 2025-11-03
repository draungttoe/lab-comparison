/**
 * Main App component for Biomarker Comparison Platform
 */

import { useState } from 'react';
import { ComparisonProvider } from './context/ComparisonContext';
import { CompanySelection } from './components/CompanySelection/CompanySelection';
import { ComparisonViewContainer } from './components/ComparisonViews/ComparisonViewContainer';
import { ErrorBoundary } from './components/ErrorBoundary/ErrorBoundary';
import './App.css';

function App() {
  const [showComparison, setShowComparison] = useState(false);

  return (
    <ErrorBoundary>
      <ComparisonProvider>
        <div className="min-h-screen bg-gray-50">
        {/* Header */}
        <header className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-50">
          <div className="container mx-auto px-4 py-4 md:py-6">
            <h1 className="text-2xl md:text-3xl font-bold text-gray-900">
              Biomarker Comparison Platform
            </h1>
            <p className="text-sm md:text-base text-gray-600 mt-2">
              Compare biomarker test panels from different health testing companies
            </p>
          </div>
        </header>

        {/* Main Content */}
        <main className="container mx-auto px-4 py-8">
          {!showComparison ? (
            <>
              <CompanySelection
                onCompare={() => {
                  setShowComparison(true);
                }}
              />
            </>
          ) : (
            <div className="space-y-4 md:space-y-6">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <h2 className="text-xl md:text-2xl font-bold text-gray-900">
                  Comparison View
                </h2>
                <button
                  onClick={() => setShowComparison(false)}
                  className="px-4 py-2.5 bg-gray-200 hover:bg-gray-300 active:bg-gray-400 rounded-lg font-medium text-gray-700 transition-colors focus-ring min-h-[44px] w-full sm:w-auto"
                  aria-label="Return to company selection"
                >
                  ← Back to Selection
                </button>
              </div>
              <ComparisonViewContainer />
            </div>
          )}
        </main>

        {/* Footer */}
        <footer className="bg-white border-t border-gray-200 mt-12">
          <div className="container mx-auto px-4 py-6 text-center text-sm text-gray-500">
            <p>Biomarker Comparison Platform - Development in Progress</p>
          </div>
        </footer>
        </div>
      </ComparisonProvider>
    </ErrorBoundary>
  );
}

export default App;
