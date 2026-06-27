import { useState } from 'react';

const PLACEHOLDER = `A->B
A->C
B->D
C->E
E->F
X->Y
Y->Z
Z->X`;

export default function InputForm({ onSubmit, isLoading }) {
  const [input, setInput] = useState('');

  function handleSubmit(e) {
    e.preventDefault();
    // Split by newlines and commas, filter blanks
    const entries = input
      .split(/[\n,]+/)
      .map((s) => s.trim())
      .filter(Boolean);

    if (entries.length === 0) return;
    onSubmit(entries);
  }

  function loadSample() {
    setInput(PLACEHOLDER);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="relative">
        <textarea
          id="edge-input"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Enter edges (one per line or comma-separated)&#10;e.g. A->B, A->C, B->D"
          rows={8}
          className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3
                     text-gray-100 font-mono text-sm placeholder-gray-500
                     focus:outline-none focus:ring-2 focus:ring-violet-500/50 focus:border-violet-500/50
                     transition-all duration-200 resize-y"
        />
      </div>

      <div className="flex gap-3">
        <button
          type="submit"
          disabled={isLoading || !input.trim()}
          className="flex-1 bg-gradient-to-r from-violet-600 to-blue-600 hover:from-violet-500 hover:to-blue-500
                     text-white font-semibold py-3 px-6 rounded-xl
                     disabled:opacity-40 disabled:cursor-not-allowed
                     transition-all duration-200 shadow-lg shadow-violet-600/25
                     hover:shadow-violet-500/40 active:scale-[0.98]"
        >
          {isLoading ? (
            <span className="flex items-center justify-center gap-2">
              <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
              </svg>
              Analyzing...
            </span>
          ) : (
            'Analyze Graph'
          )}
        </button>

        <button
          type="button"
          onClick={loadSample}
          className="px-4 py-3 rounded-xl border border-white/10 text-gray-400
                     hover:bg-white/5 hover:text-gray-200 transition-all duration-200 text-sm"
        >
          Load Sample
        </button>
      </div>
    </form>
  );
}
