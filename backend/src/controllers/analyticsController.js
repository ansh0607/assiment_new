const analyticsService = require('../services/analyticsService');

const getFormAnalytics = async (req, res) => {
  try {
    const analytics = await analyticsService.getFormAnalytics(req.params.formId);
    res.status(200).json({
      success: true,
      data: analytics
    });
  } catch (error) {
    res.status(404).json({
      success: false,
      message: error.message
    });
  }
};

module.exports = {
  getFormAnalytics
};
