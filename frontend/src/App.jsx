import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useParams } from 'react-router-dom';
import { AppProvider } from './context/AppProvider.jsx';
import Layout from './components/Layout/Layout';
import FormBuilder from './components/Forms/FormBuilder';
import FormRenderer from './components/Forms/FormRenderer';
import Card from './components/Common/Card';
import Button from './components/Common/Button';
import Skeleton from './components/Common/Skeleton';
import { responseService } from './services/responseService';
import { formService } from './services/formService';

// Forms List Page
const FormsList = () => {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Forms</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <Card key={i} className="hover:shadow-lg transition-shadow">
            <div className="space-y-3">
              <Skeleton className="h-6 w-3/4" />
              <Skeleton className="h-4 w-1/2" />
              <div className="flex justify-between items-center pt-3">
                <span className="text-sm text-gray-500">Form {i}</span>
                <Button size="sm" variant="secondary">Edit</Button>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};

// Create Form Page
const CreateForm = () => {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Create Form</h1>
      <FormBuilder onSave={(data) => console.log('Saving form:', data)} />
    </div>
  );
};

// Public Form Page (for sharing)
const PublicForm = () => {
  const { slug } = useParams();
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [form, setForm] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchForm = async () => {
      try {
        setFetching(true);
        const formSlug = slug || 'job-application';
        const fetchedForm = await formService.getFormBySlug(formSlug);
        setForm(fetchedForm);
      } catch (err) {
        setError('Failed to load form');
        console.error('Error fetching form:', err);
      } finally {
        setFetching(false);
      }
    };

    fetchForm();
  }, [slug]);

  const handleSubmit = async (answers) => {
    setLoading(true);
    try {
      await responseService.createResponse(form._id, answers);
      console.log('Form submitted successfully:', answers);
    } catch (error) {
      console.error('Error submitting form:', error);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  if (fetching) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12 px-4 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto mb-4"></div>
          <p className="text-gray-600 dark:text-gray-400">Loading form...</p>
        </div>
      </div>
    );
  }

  if (error || !form) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12 px-4 flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-600 dark:text-red-400 mb-4">{error || 'Form not found'}</p>
          <a href="/" className="text-primary-600 hover:underline">Go to Dashboard</a>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12 px-4">
      <FormRenderer
        form={form}
        onSubmit={handleSubmit}
        loading={loading}
      />
    </div>
  );
};

function App() {
  return (
    <AppProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Layout><FormsList /></Layout>} />
          <Route path="/forms" element={<Layout><FormsList /></Layout>} />
          <Route path="/forms/new" element={<Layout><CreateForm /></Layout>} />
          <Route path="/form/:slug" element={<PublicForm />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Router>
    </AppProvider>
  );
}

export default App;
