import React, { useState } from 'react';
import useTranslation from '../hooks/useTranslation';

type GuideTopic = 'cuts' | 'burns' | 'sprains' | 'nosebleeds';

interface FirstAidContent {
  title: string;
  steps: string[];
}

const FirstAidGuideScreen: React.FC<{ onConsultAI: () => void }> = ({ onConsultAI }) => {
  const [expandedTopic, setExpandedTopic] = useState<GuideTopic | null>(null);
  const { t } = useTranslation();
  const firstAidData: Record<GuideTopic, FirstAidContent> = t('firstAidData') as any;

  const toggleTopic = (topic: GuideTopic) => {
    setExpandedTopic(prev => (prev === topic ? null : topic));
  };

  return (
    <div className="p-6 bg-gray-50 h-full overflow-y-auto">
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold text-gray-800">{t('firstAidTitle')}</h2>
        <p className="text-gray-600 mt-2">{t('firstAidSubtitle')}</p>
      </div>

      <div className="space-y-4">
        {Object.keys(firstAidData).map(key => {
          const topic = key as GuideTopic;
          const { title, steps } = firstAidData[topic];
          const isExpanded = expandedTopic === topic;
          return (
            <div key={topic} className="bg-white rounded-lg shadow-sm overflow-hidden">
              <button
                onClick={() => toggleTopic(topic)}
                className="w-full text-left p-4 flex justify-between items-center font-bold text-lg text-teal-800"
              >
                {title}
                <span>{isExpanded ? '-' : '+'}</span>
              </button>
              {isExpanded && (
                <div className="p-4 border-t border-gray-200">
                  <ul className="list-disc list-inside space-y-2 text-gray-700">
                    {steps.map((step, index) => <li key={index}>{step}</li>)}
                  </ul>
                </div>
              )}
            </div>
          );
        })}
      </div>
      
      <div className="mt-8">
         <button 
            onClick={onConsultAI}
            className="w-full text-center px-4 py-3 bg-teal-100 border border-teal-200 text-teal-800 font-semibold rounded-lg hover:bg-teal-200 transition-colors"
        >
            {t('firstAidConsult')}
        </button>
      </div>
    </div>
  );
};

export default FirstAidGuideScreen;