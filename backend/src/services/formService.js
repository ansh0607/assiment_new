const Form = require('../models/Form');

class FormService {
  async createForm(formData) {
    const shareableLink = `${process.env.FRONTEND_URL || 'http://localhost:5173'}/form/${formData.slug}`;
    
    const form = new Form({
      ...formData,
      shareableLink
    });
    
    await form.save();
    return form;
  }

  async getAllForms() {
    const forms = await Form.find().sort({ createdAt: -1 });
    return forms;
  }

  async getFormById(formId) {
    const form = await Form.findById(formId);
    if (!form) {
      throw new Error('Form not found');
    }
    return form;
  }

  async getFormBySlug(slug) {
    const form = await Form.findOne({ slug });
    if (!form) {
      throw new Error('Form not found');
    }
    return form;
  }

  async updateForm(formId, updateData) {
    const form = await Form.findByIdAndUpdate(
      formId,
      updateData,
      { new: true, runValidators: true }
    );
    
    if (!form) {
      throw new Error('Form not found');
    }
    
    return form;
  }

  async deleteForm(formId) {
    const form = await Form.findByIdAndDelete(formId);
    if (!form) {
      throw new Error('Form not found');
    }
    return form;
  }
}

module.exports = new FormService();
