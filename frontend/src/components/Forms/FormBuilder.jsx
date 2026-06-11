import React, { useState } from 'react';
import { Plus, Save } from 'lucide-react';
import FormField from './FormField';
import Button from '../Common/Button';
import Input from '../Common/Input';
import Card from '../Common/Card';
import { generateId } from '../../utils/helpers';

const FormBuilder = ({ initialData = [], onSave, loading }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [fields, setFields] = useState(initialData);

  const addField = (type = 'text') => {
    const newField = {
      id: generateId(),
      label: '',
      type,
      required: false,
      options: type === 'select' || type === 'multiselect' ? [''] : []
    };
    setFields([...fields, newField]);
  };

  const updateField = (index, updates) => {
    const newFields = [...fields];
    newFields[index] = { ...newFields[index], ...updates };
    setFields(newFields);
  };

  const removeField = (index) => {
    setFields(fields.filter((_, i) => i !== index));
  };

  const moveField = (index, direction) => {
    const newFields = [...fields];
    const [removed] = newFields.splice(index, 1);
    newFields.splice(index + direction, 0, removed);
    setFields(newFields);
  };

  const handleSave = () => {
    if (!title.trim()) {
      alert('Please enter a form title');
      return;
    }
    if (fields.length === 0) {
      alert('Please add at least one field');
      return;
    }
    onSave({ title, description, fields });
  };

  return (
    <div className="space-y-6">
      <Card>
        <div className="space-y-4">
          <Input
            label="Form Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Enter form title"
            required
          />
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Description (Optional)
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Enter form description"
              rows={3}
              className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent dark:bg-gray-700 dark:text-white transition-all duration-200"
            />
          </div>
        </div>
      </Card>

      <div className="space-y-4">
        {fields.map((field, index) => (
          <FormField
            key={field.id}
            field={field}
            index={index}
            onUpdate={updateField}
            onRemove={removeField}
            onMoveUp={(i) => moveField(i, -1)}
            onMoveDown={(i) => moveField(i, 1)}
            isFirst={index === 0}
            isLast={index === fields.length - 1}
          />
        ))}
      </div>

      <div className="flex flex-wrap gap-3">
        <Button onClick={() => addField('text')} variant="secondary">
          <Plus className="w-4 h-4" />
          Add Text Field
        </Button>
        <Button onClick={() => addField('number')} variant="secondary">
          <Plus className="w-4 h-4" />
          Add Number Field
        </Button>
        <Button onClick={() => addField('select')} variant="secondary">
          <Plus className="w-4 h-4" />
          Add Select Field
        </Button>
        <Button onClick={() => addField('multiselect')} variant="secondary">
          <Plus className="w-4 h-4" />
          Add Multi Select Field
        </Button>
      </div>

      <div className="flex justify-end">
        <Button onClick={handleSave} loading={loading} size="lg">
          <Save className="w-4 h-4" />
          Save Form
        </Button>
      </div>
    </div>
  );
};

export default React.memo(FormBuilder);
