import TreeView from './TreeView';

export default function HierarchyCard({ hierarchy, index }) {
  const isCycle = hierarchy.has_cycle === true;

  return (
    <div
      className={`glass-card p-5 animate-slide-up`}
      style={{ animationDelay: `${index * 80}ms` }}
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div
            className={`w-10 h-10 rounded-xl flex items-center justify-center text-lg font-bold
              ${isCycle
                ? 'bg-amber-500/15 text-amber-400 ring-1 ring-amber-500/30'
                : 'bg-emerald-500/15 text-emerald-400 ring-1 ring-emerald-500/30'
              }`}
          >
            {hierarchy.root}
          </div>
          <div>
            <h3 className="font-semibold text-gray-200">
              Root: {hierarchy.root}
            </h3>
            <p className="text-xs text-gray-500">
              {isCycle ? 'Cyclic Component' : `Tree • Depth ${hierarchy.depth}`}
            </p>
          </div>
        </div>

        {/* Badge */}
        <span
          className={`text-xs font-medium px-3 py-1 rounded-full
            ${isCycle
              ? 'bg-amber-500/15 text-amber-400'
              : 'bg-emerald-500/15 text-emerald-400'
            }`}
        >
          {isCycle ? '🔄 Cycle' : '🌳 Tree'}
        </span>
      </div>

      {/* Tree visualization or cycle indicator */}
      <div className="bg-black/20 rounded-xl p-4 border border-white/5">
        {isCycle ? (
          <div className="flex items-center gap-3 text-amber-400/80">
            <svg className="w-5 h-5 animate-spin" style={{ animationDuration: '3s' }} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 2a10 10 0 0 1 10 10h-4a6 6 0 0 0-6-6V2z" />
            </svg>
            <span className="text-sm">
              Cycle detected — all nodes in this component form a loop
            </span>
          </div>
        ) : (
          <TreeView tree={hierarchy.tree} />
        )}
      </div>

      {/* JSON toggle */}
      <details className="mt-3 group">
        <summary className="text-xs text-gray-500 cursor-pointer hover:text-gray-300 transition-colors">
          View raw JSON
        </summary>
        <pre className="mt-2 text-xs text-gray-400 bg-black/30 rounded-lg p-3 overflow-x-auto font-mono">
          {JSON.stringify(hierarchy, null, 2)}
        </pre>
      </details>
    </div>
  );
}
