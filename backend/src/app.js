const express = require('express');
const cors = require('cors');
const formRoutes = require('./routes/formRoutes');
const responseRoutes = require('./routes/responseRoutes');
const analyticsRoutes = require('./routes/analyticsRoutes');
const errorHandler = require('./middleware/errorHandler');
const notFound = require('./middleware/notFound');

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/api/forms', formRoutes);
app.use('/api/responses', responseRoutes);
app.use('/api/analytics', analyticsRoutes);

app.get('/', (req, res) => {
  res.json({
    message: 'Form Builder API',
    version: '1.0.0',
    endpoints: {
      forms: '/api/forms',
      responses: '/api/responses',
      analytics: '/api/analytics'
    }
  });
});

app.use(notFound);
app.use(errorHandler);

module.exports = app;
