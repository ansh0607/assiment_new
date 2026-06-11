const express = require('express');
const router = express.Router();
const formController = require('../controllers/formController');
const { validateFormCreation, validateFormUpdate } = require('../validators/formValidator');

router.post('/', validateFormCreation, formController.createForm);
router.get('/', formController.getAllForms);
router.get('/:id', formController.getFormById);
router.get('/share/:slug', formController.getFormBySlug);
router.put('/:id', validateFormUpdate, formController.updateForm);
router.delete('/:id', formController.deleteForm);

module.exports = router;
