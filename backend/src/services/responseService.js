const Response = require('../models/Response');

class ResponseService {
  async createResponse(formId, answers) {
    const response = new Response({
      formId,
      answers
    });
    
    await response.save();
    return response;
  }

  async getResponsesByFormId(formId, page = 1, limit = 10) {
    const skip = (page - 1) * limit;
    
    const responses = await Response.find({ formId })
      .sort({ submittedAt: -1 })
      .skip(skip)
      .limit(limit);
    
    const total = await Response.countDocuments({ formId });
    
    return {
      responses,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit)
      }
    };
  }

  async getResponseCount(formId) {
    const count = await Response.countDocuments({ formId });
    return count;
  }

  async deleteResponse(responseId) {
    const response = await Response.findByIdAndDelete(responseId);
    if (!response) {
      throw new Error('Response not found');
    }
    return response;
  }

  async deleteResponsesByFormId(formId) {
    const result = await Response.deleteMany({ formId });
    return result;
  }
}

module.exports = new ResponseService();
