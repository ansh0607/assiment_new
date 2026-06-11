const Joi = require('joi');
const Form = require('../models/Form');

const validateResponse = async (req, res, next) => {
  try {
    const { formId } = req.params;
    const { answers } = req.body;

    const form = await Form.findById(formId);
    if (!form) {
      return res.status(404).json({
        success: false,
        message: 'Form not found'
      });
    }

    const errors = [];

    for (const field of form.fields) {
      const answer = answers[field.id];

      if (field.required && (answer === undefined || answer === null || answer === '')) {
        errors.push(`${field.label} is required`);
        continue;
      }

      if (answer !== undefined && answer !== null && answer !== '') {
        if (field.type === 'number') {
          if (isNaN(Number(answer))) {
            errors.push(`${field.label} must be a valid number`);
          }
        } else if (field.type === 'select') {
          if (!field.options.includes(answer)) {
            errors.push(`${field.label} must be one of the allowed options`);
          }
        } else if (field.type === 'multiselect') {
          if (!Array.isArray(answer)) {
            errors.push(`${field.label} must be an array`);
          } else {
            const invalidOptions = answer.filter(opt => !field.options.includes(opt));
            if (invalidOptions.length > 0) {
              errors.push(`${field.label} contains invalid options`);
            }
          }
        }
      }
    }

    if (errors.length > 0) {
      return res.status(400).json({
        success: false,
        errors
      });
    }

    next();
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'Validation error',
      error: error.message
    });
  }
};

module.exports = {
  validateResponse
};
