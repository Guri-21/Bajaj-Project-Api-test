const { processRequest } = require('../services/orchestrator');
const { ERROR_MESSAGES } = require('../utils/constants');

/**
 * POST /bfhl — accepts edge data, returns hierarchical analysis.
 */
async function handlePost(req, res, next) {
  try {
    const { data } = req.body;

    if (!data) {
      return res.status(400).json({ error: ERROR_MESSAGES.MISSING_DATA });
    }

    if (!Array.isArray(data)) {
      return res.status(400).json({ error: ERROR_MESSAGES.INVALID_DATA_TYPE });
    }

    const result = processRequest(data);
    return res.status(200).json(result);
  } catch (err) {
    next(err);
  }
}

module.exports = { handlePost };
