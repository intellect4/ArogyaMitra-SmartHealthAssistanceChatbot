import React, { useState, useRef, useEffect } from 'react';
import { getMoodAnalysis } from '../services/geminiService';
import useTranslation from '../hooks/useTranslation';

interface CameraModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const CloseIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
    </svg>
);

const CameraModal: React.FC<CameraModalProps> = ({ isOpen, onClose }) => {
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [analysisResult, setAnalysisResult] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { t } = useTranslation();

  const startCamera = async () => {
    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user' } });
      setStream(mediaStream);
      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream;
      }
    } catch (err) {
      console.error("Error accessing camera:", err);
      setError(t('cameraError'));
    }
  };

  const stopCamera = () => {
    stream?.getTracks().forEach(track => track.stop());
    setStream(null);
  };
  
  useEffect(() => {
    if (isOpen) {
      startCamera();
    } else {
      stopCamera();
      // Reset state when closing
      setAnalysisResult('');
      setError('');
    }
    
    return () => {
        stopCamera();
    }
  }, [isOpen]);

  const handleCaptureAndAnalyze = async () => {
    if (!videoRef.current || !canvasRef.current) return;
    setIsLoading(true);
    setAnalysisResult('');
    setError('');

    const video = videoRef.current;
    const canvas = canvasRef.current;
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    const context = canvas.getContext('2d');
    context?.drawImage(video, 0, 0, canvas.width, canvas.height);

    const imageDataUrl = canvas.toDataURL('image/jpeg');
    
    try {
      const result = await getMoodAnalysis(imageDataUrl);
      setAnalysisResult(result);
    } catch (err) {
      setError('Sorry, I was unable to analyze the image. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4" aria-modal="true" role="dialog">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-md mx-auto overflow-hidden">
        <div className="p-4 flex justify-between items-center border-b">
          <h2 className="text-lg font-bold text-gray-800">{t('moodAnalyzer')}</h2>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-800" aria-label={t('closeCamera')}>
            <CloseIcon />
          </button>
        </div>
        
        <div className="p-6">
          {error && <p className="text-red-600 bg-red-50 p-3 rounded-lg mb-4">{error}</p>}
          
          <div className="relative bg-gray-200 rounded-lg overflow-hidden w-full aspect-square mb-4">
            <video ref={videoRef} autoPlay playsInline className="w-full h-full object-cover" />
            <canvas ref={canvasRef} className="hidden" />
          </div>

          {analysisResult && (
            <div className="bg-teal-50 border border-teal-200 text-teal-800 p-4 rounded-lg text-center">
              <p>{analysisResult}</p>
            </div>
          )}

          {isLoading && (
             <div className="flex items-center justify-center space-x-2 pt-2">
                <p className="text-gray-600">{t('analyzing')}...</p>
                <div className="h-2.5 w-2.5 bg-teal-500 rounded-full animate-pulse delay-0"></div>
                <div className="h-2.5 w-2.5 bg-teal-500 rounded-full animate-pulse delay-150"></div>
                <div className="h-2.5 w-2.5 bg-teal-500 rounded-full animate-pulse delay-300"></div>
            </div>
          )}
        </div>

        <div className="p-4 bg-gray-50 border-t">
          <button
            onClick={handleCaptureAndAnalyze}
            disabled={isLoading || !stream}
            className="w-full bg-teal-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-teal-700 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed"
          >
            {isLoading ? `${t('analyzing')}...` : t('captureAndAnalyze')}
          </button>
        </div>
      </div>
    </div>
  );
};

export default CameraModal;