const formService = require('../services/formService');

const createForm = async (req, res) => {
  try {
    const form = await formService.createForm(req.body);
    res.status(201).json({
      success: true,
      data: form
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error creating form',
      error: error.message
    });
  }
};

const getAllForms = async (req, res) => {
  try {
    const forms = await formService.getAllForms();
    res.status(200).json({
      success: true,
      data: forms
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching forms',
      error: error.message
    });
  }
};

const getFormById = async (req, res) => {
  try {
    const form = await formService.getFormById(req.params.id);
    res.status(200).json({
      success: true,
      data: form
    });
  } catch (error) {
    res.status(404).json({
      success: false,
      message: error.message
    });
  }
};

const getFormBySlug = async (req, res) => {
  try {
    const form = await formService.getFormBySlug(req.params.slug);
    res.status(200).json({
      success: true,
      data: form
    });
  } catch (error) {
    res.status(404).json({
      success: false,
      message: error.message
    });
  }
};

const updateForm = async (req, res) => {
  try {
    const form = await formService.updateForm(req.params.id, req.body);
    res.status(200).json({
      success: true,
      data: form
    });
  } catch (error) {
    res.status(404).json({
      success: false,
      message: error.message
    });
  }
};

const deleteForm = async (req, res) => {
  try {
    await formService.deleteForm(req.params.id);
    res.status(200).json({
      success: true,
      message: 'Form deleted successfully'
    });
  } catch (error) {
    res.status(404).json({
      success: false,
      message: error.message
    });
  }
};

module.exports = {
  createForm,
  getAllForms,
  getFormById,
  getFormBySlug,
  updateForm,
  deleteForm
};
