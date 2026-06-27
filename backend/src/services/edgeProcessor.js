/**
 * Edge Processor — handles deduplication and multi-parent filtering.
 *
 * Two distinct rules applied in order:
 * 1. Duplicate edges: if "A->B" appears more than once, only the first
 *    occurrence is kept. The edge string is added to duplicate_edges once.
 * 2. Multi-parent: each child node may have at most one parent. If a child
 *    already has an assigned parent from an earlier edge, subsequent edges
 *    targeting that child are silently discarded (not reported anywhere).
 */

/**
 * Processes an array of validated edge objects through dedup + multi-parent rules.
 *
 * @param {Array<{parent: string, child: string, raw: string}>} edges
 * @returns {{ finalEdges: Array, duplicateEdges: string[] }}
 */
function processEdges(edges) {
  const seen = new Set();
  const duplicateSet = new Set();
  const childToParent = new Map();
  const finalEdges = [];

  for (const edge of edges) {
    const key = edge.raw; // e.g. "A->B"

    // Rule 1: Duplicate check
    if (seen.has(key)) {
      // Record duplicate only once per unique edge
      duplicateSet.add(key);
      continue;
    }
    seen.add(key);

    // Rule 2: Multi-parent check
    if (childToParent.has(edge.child)) {
      // Child already has a parent — silently discard
      continue;
    }

    childToParent.set(edge.child, edge.parent);
    finalEdges.push(edge);
  }

  return {
    finalEdges,
    duplicateEdges: Array.from(duplicateSet),
  };
}

module.exports = { processEdges };
