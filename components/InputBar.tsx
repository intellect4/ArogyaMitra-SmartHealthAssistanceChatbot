import React, { useState, useRef, useEffect } from 'react';
import MicIcon from './icons/MicIcon';
import SendIcon from './icons/SendIcon';
import PaperclipIcon from './icons/PaperclipIcon';
import CameraIcon from './icons/CameraIcon';
import useTranslation from '../hooks/useTranslation';

// Type definitions for the Web Speech API
interface SpeechRecognition extends EventTarget {
  continuous: boolean;
  interimResults: boolean;
  lang: string;
  onstart: () => void;
  onend: () => void;
  onresult: (event: any) => void;
  start: () => void;
  stop: () => void;
}
declare global {
  interface Window {
    SpeechRecognition: new () => SpeechRecognition;
    webkitSpeechRecognition: new () => SpeechRecognition;
  }
}

interface InputBarProps {
  onSendMessage: (text: string, image?: string) => void;
  isLoading: boolean;
  onCameraClick: () => void;
}

const InputBar: React.FC<InputBarProps> = ({ onSendMessage, isLoading, onCameraClick }) => {
  const [text, setText] = useState('');
  const [image, setImage] = useState<string | null>(null);
  const [isRecording, setIsRecording] = useState(false);
  const recognitionRef = useRef<SpeechRecognition | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { t, language } = useTranslation();

  useEffect(() => {
    const SpeechRecognitionAPI = window.SpeechRecognition || window.webkitSpeechRecognition;
    
    if (SpeechRecognitionAPI) {
      const recognition = new SpeechRecognitionAPI();
      recognition.continuous = false;
      recognition.interimResults = true;
      // Set recognition language based on app language
      const langMap: { [key: string]: string } = { en: 'en-US', hi: 'hi-IN', kn: 'kn-IN' };
      recognition.lang = langMap[language] || 'en-US';

      recognition.onstart = () => setIsRecording(true);
      recognition.onend = () => setIsRecording(false);
      recognition.onresult = (event) => {
        let interimTranscript = '';
        let finalTranscript = '';
        for (let i = event.resultIndex; i < event.results.length; ++i) {
          if (event.results[i].isFinal) {
            finalTranscript += event.results[i][0].transcript;
          } else {
            interimTranscript += event.results[i][0].transcript;
          }
        }
        setText(finalTranscript + interimTranscript);
      };
      recognitionRef.current = recognition;
    }
  }, [language]);

  const handleMicClick = () => {
    if (recognitionRef.current) {
      if (isRecording) {
        recognitionRef.current.stop();
      } else {
        recognitionRef.current.start();
      }
    } else {
      alert("Speech recognition is not supported in your browser.");
    }
  };

  const handleSend = () => {
    if (text.trim() || image) {
      onSendMessage(text.trim(), image || undefined);
      setText('');
      setImage(null);
      if (fileInputRef.current) {
          fileInputRef.current.value = "";
      }
    }
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="bg-white p-4 border-t border-gray-200">
      {image && (
        <div className="relative w-24 h-24 mb-2">
          <img src={image} alt="Preview" className="w-full h-full object-cover rounded-lg" />
          <button
            onClick={() => {
                setImage(null);
                if (fileInputRef.current) fileInputRef.current.value = "";
            }}
            className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full h-6 w-6 flex items-center justify-center text-xs font-bold"
          >
            X
          </button>
        </div>
      )}
      <div className="flex items-center bg-gray-100 rounded-xl p-2">
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && !e.shiftKey ? (e.preventDefault(), handleSend()) : null}
          placeholder={t('inputPlaceholder')}
          className="flex-grow bg-transparent focus:outline-none px-3"
          disabled={isLoading}
        />
        <input type="file" accept="image/*" ref={fileInputRef} onChange={handleFileChange} className="hidden" />
        
        <button onClick={() => fileInputRef.current?.click()} className="p-2 text-gray-500 hover:text-teal-600" disabled={isLoading} aria-label={t('attachImage')}>
          <PaperclipIcon />
        </button>
        <button onClick={onCameraClick} className="p-2 text-gray-500 hover:text-teal-600" disabled={isLoading} aria-label={t('openCamera')}>
            <CameraIcon />
        </button>
        <button onClick={handleMicClick} className={`p-2 ${isRecording ? 'text-red-500 animate-pulse' : 'text-gray-500 hover:text-teal-600'}`} disabled={isLoading} aria-label={t('useMic')}>
          <MicIcon />
        </button>
        <button onClick={handleSend} className="p-2 text-white bg-teal-600 rounded-lg ml-2 hover:bg-teal-700 disabled:bg-gray-400" disabled={isLoading || (!text.trim() && !image)} aria-label={t('sendMessage')}>
          <SendIcon />
        </button>
      </div>
    </div>
  );
};

export default InputBar;