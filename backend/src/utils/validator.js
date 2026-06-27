const { EDGE_PATTERN } = require('./constants');

/**
 * Checks whether a trimmed string is a valid edge in the format "X->Y"
 * where X and Y are distinct single uppercase letters.
 */
function isValidEdge(raw) {
  if (typeof raw !== 'string') return false;

  const trimmed = raw.trim();
  if (!EDGE_PATTERN.test(trimmed)) return false;

  const [parent, child] = trimmed.split('->');
  // Self-loops are invalid
  if (parent === child) return false;

  return true;
}

/**
 * Parses a raw string into a structured edge object.
 * Returns null if the string is not a valid edge.
 */
function parseEdge(raw) {
  if (typeof raw !== 'string') return null;

  const trimmed = raw.trim();
  if (!EDGE_PATTERN.test(trimmed)) return null;

  const [parent, child] = trimmed.split('->');
  if (parent === child) return null;

  return { parent, child, raw: trimmed };
}

/**
 * Separates an array of raw strings into valid parsed edges and invalid entries.
 */
function classifyEntries(dataArray) {
  const validEdges = [];
  const invalidEntries = [];

  for (const item of dataArray) {
    const edge = parseEdge(item);
    if (edge) {
      validEdges.push(edge);
    } else {
      // Preserve the original string (trimmed) for reporting
      const display = typeof item === 'string' ? item.trim() : String(item);
      invalidEntries.push(display);
    }
  }

  return { validEdges, invalidEntries };
}

module.exports = { isValidEdge, parseEdge, classifyEntries };
