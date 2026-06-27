import { useState } from 'react';
import { submitEdges } from './services/api';
import InputForm from './components/InputForm';
import SummaryCard from './components/SummaryCard';
import HierarchyCard from './components/HierarchyCard';
import InvalidEntries from './components/InvalidEntries';
import ErrorDisplay from './components/ErrorDisplay';

export default function App() {
  const [result, setResult] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  async function handleSubmit(dataArray) {
    setIsLoading(true);
    setError(null);
    setResult(null);

    try {
      const response = await submitEdges(dataArray);
      setResult(response);
    } catch (err) {
      setError(err.message || 'An unexpected error occurred.');
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Background gradient orbs */}
      <div className="fixed inset-0 -z-10">
        <div className="absolute top-1/4 -left-32 w-96 h-96 bg-violet-600/15 rounded-full blur-3xl animate-pulse-soft" />
        <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl animate-pulse-soft" style={{ animationDelay: '1s' }} />
      </div>

      <div className="max-w-4xl mx-auto px-4 py-10 sm:py-16">
        {/* Header */}
        <header className="text-center mb-10">
          <h1 className="text-4xl sm:text-5xl font-bold gradient-text mb-3">
            BFHL Graph Analyzer
          </h1>
          <p className="text-gray-400 text-sm sm:text-base max-w-lg mx-auto">
            Enter directed edges to analyze hierarchical relationships, detect
            cycles, and visualize tree structures.
          </p>
        </header>

        {/* Input section */}
        <section className="glass-card p-6 mb-8">
          <InputForm onSubmit={handleSubmit} isLoading={isLoading} />
        </section>

        {/* Error */}
        {error && (
          <section className="mb-8">
            <ErrorDisplay error={error} />
          </section>
        )}

        {/* Results */}
        {result && (
          <div className="space-y-8 animate-fade-in">
            {/* Summary */}
            <section>
              <h2 className="text-lg font-semibold text-gray-300 mb-4 flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-violet-500" />
                Summary
              </h2>
              <SummaryCard summary={result.summary} />
            </section>

            {/* Hierarchies */}
            {result.hierarchies.length > 0 && (
              <section>
                <h2 className="text-lg font-semibold text-gray-300 mb-4 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                  Hierarchies ({result.hierarchies.length})
                </h2>
                <div className="grid gap-4">
                  {result.hierarchies.map((h, i) => (
                    <HierarchyCard key={`${h.root}-${i}`} hierarchy={h} index={i} />
                  ))}
                </div>
              </section>
            )}

            {/* Invalid & Duplicates */}
            <InvalidEntries
              invalidEntries={result.invalid_entries}
              duplicateEdges={result.duplicate_edges}
            />

            {/* Full JSON response */}
            <section>
              <details className="group">
                <summary className="text-sm text-gray-500 cursor-pointer hover:text-gray-300 transition-colors flex items-center gap-2">
                  <svg className="w-4 h-4 transition-transform group-open:rotate-90" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                  </svg>
                  View complete API response
                </summary>
                <pre className="mt-3 glass-card p-5 text-xs text-gray-400 font-mono overflow-x-auto max-h-96 overflow-y-auto">
                  {JSON.stringify(result, null, 2)}
                </pre>
              </details>
            </section>
          </div>
        )}

        {/* Footer */}
        <footer className="text-center mt-16 text-xs text-gray-600">
          Bajaj Full Stack Engineering Challenge
        </footer>
      </div>
    </div>
  );
}
