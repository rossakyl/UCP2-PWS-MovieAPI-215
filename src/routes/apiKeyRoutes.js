// Routing pembuatan dan pengurusan API Key.
const express = require('express');
const router = express.Router();
const { createApiKey, getApiKeys, deleteApiKey } = require('../controllers/apiKeyController');
const authMiddleware = require('../middleware/authMiddleware');

router.use(authMiddleware);

router.post('/', createApiKey);
router.get('/', getApiKeys);
router.delete('/:id', deleteApiKey);

module.exports = router;