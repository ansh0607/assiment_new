const express = require('express');
const router = express.Router();
const responseController = require('../controllers/responseController');
const { validateResponse } = require('../validators/responseValidator');

router.post('/:formId', validateResponse, responseController.createResponse);
router.get('/:formId', responseController.getResponsesByFormId);

module.exports = router;
