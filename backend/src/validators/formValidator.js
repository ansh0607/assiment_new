const Joi = require('joi');

const fieldSchema = Joi.object({
  id: Joi.string().optional(),
  label: Joi.string().required().messages({
    'string.empty': 'Field label is required'
  }),
  type: Joi.string().valid('text', 'number', 'select', 'multiselect').required().messages({
    'any.only': 'Field type must be text, number, select, or multiselect'
  }),
  required: Joi.boolean().default(false),
  options: Joi.array().items(Joi.string()).when('type', {
    is: Joi.string().valid('select', 'multiselect'),
    then: Joi.array().min(1).required().messages({
      'array.min': 'At least one option is required for select/multiselect fields'
    }),
    otherwise: Joi.array().optional()
  })
});

const createFormSchema = Joi.object({
  title: Joi.string().required().trim().min(3).max(100).messages({
    'string.empty': 'Title is required',
    'string.min': 'Title must be at least 3 characters',
    'string.max': 'Title must not exceed 100 characters'
  }),
  description: Joi.string().trim().max(500).allow('').optional(),
  fields: Joi.array().items(fieldSchema).min(1).required().messages({
    'array.min': 'At least one field is required'
  })
});

const updateFormSchema = Joi.object({
  title: Joi.string().trim().min(3).max(100).optional(),
  description: Joi.string().trim().max(500).allow('').optional(),
  fields: Joi.array().items(fieldSchema).min(1).optional()
});

const validateFormCreation = (req, res, next) => {
  const { error } = createFormSchema.validate(req.body, { abortEarly: false });
  if (error) {
    const errors = error.details.map(detail => detail.message);
    return res.status(400).json({
      success: false,
      errors
    });
  }
  next();
};

const validateFormUpdate = (req, res, next) => {
  const { error } = updateFormSchema.validate(req.body, { abortEarly: false });
  if (error) {
    const errors = error.details.map(detail => detail.message);
    return res.status(400).json({
      success: false,
      errors
    });
  }
  next();
};

module.exports = {
  validateFormCreation,
  validateFormUpdate
};
