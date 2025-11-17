import React, { useState } from 'react';
import { ChatMessage, TriageLevel } from '../types';
import BotIcon from './icons/BotIcon';
import UserIcon from './icons/UserIcon';
import SpeakerIcon from './icons/SpeakerIcon';
import { playElevenLabsAudio } from '../services/ttsService';
import useTranslation from '../hooks/useTranslation';

interface ChatBubbleProps {
  message: ChatMessage;
  onSendMessage: (text: string, image?: string) => void;
}

const LoadingBubble: React.FC = () => (
  <div className="flex items-start gap-3">
    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-teal-600">
      <BotIcon />
    </div>
    <div className="flex items-center space-x-2 pt-2">
        <div className="h-2.5 w-2.5 bg-gray-400 rounded-full animate-pulse delay-0"></div>
        <div className="h-2.5 w-2.5 bg-gray-400 rounded-full animate-pulse delay-150"></div>
        <div className="h-2.5 w-2.5 bg-gray-400 rounded-full animate-pulse delay-300"></div>
    </div>
  </div>
);

const TriagePill: React.FC<{ level: TriageLevel }> = ({ level }) => {
  const { t } = useTranslation();
  const styles = {
    [TriageLevel.HomeCare]: 'bg-green-100 text-green-800 border-green-200',
    [TriageLevel.SeeDoctor]: 'bg-yellow-100 text-yellow-800 border-yellow-200',
    [TriageLevel.Emergency]: 'bg-red-100 text-red-800 border-red-200 animate-pulse',
  };
  const text = {
    [TriageLevel.HomeCare]: t('triageHomeCare'),
    [TriageLevel.SeeDoctor]: t('triageSeeDoctor'),
    [TriageLevel.Emergency]: t('triageEmergency'),
  };
  return (
    <span className={`px-2.5 py-1 text-sm font-medium rounded-full border ${styles[level]}`}>
      {text[level]}
    </span>
  );
};

