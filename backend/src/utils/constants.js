// Matches exactly: single uppercase letter, arrow, single uppercase letter
const EDGE_PATTERN = /^[A-Z]->[A-Z]$/;

const ERROR_MESSAGES = {
  MISSING_DATA: 'Request body must contain a "data" array.',
  INVALID_DATA_TYPE: '"data" must be an array of strings.',
};

module.exports = { EDGE_PATTERN, ERROR_MESSAGES };
