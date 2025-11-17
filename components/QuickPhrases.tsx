import React from 'react';
import useTranslation from '../hooks/useTranslation';

interface QuickPhrasesProps {
  phrases: string[];
  onPhraseClick: (phrase: string) => void;
}

const QuickPhrases: React.FC<QuickPhrasesProps> = ({ phrases, onPhraseClick }) => {
  const { t } = useTranslation();
  return (
    <div className="bg-white p-4 lg:p-6 lg:rounded-2xl shadow-sm h-full overflow-y-auto">
      <h3 className="text-lg font-bold text-gray-800 mb-4">{t('quickSuggestions')}</h3>
      <div className="flex flex-wrap gap-2">
        {phrases.map((phrase, index) => (
          <button
            key={index}
            onClick={() => onPhraseClick(phrase)}
            className="px-3 py-1.5 bg-gray-100 text-gray-700 rounded-full text-sm font-medium hover:bg-teal-100 hover:text-teal-800 transition-colors focus:outline-none focus:ring-2 focus:ring-teal-500 focus:ring-opacity-50"
          >
            {phrase}
          </button>
        ))}
      </div>
    </div>
  );
};

export default QuickPhrases;