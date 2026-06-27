/**
 * Graph Builder — constructs adjacency lists from edges, discovers
 * connected components, and classifies each as tree or cycle.
 *
 * Key insight: after multi-parent filtering, every node has at most one parent.
 * A connected component is a cycle iff every node in it has a parent (no root).
 * If at least one node has no parent, it is the unique root and the component
 * is guaranteed to be a tree.
 */

/**
 * Builds directed adjacency (parent → children) and collects all nodes.
 */
function buildAdjacency(edges) {
  const children = new Map();   // parent → [child, ...]
  const parentOf = new Map();   // child → parent

  const allNodes = new Set();

  for (const { parent, child } of edges) {
    allNodes.add(parent);
    allNodes.add(child);

    if (!children.has(parent)) children.set(parent, []);
    children.get(parent).push(child);

    parentOf.set(child, parent);
  }

  return { children, parentOf, allNodes };
}

/**
 * Finds connected components using BFS over undirected view of the graph.
 */
function findComponents(edges, allNodes) {
  // Build undirected adjacency
  const undirected = new Map();
  for (const node of allNodes) {
    undirected.set(node, []);
  }
  for (const { parent, child } of edges) {
    undirected.get(parent).push(child);
    undirected.get(child).push(parent);
  }

  const visited = new Set();
  const components = [];

  for (const startNode of allNodes) {
    if (visited.has(startNode)) continue;

    const component = [];
    const queue = [startNode];
    visited.add(startNode);

    while (queue.length > 0) {
      const node = queue.shift();
      component.push(node);

      for (const neighbour of undirected.get(node)) {
        if (!visited.has(neighbour)) {
          visited.add(neighbour);
          queue.push(neighbour);
        }
      }
    }

    components.push(component.sort());
  }

  return components;
}

/**
 * Classifies each component as a tree (has root) or cycle (no root).
 *
 * @returns {Array<{ nodes: string[], root: string|null, isCycle: boolean }>}
 */
function classifyComponents(components, parentOf) {
  return components.map((nodes) => {
    // A root is a node that does not appear as a child
    const roots = nodes.filter((n) => !parentOf.has(n));

    if (roots.length === 0) {
      // Pure cycle — pick lexicographically smallest as representative root
      const lexSmallest = [...nodes].sort()[0];
      return { nodes, root: lexSmallest, isCycle: true };
    }

    // Exactly one root expected (multi-parent rule ensures this)
    return { nodes, root: roots[0], isCycle: false };
  });
}

/**
 * Main entry point: takes final edges, returns classified components
 * with adjacency data.
 */
function buildGraph(edges) {
  const { children, parentOf, allNodes } = buildAdjacency(edges);
  const components = findComponents(edges, allNodes);
  const classified = classifyComponents(components, parentOf);

  return { classified, children };
}

module.exports = { buildGraph, buildAdjacency, findComponents, classifyComponents };
