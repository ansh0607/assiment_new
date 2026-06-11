require('dotenv').config();
const mongoose = require('mongoose');
const Form = require('../models/Form');
const Response = require('../models/Response');
const connectDB = require('../config/database');

const formsData = [
  {
    title: 'Job Application',
    description: 'Apply for the position at our company',
    slug: 'job-application',
    shareableLink: 'http://localhost:5173/form/job-application',
    fields: [
      { id: 'field1', label: 'Name', type: 'text', required: true },
      { id: 'field2', label: 'Email', type: 'text', required: true },
      { id: 'field3', label: 'Experience (years)', type: 'number', required: true },
      { id: 'field4', label: 'Skills', type: 'select', required: true, options: ['JavaScript', 'Python', 'React', 'Node.js', 'Java'] },
      { id: 'field5', label: 'Preferred Role', type: 'select', required: true, options: ['Frontend Developer', 'Backend Developer', 'Full Stack Developer', 'DevOps Engineer'] }
    ]
  },
  {
    title: 'Event Registration',
    description: 'Register for our upcoming tech conference',
    slug: 'event-registration',
    shareableLink: 'http://localhost:5173/form/event-registration',
    fields: [
      { id: 'field1', label: 'Full Name', type: 'text', required: true },
      { id: 'field2', label: 'Contact Number', type: 'text', required: true },
      { id: 'field3', label: 'Ticket Type', type: 'select', required: true, options: ['Regular', 'VIP', 'Student', 'Early Bird'] },
      { id: 'field4', label: 'Number Of Tickets', type: 'number', required: true },
      { id: 'field5', label: 'Attending Days', type: 'select', required: true, options: ['Day 1', 'Day 2', 'Both Days'] }
    ]
  },
  {
    title: 'Customer Feedback',
    description: 'Share your experience with our services',
    slug: 'customer-feedback',
    shareableLink: 'http://localhost:5173/form/customer-feedback',
    fields: [
      { id: 'field1', label: 'Customer Name', type: 'text', required: true },
      { id: 'field2', label: 'Rating', type: 'select', required: true, options: ['1 Star', '2 Stars', '3 Stars', '4 Stars', '5 Stars'] },
      { id: 'field3', label: 'Service Used', type: 'select', required: true, options: ['Web Development', 'Mobile App', 'Consulting', 'Support'] },
      { id: 'field4', label: 'Feedback', type: 'text', required: false },
      { id: 'field5', label: 'Would Recommend', type: 'select', required: true, options: ['Yes', 'No', 'Maybe'] }
    ]
  }
];

const responsesData = [
  // Job Application Responses
  {
    formTitle: 'Job Application',
    answers: {
      field1: 'John Doe',
      field2: 'john@example.com',
      field3: '5',
      field4: 'React',
      field5: 'Frontend Developer'
    }
  },
  {
    formTitle: 'Job Application',
    answers: {
      field1: 'Jane Smith',
      field2: 'jane@example.com',
      field3: '3',
      field4: 'Node.js',
      field5: 'Backend Developer'
    }
  },
  // Event Registration Responses
  {
    formTitle: 'Event Registration',
    answers: {
      field1: 'Alice Johnson',
      field2: '555-1234',
      field3: 'VIP',
      field4: '2',
      field5: 'Both Days'
    }
  },
  {
    formTitle: 'Event Registration',
    answers: {
      field1: 'Bob Wilson',
      field2: '555-5678',
      field3: 'Regular',
      field4: '1',
      field5: 'Day 1'
    }
  },
  // Customer Feedback Responses
  {
    formTitle: 'Customer Feedback',
    answers: {
      field1: 'Charlie Brown',
      field2: '5 Stars',
      field3: 'Web Development',
      field4: 'Excellent service, very professional team!',
      field5: 'Yes'
    }
  },
  {
    formTitle: 'Customer Feedback',
    answers: {
      field1: 'Diana Prince',
      field2: '4 Stars',
      field3: 'Consulting',
      field4: 'Great experience overall.',
      field5: 'Yes'
    }
  }
];

const seedDatabase = async () => {
  try {
    await connectDB();
    
    console.log('Clearing existing data...');
    await Form.deleteMany();
    await Response.deleteMany();
    
    console.log('Seeding forms...');
    const createdForms = await Form.insertMany(formsData);
    console.log(`Created ${createdForms.length} forms`);
    
    console.log('Seeding responses...');
    const responsePromises = responsesData.map(async (responseData) => {
      const form = createdForms.find(f => f.title === responseData.formTitle);
      if (form) {
        return Response.create({
          formId: form._id,
          answers: responseData.answers
        });
      }
    });
    
    const createdResponses = await Promise.all(responsePromises);
    console.log(`Created ${createdResponses.length} responses`);
    
    console.log('Database seeded successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();
