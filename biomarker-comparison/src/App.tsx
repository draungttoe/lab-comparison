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
        <div className="min-h-screen" style={{
          background: 'radial-gradient(ellipse at top left, #ffb84d 0%, #8b5cf6 30%, #6366f1 60%, #1e293b 100%)',
          minHeight: '100vh',
          borderRadius: '12px',
          overflow: 'hidden',
        }}>
        {/* Header */}
        <header className="bg-black/30 backdrop-blur-md border-b border-purple-500/20 sticky top-0 z-50">
          <div className="container mx-auto px-4 py-4 md:py-6 text-center">
            <h1 className="text-2xl md:text-3xl font-bold text-white">
              🔬 Biomarker Comparison Platform
            </h1>
            <p className="text-sm md:text-base text-gray-300 mt-2">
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
                <h2 className="text-xl md:text-2xl font-bold text-white">
                  Comparison View
                </h2>
                <button
                  onClick={() => setShowComparison(false)}
                  className="px-4 py-2.5 bg-purple-600/80 hover:bg-purple-600 active:bg-purple-700 rounded-lg font-medium text-white transition-all focus-ring min-h-[44px] w-full sm:w-auto shadow-lg shadow-purple-500/50 hover:shadow-purple-500/70"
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
        <footer className="bg-black/30 backdrop-blur-md border-t border-purple-500/20 mt-12">
          <div className="container mx-auto px-4 py-6 text-center text-sm text-gray-300">
            <p>Biomarker Comparison Platform - Development in Progress</p>
          </div>
        </footer>
        </div>
      </ComparisonProvider>
    </ErrorBoundary>
  );
}

export default App;
