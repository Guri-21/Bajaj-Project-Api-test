/**
 * Recursively renders a nested tree object as an indented visual tree.
 *
 * Input shape: { "A": { "B": { "D": {} }, "C": {} } }
 */
export default function TreeView({ tree, level = 0 }) {
  const entries = Object.entries(tree);

  if (entries.length === 0 && level === 0) {
    return <span className="text-gray-500 text-sm italic">Empty tree</span>;
  }

  return (
    <div className={level > 0 ? 'tree-branch' : ''}>
      {entries.map(([nodeName, children], idx) => (
        <div key={nodeName} className="relative tree-node">
          <div className="flex items-center gap-2 py-1">
            <span
              className={`inline-flex items-center justify-center w-7 h-7 rounded-lg text-xs font-bold
                ${level === 0
                  ? 'bg-violet-500/20 text-violet-300 ring-1 ring-violet-500/30'
                  : 'bg-blue-500/15 text-blue-300 ring-1 ring-blue-500/20'
                }`}
            >
              {nodeName}
            </span>
            {Object.keys(children).length === 0 && (
              <span className="text-[10px] uppercase tracking-wider text-gray-600 font-medium">
                leaf
              </span>
            )}
          </div>

          {Object.keys(children).length > 0 && (
            <TreeView tree={children} level={level + 1} />
          )}
        </div>
      ))}
    </div>
  );
}
