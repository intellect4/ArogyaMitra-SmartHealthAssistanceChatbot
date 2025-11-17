import { ELEVENLABS_API_KEY, ELEVENLABS_VOICE_ID } from '../constants';
import { TriageLevel } from '../types';

const getVoiceSettings = (triageLevel?: TriageLevel) => {
  const baseSettings = {
    similarity_boost: 0.75,
  };

  switch (triageLevel) {
    case TriageLevel.Emergency:
      // More stable, clear, and direct for urgent messages.
      return { ...baseSettings, stability: 0.6 };
    case TriageLevel.SeeDoctor:
       // A balanced, default tone for moderate advice.
      return { ...baseSettings, stability: 0.5 };
    case TriageLevel.HomeCare:
      // More expressive and empathetic for reassuring home care advice.
      return { ...baseSettings, stability: 0.4 };
    default:
      // Default to a balanced tone if triage level is not specified.
      return { ...baseSettings, stability: 0.5 };
  }
};


export const playElevenLabsAudio = async (text: string, triageLevel?: TriageLevel): Promise<void> => {
  if (!text.trim() || !ELEVENLABS_API_KEY || !ELEVENLABS_VOICE_ID) {
    console.warn("Skipping TTS: Missing text or ElevenLabs configuration.");
    return;
  }

  const url = `https://api.elevenlabs.io/v1/text-to-speech/${ELEVENLABS_VOICE_ID}`;
  
  const headers = {
    "Accept": "audio/mpeg",
    "Content-Type": "application/json",
    "xi-api-key": ELEVENLABS_API_KEY,
  };

  const body = JSON.stringify({
    text: text,
    model_id: "eleven_multilingual_v2",
    voice_settings: getVoiceSettings(triageLevel),
  });

  try {
    const response = await fetch(url, {
      method: 'POST',
      headers: headers,
      body: body,
    });

    if (!response.ok) {
      const errorBody = await response.text();
      throw new Error(`ElevenLabs API request failed with status ${response.status}: ${errorBody}`);
    }

    const audioBlob = await response.blob();
    const audioUrl = URL.createObjectURL(audioBlob);
    const audio = new Audio(audioUrl);
    
    await new Promise<void>((resolve, reject) => {
      audio.onended = () => {
        URL.revokeObjectURL(audioUrl);
        resolve();
      };
      audio.onerror = (e) => {
        URL.revokeObjectURL(audioUrl);
        console.error("Audio playback error:", e);
        reject(new Error("Failed to play audio."));
      };
      audio.play().catch(e => {
        URL.revokeObjectURL(audioUrl);
        reject(e);
      });
    });

  } catch (error) {
    console.error("Error fetching or playing ElevenLabs audio:", error);
    throw error;
  }
};