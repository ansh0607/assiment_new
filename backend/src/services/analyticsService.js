const Form = require('../models/Form');
const Response = require('../models/Response');

class AnalyticsService {
  async getFormAnalytics(formId) {
    const form = await Form.findById(formId);
    if (!form) {
      throw new Error('Form not found');
    }

    const responses = await Response.find({ formId });
    const totalSubmissions = responses.length;

    const analytics = {
      totalSubmissions,
      fieldAnalytics: []
    };

    for (const field of form.fields) {
      const fieldData = {
        fieldId: field.id,
        fieldName: field.label,
        fieldType: field.type
      };

      if (field.type === 'select' || field.type === 'multiselect') {
        const optionCounts = {};
        let maxCount = 0;
        let mostSelectedOption = null;

        for (const response of responses) {
          const answer = response.answers.get(field.id);
          
          if (answer) {
            if (field.type === 'select') {
              optionCounts[answer] = (optionCounts[answer] || 0) + 1;
              if (optionCounts[answer] > maxCount) {
                maxCount = optionCounts[answer];
                mostSelectedOption = answer;
              }
            } else if (field.type === 'multiselect' && Array.isArray(answer)) {
              for (const option of answer) {
                optionCounts[option] = (optionCounts[option] || 0) + 1;
                if (optionCounts[option] > maxCount) {
                  maxCount = optionCounts[option];
                  mostSelectedOption = option;
                }
              }
            }
          }
        }

        fieldData.optionCounts = optionCounts;
        fieldData.mostSelectedOption = mostSelectedOption;
      } else if (field.type === 'number') {
        const values = [];
        
        for (const response of responses) {
          const answer = response.answers.get(field.id);
          if (answer !== undefined && answer !== null && answer !== '') {
            const numValue = Number(answer);
            if (!isNaN(numValue)) {
              values.push(numValue);
            }
          }
        }

        if (values.length > 0) {
          const sum = values.reduce((acc, val) => acc + val, 0);
          fieldData.average = (sum / values.length).toFixed(2);
          fieldData.min = Math.min(...values);
          fieldData.max = Math.max(...values);
        } else {
          fieldData.average = 0;
          fieldData.min = 0;
          fieldData.max = 0;
        }
      } else {
        const answerCount = responses.filter(r => 
          r.answers.get(field.id) !== undefined && 
          r.answers.get(field.id) !== null && 
          r.answers.get(field.id) !== ''
        ).length;
        
        fieldData.answeredCount = answerCount;
      }

      analytics.fieldAnalytics.push(fieldData);
    }

    const numberFields = form.fields.filter(f => f.type === 'number').length;
    const selectFields = form.fields.filter(f => f.type === 'select' || f.type === 'multiselect').length;

    analytics.summary = {
      totalSubmissions,
      numberFields,
      selectFields,
      totalFields: form.fields.length
    };

    return analytics;
  }
}

module.exports = new AnalyticsService();