const ChatBubble: React.FC<ChatBubbleProps> = ({ message, onSendMessage }) => {
  const { role, text, image, structuredResponse, isLoading } = message;
  const [isSpeaking, setIsSpeaking] = useState(false);
  const { t } = useTranslation();

  if (isLoading) {
    return <LoadingBubble />;
  }
  
  const handleTTS = async () => {
    if (structuredResponse?.tts_text && !isSpeaking) {
      setIsSpeaking(true);
      try {
        await playElevenLabsAudio(structuredResponse.tts_text, structuredResponse.triage);
      } catch (error) {
        console.error("TTS playback failed:", error);
        alert("Sorry, there was an issue playing the audio.");
      } finally {
        setIsSpeaking(false);
      }
    }
  };

  const requestLocation = (query: string) => {
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        const prompt = `Using my current location (around latitude ${latitude}, longitude ${longitude}), find clinics for: "${query}"`;
        onSendMessage(prompt);
      },
      (error: GeolocationPositionError) => {
        let errorMessage = "Could not get your location. Please ensure location services are enabled and try again.";

        if (error.message.toLowerCase().includes("permissions policy")) {
            errorMessage = "Geolocation has been blocked by your browser's security policy. This can happen in sandboxed environments. Please try opening the app in a new tab or window.";
        } else {
            switch (error.code) {
                case error.PERMISSION_DENIED:
                    errorMessage = "You denied the request for location access. To use this feature in the future, please enable location permissions in your browser settings.";
                    break;
                case error.POSITION_UNAVAILABLE:
                    errorMessage = "Location information is unavailable. Please check your network connection or try again later.";
                    break;
                case error.TIMEOUT:
                    errorMessage = "The request to get your location timed out. Please try again.";
                    break;
            }
        }
        console.error("Geolocation error:", error.message);
        alert(errorMessage);
        onSendMessage(`Find clinics for: "${query}"`); // Fallback
      }
    );
  };

  const handleFindClinics = async (query: string) => {
    if (!navigator.geolocation) {
      alert("Geolocation is not supported by your browser or is blocked in this environment (e.g., it's not a secure HTTPS site).");
      onSendMessage(`Find clinics for: "${query}"`);
      return;
    }

    try {
      const permissionStatus = await navigator.permissions.query({ name: 'geolocation' });

      if (permissionStatus.state === 'granted') {
        requestLocation(query);
      } else if (permissionStatus.state === 'prompt') {
        requestLocation(query);
      } else if (permissionStatus.state === 'denied') {
        alert("Location access has been blocked. To use this feature, please go to your browser's site settings and allow location access for this page.");
        onSendMessage(`Find clinics for: "${query}"`); // Fallback to a generic search
      }
    } catch (error) {
      if (error instanceof Error && error.message.toLowerCase().includes("permissions policy")) {
            alert("Geolocation has been blocked by your browser's security policy. This can happen in sandboxed environments. Please try opening the app in a new tab or window.");
            onSendMessage(`Find clinics for: "${query}"`); // Fallback
      } else {
          console.error("Permissions API error or not supported:", error);
          requestLocation(query); // Fallback to the original method
      }
    }
  };

  const isUser = role === 'user';

  return (
    <div className={`flex items-start gap-3 ${isUser ? 'flex-row-reverse' : ''}`}>
      <div
        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${
          isUser ? 'bg-indigo-600' : 'bg-teal-600'
        }`}
      >
        {isUser ? <UserIcon /> : <BotIcon />}
      </div>
      <div className={`flex flex-col gap-2 ${isUser ? 'items-end' : 'items-start'}`}>
        <div
          className={`max-w-xl rounded-2xl p-4 ${
            isUser ? 'bg-indigo-600 text-white rounded-br-none' : 'bg-white text-gray-800 rounded-bl-none shadow-sm'
          }`}
        >
          {image && <img src={image} alt="User upload" className="mb-3 rounded-lg max-h-64" />}
          {isUser ? (
             <p className="text-base text-white">{text}</p>
          ) : (
            structuredResponse ? (
              <div className="space-y-4">
                <div className="flex justify-between items-start">
                  <h3 className="text-lg font-bold text-teal-700">{t('chatBubbleTitle')}</h3>
                   <button 
                      onClick={handleTTS} 
                      disabled={isSpeaking}
                      className="text-gray-500 hover:text-teal-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed ml-4"
                      aria-label={t('playAudio')}
                    >
                      <SpeakerIcon className="w-5 h-5"/>
                   </button>
                </div>
                <p className="text-base italic">"{structuredResponse.summary}"</p>
                
                {structuredResponse.triage && <TriagePill level={structuredResponse.triage} />}

                {structuredResponse.emergency_signs?.length > 0 && (
                  <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
                    <h4 className="font-semibold text-red-800">🚨 {t('emergencySigns')}</h4>
                    <ul className="list-disc list-inside text-red-700 mt-1">
                      {structuredResponse.emergency_signs.map((sign, i) => <li key={i}>{sign}</li>)}
                    </ul>
                  </div>
                )}
                
                {structuredResponse.recommended_steps?.length > 0 && (
                  <div>
                    <h4 className="font-semibold">{t('recommendedSteps')}</h4>
                    <ul className="list-disc list-inside text-gray-600 mt-1 space-y-1">
                      {structuredResponse.recommended_steps.map((step, i) => <li key={i}>{step}</li>)}
                    </ul>
                  </div>
                )}

                {structuredResponse.possible_causes?.length > 0 && (
                  <div>
                    <h4 className="font-semibold">{t('possibleCauses')}</h4>
                    <p className="text-gray-600 mt-1">{structuredResponse.possible_causes.join(', ')}</p>
                  </div>
                )}

                {structuredResponse.nearby_clinics_query && (
                    <button 
                        onClick={() => handleFindClinics(structuredResponse.nearby_clinics_query!)}
                        className="w-full text-left px-4 py-2 bg-teal-50 border border-teal-200 text-teal-700 font-semibold rounded-lg hover:bg-teal-100 transition-colors"
                    >
                        {t('findClinics')}
                    </button>
                )}
                 
                <div className="pt-3 border-t border-gray-200">
                    <p className="text-xs text-gray-500">
                        {t('confidence')}: { (structuredResponse.confidence * 100).toFixed(0) }% ({structuredResponse.confidence_reason})
                    </p>
                    <p className="text-xs text-gray-500 mt-2">
                        <strong>{t('disclaimerTitle')}:</strong> {t('disclaimerText')}
                    </p>
                </div>

              </div>
            ) : <p className="text-base">{text}</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default ChatBubble;