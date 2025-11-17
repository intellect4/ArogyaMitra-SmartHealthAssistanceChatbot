import React, { useState, useEffect } from 'react';
import useTranslation from '../hooks/useTranslation';

interface AccountScreenProps {
  userName: string;
  setUserName: (name: string) => void;
  onClearData: () => void;
}

const AccountScreen: React.FC<AccountScreenProps> = ({ userName, setUserName, onClearData }) => {
  const [nameInput, setNameInput] = useState(userName);
  const [isSaved, setIsSaved] = useState(false);
  const { t, language, setLanguage } = useTranslation();

  useEffect(() => {
    setNameInput(userName);
  }, [userName]);

  const handleSave = () => {
    setUserName(nameInput);
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 2000); // Hide message after 2s
  };
  
  const handleClear = () => {
    onClearData();
  }
  
  // FIX: Use 'as const' to infer literal types for language codes, satisfying the 'Language' type.
  const languages = [
    { code: 'en', name: 'English' },
    { code: 'hi', name: 'हिन्दी' },
    { code: 'kn', name: 'ಕನ್ನಡ' },
  ] as const;

  return (
    <div className="p-6 bg-gray-50 h-full">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">{t('myProfile')}</h2>
      
      <div className="bg-white p-6 rounded-lg shadow-sm space-y-4">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-gray-700">{t('yourName')}</label>
          <input
            id="name"
            type="text"
            value={nameInput}
            onChange={(e) => setNameInput(e.target.value)}
            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-teal-500 focus:border-teal-500"
          />
        </div>
        <div className="flex items-center justify-between">
            <button
              onClick={handleSave}
              className="bg-teal-600 text-white font-bold py-2 px-4 rounded-lg hover:bg-teal-700 transition-colors"
            >
              {t('saveName')}
            </button>
            {isSaved && <span className="text-green-600 text-sm">{t('savedSuccess')}</span>}
        </div>
      </div>

      <div className="mt-8">
            <h3 className="text-lg font-bold text-gray-800">{t('language')}</h3>
            <div className="bg-white p-4 rounded-lg shadow-sm mt-4">
                 <div className="flex justify-around">
                    {languages.map(lang => (
                        <button
                            key={lang.code}
                            onClick={() => setLanguage(lang.code)}
                            className={`px-4 py-2 rounded-lg font-semibold transition-colors ${language === lang.code ? 'bg-teal-600 text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'}`}
                        >
                            {lang.name}
                        </button>
                    ))}
                 </div>
            </div>
       </div>

       <div className="mt-8">
            <h3 className="text-lg font-bold text-gray-800">{t('dataManagement')}</h3>
            <div className="bg-white p-6 rounded-lg shadow-sm mt-4">
                 <p className="text-gray-600 mb-4">
                    {t('dataManagementDescription')}
                 </p>
                 <button
                    onClick={handleClear}
                    className="w-full bg-red-500 text-white font-bold py-2 px-4 rounded-lg hover:bg-red-600 transition-colors"
                 >
                    {t('clearData')}
                 </button>
            </div>
       </div>
    </div>
  );
};

export default AccountScreen;
