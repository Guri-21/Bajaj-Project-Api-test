export default function InvalidEntries({ invalidEntries, duplicateEdges }) {
  const hasInvalid = invalidEntries.length > 0;
  const hasDuplicates = duplicateEdges.length > 0;

  if (!hasInvalid && !hasDuplicates) return null;

  return (
    <div className="space-y-4 animate-slide-up">
      {/* Invalid entries */}
      {hasInvalid && (
        <div className="glass-card p-5 border-red-500/20">
          <h3 className="text-sm font-semibold text-red-400 flex items-center gap-2 mb-3">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            Invalid Entries ({invalidEntries.length})
          </h3>
          <div className="flex flex-wrap gap-2">
            {invalidEntries.map((entry, i) => (
              <span
                key={i}
                className="inline-block bg-red-500/10 text-red-300 text-xs font-mono px-3 py-1.5 rounded-lg border border-red-500/15"
              >
                {entry || '""'}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Duplicate edges */}
      {hasDuplicates && (
        <div className="glass-card p-5 border-yellow-500/20">
          <h3 className="text-sm font-semibold text-yellow-400 flex items-center gap-2 mb-3">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M8 7v8a2 2 0 002 2h6M8 7V5a2 2 0 012-2h4.586a1 1 0 01.707.293l4.414 4.414a1 1 0 01.293.707V15a2 2 0 01-2 2h-2" />
            </svg>
            Duplicate Edges ({duplicateEdges.length})
          </h3>
          <div className="flex flex-wrap gap-2">
            {duplicateEdges.map((edge, i) => (
              <span
                key={i}
                className="inline-block bg-yellow-500/10 text-yellow-300 text-xs font-mono px-3 py-1.5 rounded-lg border border-yellow-500/15"
              >
                {edge}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
