import React from 'react';
import { Type, Hash, List, ChevronUp, ChevronDown, Trash2, GripVertical } from 'lucide-react';

const FormField = ({ field, index, onUpdate, onRemove, onMoveUp, onMoveDown, isFirst, isLast }) => {
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    onUpdate(index, { [name]: type === 'checkbox' ? checked : value });
  };

  const handleOptionChange = (optionIndex, value) => {
    const newOptions = [...field.options];
    newOptions[optionIndex] = value;
    onUpdate(index, { options: newOptions });
  };

  const addOption = () => {
    onUpdate(index, { options: [...(field.options || []), ''] });
  };

  const removeOption = (optionIndex) => {
    const newOptions = field.options.filter((_, i) => i !== optionIndex);
    onUpdate(index, { options: newOptions });
  };

  const fieldIcons = {
    text: Type,
    number: Hash,
    select: List,
    multiselect: List
  };

  const Icon = fieldIcons[field.type] || Type;

  return (
    <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4 border border-gray-200 dark:border-gray-600">
      <div className="flex items-start gap-3">
        <div className="flex flex-col gap-1 mt-2">
          <button
            onClick={() => onMoveUp(index)}
            disabled={isFirst}
            className="p-1 hover:bg-gray-200 dark:hover:bg-gray-600 rounded disabled:opacity-30"
          >
            <ChevronUp className="w-4 h-4" />
          </button>
          <button
            onClick={() => onMoveDown(index)}
            disabled={isLast}
            className="p-1 hover:bg-gray-200 dark:hover:bg-gray-600 rounded disabled:opacity-30"
          >
            <ChevronDown className="w-4 h-4" />
          </button>
        </div>

        <div className="flex-1 space-y-3">
          <div className="flex items-center gap-3">
            <Icon className="w-5 h-5 text-gray-500" />
            <input
              type="text"
              name="label"
              value={field.label}
              onChange={handleChange}
              placeholder="Field Label"
              className="flex-1 input-field"
            />
            <button
              onClick={() => onRemove(index)}
              className="p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
            >
              <Trash2 className="w-5 h-5" />
            </button>
          </div>

          <div className="flex items-center gap-4">
            <select
              name="type"
              value={field.type}
              onChange={handleChange}
              className="input-field w-auto"
            >
              <option value="text">Text</option>
              <option value="number">Number</option>
              <option value="select">Select</option>
              <option value="multiselect">Multi Select</option>
            </select>

            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                name="required"
                checked={field.required}
                onChange={handleChange}
                className="w-4 h-4 rounded"
              />
              <span className="text-sm text-gray-600 dark:text-gray-400">Required</span>
            </label>
          </div>

          {(field.type === 'select' || field.type === 'multiselect') && (
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Options</label>
              {field.options?.map((option, optIndex) => (
                <div key={optIndex} className="flex items-center gap-2">
                  <input
                    type="text"
                    value={option}
                    onChange={(e) => handleOptionChange(optIndex, e.target.value)}
                    placeholder={`Option ${optIndex + 1}`}
                    className="flex-1 input-field"
                  />
                  <button
                    onClick={() => removeOption(optIndex)}
                    className="p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
              <button
                onClick={addOption}
                className="text-sm text-primary-600 hover:text-primary-700 font-medium"
              >
                + Add Option
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default React.memo(FormField);
