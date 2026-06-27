/**
 * Orchestrator — chains all processing stages and assembles the final response.
 *
 * Pipeline: classify → deduplicate → multi-parent filter → build graph → build hierarchies → summary
 */

const { classifyEntries } = require('../utils/validator');
const { processEdges } = require('./edgeProcessor');
const { buildGraph } = require('./graphBuilder');
const { constructTreeObject, computeDepth } = require('./treeBuilder');
const config = require('../config');

/**
 * Processes the raw data array and returns the complete API response object.
 *
 * @param {string[]} dataArray - Raw edge strings from the request body
 * @returns {object} The full response matching the spec schema
 */
function processRequest(dataArray) {
  // Stage 1: Validate and separate invalid entries
  const { validEdges, invalidEntries } = classifyEntries(dataArray);

  // Stage 2: Deduplicate + multi-parent filter
  const { finalEdges, duplicateEdges } = processEdges(validEdges);

  // Stage 3: Build graph and classify components
  const { classified, children } = buildGraph(finalEdges);

  // Stage 4: Construct hierarchy objects
  const hierarchies = [];
  let totalTrees = 0;
  let totalCycles = 0;
  let largestDepth = 0;
  let largestTreeRoot = null;

  // Sort components by root for deterministic output
  const sortedComponents = [...classified].sort((a, b) =>
    a.root.localeCompare(b.root)
  );

  for (const component of sortedComponents) {
    if (component.isCycle) {
      totalCycles++;
      hierarchies.push({
        root: component.root,
        tree: {},
        has_cycle: true,
      });
    } else {
      totalTrees++;
      const treeObj = constructTreeObject(component.root, children);
      const depth = computeDepth(component.root, children);

      hierarchies.push({
        root: component.root,
        tree: treeObj,
        depth,
      });

      // Track largest tree for summary
      if (
        depth > largestDepth ||
        (depth === largestDepth &&
          (largestTreeRoot === null ||
            component.root < largestTreeRoot))
      ) {
        largestDepth = depth;
        largestTreeRoot = component.root;
      }
    }
  }

  // Stage 5: Assemble response
  return {
    user_id: config.identity.userId,
    email_id: config.identity.emailId,
    college_roll_number: config.identity.collegeRollNumber,
    hierarchies,
    invalid_entries: invalidEntries,
    duplicate_edges: duplicateEdges,
    summary: {
      total_trees: totalTrees,
      total_cycles: totalCycles,
      largest_tree_root: largestTreeRoot || '',
    },
  };
}

module.exports = { processRequest };
