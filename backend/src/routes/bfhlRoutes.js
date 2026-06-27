const { Router } = require('express');
const { handlePost } = require('../controllers/bfhlController');

const router = Router();

router.post('/bfhl', handlePost);

module.exports = router;
