const responseService = require('../services/responseService');

const createResponse = async (req, res) => {
  try {
    const response = await responseService.createResponse(req.params.formId, req.body.answers);
    res.status(201).json({
      success: true,
      data: response
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error creating response',
      error: error.message
    });
  }
};

const getResponsesByFormId = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    
    const result = await responseService.getResponsesByFormId(req.params.formId, page, limit);
    res.status(200).json({
      success: true,
      data: result
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching responses',
      error: error.message
    });
  }
};

module.exports = {
  createResponse,
  getResponsesByFormId
};
