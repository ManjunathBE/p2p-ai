// Frontend: PRCreationForm.jsx
import React, { useState } from 'react';
import { useAISuggestions } from '../hooks/useAISuggestions';

const PRCreationForm = () => {
  const [formData, setFormData] = useState({});
  const { suggestions, getSuggestions, acceptSuggestion } = useAISuggestions();
  
  const handleFieldChange = async (field, value) => {
    setFormData(prev => ({...prev, [field]: value}));
    
    // Get AI suggestions for this field
    if (value.length > 3) {
      await getSuggestions('pr_header', field, value);
    }
  };
  
  return (
    <div className="pr-creation-form">
      <div className="form-group">
        <label>Item Description</label>
        <input 
          type="text" 
          onChange={(e) => handleFieldChange('description', e.target.value)}
        />
        {suggestions.description && (
          <AISuggestionCard 
            suggestion={suggestions.description}
            onAccept={(value) => acceptSuggestion('description', value)}
          />
        )}
      </div>
      
      <AIConfidenceBadge confidence={suggestions.confidence} />
    </div>
  );
};