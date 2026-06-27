/**
 * Tree Builder — constructs nested JSON trees and computes depth.
 *
 * Nested tree format example:
 *   { "A": { "B": { "D": {} }, "C": {} } }
 *
 * Children are sorted lexicographically at each level for deterministic output.
 *
 * Depth = number of nodes on the longest root-to-leaf path.
 *   e.g. A->B->C  →  depth 3
 */

/**
 * Recursively builds a nested object representing the tree rooted at `node`.
 *
 * @param {string} node - Current node label
 * @param {Map<string, string[]>} adjacency - parent → sorted children
 * @returns {object} Nested tree object
 */
function buildNestedTree(node, adjacency) {
  const subtree = {};
  const childNodes = adjacency.get(node) || [];

  // Sort children lexicographically for consistent output
  const sorted = [...childNodes].sort();

  for (const child of sorted) {
    subtree[child] = buildNestedTree(child, adjacency);
  }

  return subtree;
}

/**
 * Computes depth (node count on longest root-to-leaf path) via DFS.
 *
 * @param {string} node - Current node
 * @param {Map<string, string[]>} adjacency - parent → children
 * @returns {number}
 */
function computeDepth(node, adjacency) {
  const childNodes = adjacency.get(node) || [];

  if (childNodes.length === 0) return 1; // Leaf node

  let maxChildDepth = 0;
  for (const child of childNodes) {
    const d = computeDepth(child, adjacency);
    if (d > maxChildDepth) maxChildDepth = d;
  }

  return 1 + maxChildDepth;
}

/**
 * Wraps the nested tree with the root node as key.
 * Output format: { "A": { "B": { ... } } }
 */
function constructTreeObject(root, adjacency) {
  const innerTree = buildNestedTree(root, adjacency);
  return { [root]: innerTree };
}

module.exports = { buildNestedTree, computeDepth, constructTreeObject };
