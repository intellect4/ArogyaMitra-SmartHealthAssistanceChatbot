import React, { createContext, useState, ReactNode, useEffect } from 'react';
import usePersistentState from '../hooks/usePersistentState';

type Language = 'en' | 'hi' | 'kn';

interface LanguageContextType {
  language: Language;
  setLanguage: (language: Language) => void;
  t: (key: string) => string | any;
}

export const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

// A placeholder for translations while they are being fetched.
const initialTranslations = {
    en: {},
    hi: {},
    kn: {}
};

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguage] = usePersistentState<Language>('arogya-mitra-language', 'en');
  const [translations, setTranslations] = useState<any>(initialTranslations);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const fetchTranslations = async () => {
        try {
            // Fetch from absolute paths from the web root where index.html is served.
            const [enRes, hiRes, knRes] = await Promise.all([
                fetch('/locales/en.json'),
                fetch('/locales/hi.json'),
                fetch('/locales/kn.json')
            ]);
            
            // Check if all requests were successful
            const allOk = enRes.ok && hiRes.ok && knRes.ok;
            if (!allOk) {
                const failed = [enRes, hiRes, knRes].filter(r => !r.ok).map(r => r.url);
                throw new Error(`Failed to fetch translation files: ${failed.join(', ')}`);
            }

            // Parse all responses as JSON
            const [en, hi, kn] = await Promise.all([
                enRes.json(),
                hiRes.json(),
                knRes.json()
            ]);

            setTranslations({ en, hi, kn });
        } catch (error) {
            console.error("Failed to load translations:", error);
            // The app will continue to function, falling back to translation keys.
        } finally {
            setIsLoaded(true);
        }
    };
    fetchTranslations();
  }, []);

  const t = (key: string): string | any => {
    // During the loading state, or if a translation is missing, it's better to
    // return the key itself. This makes debugging easier and prevents empty UI elements.
    if (!isLoaded) {
      return key;
    }
    
    const langTranslations = translations[language] || {};
    const fallbackTranslations = translations['en'] || {};
    
    // Return translation in the selected language, fallback to English, or finally the key.
    return langTranslations[key] || fallbackTranslations[key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};
