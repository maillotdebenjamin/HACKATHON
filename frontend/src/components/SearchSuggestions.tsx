import React from 'react';

interface SearchSuggestionsProps {
  message: string;
  suggestions: string[];
  onSelectSuggestion: (suggestion: string) => void;
}

export const SearchSuggestions: React.FC<SearchSuggestionsProps> = ({
  message,
  suggestions,
  onSelectSuggestion,
}) => {
  if (!suggestions || suggestions.length === 0) {
    return null;
  }

  return (
    <div className="search-suggestions">
      <h3>{message}</h3>
      <div className="suggestions-list">
        {suggestions.map((suggestion, index) => (
          <button
            key={index}
            className="suggestion-button"
            onClick={() => onSelectSuggestion(suggestion)}
          >
            {suggestion}
          </button>
        ))}
      </div>
    </div>
  );
};
