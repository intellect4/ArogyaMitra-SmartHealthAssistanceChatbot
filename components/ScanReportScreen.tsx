import React, { useState, useRef } from 'react';
import { analyzeMedicalReport } from '../services/geminiService';
import useTranslation from '../hooks/useTranslation';

const ScanReportScreen: React.FC = () => {
  const [image, setImage] = useState<string | null>(null);
  const [result, setResult] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { t } = useTranslation();

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result as string;
        setImage(base64String);
        handleAnalyze(base64String);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAnalyze = async (imageData: string) => {
    setIsLoading(true);
    setResult('');
    setError('');
    try {
      const analysis = await analyzeMedicalReport(imageData);
      setResult(analysis);
    } catch (err) {
      setError(t('scanReportError'));
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="p-6 bg-gray-50 h-full overflow-y-auto">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gray-800">{t('scanReportTitle')}</h2>
        <p className="text-gray-600 mt-2">{t('scanReportSubtitle')}</p>
      </div>

      <div className="mt-6">
        <input type="file" accept="image/*" ref={fileInputRef} onChange={handleFileChange} className="hidden" />
        <button
          onClick={() => fileInputRef.current?.click()}
          disabled={isLoading}
          className="w-full bg-teal-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-teal-700 transition-colors disabled:bg-gray-400"
        >
          {image ? t('scanReportButton_again') : t('scanReportButton_initial')}
        </button>
      </div>

      {image && (
        <div className="mt-6 border-2 border-dashed border-gray-300 rounded-lg p-4">
          <img src={image} alt="Report preview" className="max-w-full max-h-64 mx-auto rounded-md" />
        </div>
      )}

      {isLoading && (
        <div className="mt-6 text-center">
          <p className="text-teal-700 font-semibold">{t('scanReportLoading')}</p>
        </div>
      )}

      {error && (
        <div className="mt-6 bg-red-100 border border-red-300 text-red-800 p-4 rounded-lg">
          <p>{error}</p>
        </div>
      )}

      {result && (
        <div className="mt-6 bg-white p-4 rounded-lg shadow-sm">
          <h3 className="text-lg font-bold text-gray-800 mb-2">{t('scanReportResultTitle')}</h3>
          <div className="text-gray-700 whitespace-pre-wrap">{result}</div>
        </div>
      )}
    </div>
  );
};

export default ScanReportScreen;