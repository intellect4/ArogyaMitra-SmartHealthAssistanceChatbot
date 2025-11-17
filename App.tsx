import React, { useState, useEffect, useRef } from 'react';
import { ChatMessage, ArogyaMitraResponse, Screen } from './types';
import { getAIAssistantResponse } from './services/geminiService';
import ChatBubble from './components/ChatBubble';
import InputBar from './components/InputBar';
import QuickPhrases from './components/QuickPhrases';
import CameraModal from './components/CameraModal';
import CalendarScreen from './components/CalendarScreen';
import BotIcon from './components/icons/BotIcon';
import ArogyaMitraLogo from './components/icons/ArogyaMitraLogo';
import BreathingExerciseScreen from './components/BreathingExerciseScreen';
import ScanReportScreen from './components/ScanReportScreen';
import FirstAidGuideScreen from './components/FirstAidGuideScreen';
import MedicationRemindersScreen from './components/MedicationRemindersScreen';
import AccountScreen from './components/AccountScreen';
import usePersistentState from './hooks/usePersistentState';
import useTranslation from './hooks/useTranslation';


// --- START: ICONS ---
const HomeIcon = ({ className = "h-6 w-6" }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
    </svg>
);
const CalendarIcon = ({ className = "h-6 w-6" }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
    </svg>
);
const MessageIcon = ({ className = "h-6 w-6" }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M17 8h2a2 2 0 012 2v6a2 2 0 01-2 2h-2v4l-4-4H9a2 2 0 01-2-2V7a2 2 0 012-2h4M5 8h2m-2 4h2" />
    </svg>
);
const AccountIcon = ({ className = "h-6 w-6" }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
    </svg>
);
const BackIcon = ({ className = "h-6 w-6" }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
    </svg>
);
// --- END: ICONS ---


// --- START: SCREENS & LAYOUT ---

const SplashScreen = () => (
    <div className="h-full w-full flex flex-col justify-center items-center bg-white">
        <ArogyaMitraLogo className="h-32 w-32" />
    </div>
);


const GetStartedScreen = ({ onGetStarted }: { onGetStarted: () => void }) => {
    const { t } = useTranslation();
    return (
        <div 
            className="h-full w-full flex flex-col justify-end bg-cover bg-center"
            style={{ backgroundImage: 'url(https://images.pexels.com/photos/4173251/pexels-photo-4173251.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2)' }}
        >
            <div className="absolute inset-0 bg-black/40"></div>
            <div className="relative z-10 p-8 text-center flex-grow flex flex-col justify-center items-center">
                <h1 className="text-5xl font-bold text-white leading-tight">{t('welcomeTitle1')}</h1>
                <h2 className="text-5xl font-bold text-cyan-300">{t('welcomeTitle2')}</h2>
                <p className="text-white/90 mt-4 max-w-sm">{t('welcomeSubtitle')}</p>
            </div>
            <div className="relative z-10 p-8">
                <button
                    onClick={onGetStarted}
                    className="w-full bg-teal-500 text-white font-bold py-4 px-6 rounded-xl text-lg hover:bg-teal-600 transition-transform transform hover:scale-105 shadow-lg"
                >
                    {t('getStarted')}
                </button>
            </div>
        </div>
    );
};

const HomeScreen = ({ userName, onNavigate }: { userName: string, onNavigate: (screen: Screen) => void }) => {
    const { t } = useTranslation();
    const features = [
        { name: t('symptomChecker'), icon: '🩺', screen: 'chat' as Screen },
        { name: t('scanReport'), icon: '📷', screen: 'scanReport' as Screen },
        { name: t('firstAidGuide'), icon: '🩹', screen: 'firstAid' as Screen },
        { name: t('breathingExercise'), icon: '🌬️', screen: 'breathing' as Screen },
        { name: t('medicationReminders'), icon: '💊', screen: 'medicationReminders' as Screen },
        { name: t('findClinics'), icon: '🏥', screen: 'chat' as Screen },
    ];
    
    return (
        <div className="p-6 bg-gray-50 space-y-6">
            <header className="flex justify-between items-center">
                <h1 className="text-3xl font-bold text-gray-800">{t('hello')}, {userName}!</h1>
                <div className="w-10 h-10 bg-gray-200 rounded-full"></div>
            </header>
            
            <div onClick={() => onNavigate('chat')} className="bg-teal-600 text-white p-5 rounded-2xl flex justify-between items-center cursor-pointer shadow-lg hover:shadow-xl transition-shadow">
                <div>
                    <h2 className="font-bold text-lg">{t('homeHeaderTitle')}</h2>
                    <p className="text-sm opacity-90">{t('homeHeaderSubtitle')}</p>
                </div>
                <div className="bg-white/30 rounded-full p-2">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
                </div>
            </div>

            <div>
                <h3 className="text-xl font-bold text-gray-800 mb-4">{t('features')}</h3>
                <div className="grid grid-cols-3 gap-4 text-center">
                    {features.map(f => (
                        <div key={f.name} onClick={() => onNavigate(f.screen)} className="bg-white p-4 rounded-xl shadow-sm hover:shadow-md transition-shadow cursor-pointer">
                            <div className="text-3xl mb-2">{f.icon}</div>
                            <p className="text-xs font-medium text-gray-600">{f.name}</p>
                        </div>
                    ))}
                </div>
            </div>

             <div>
                <h3 className="text-xl font-bold text-gray-800 mb-4">{t('upcomingAppointments')}</h3>
                <div className="bg-white p-6 rounded-xl shadow-sm text-center">
                    <p className="text-gray-500">{t('noUpcomingAppointments')}</p>
                </div>
            </div>
        </div>
    )
};

const ChatScreen: React.FC = () => {
  const { t, language } = useTranslation();
  
  const getInitialWelcomeMessage = (): ChatMessage => ({
    id: 'init-1', role: 'assistant', text: t('welcomeMessage'),
    structuredResponse: {
      summary: t('welcomeMessage'),
      reply_text: '', follow_up_questions: [], possible_causes: [], recommended_steps: [], emergency_signs: [], triage: 'home_care' as any, confidence: 1, confidence_reason: 'Initial greeting', 
      speakable_phrases: (t('initialQuickPhrases') as unknown as string[]) || [], 
      shareable_summary: '', tts_text: t('welcomeMessageTTS'), symptom_tags: [], nearby_clinics_query: '', metadata: { language: language, timestamp_utc: new Date().toISOString() }
    }
  });

  const [messages, setMessages] = usePersistentState<ChatMessage[]>('arogya-mitra-messages', []);
  const [quickPhrases, setQuickPhrases] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isCameraOpen, setIsCameraOpen] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);
  
  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(scrollToBottom, [messages]);
  
  useEffect(() => {
    if (messages.length === 0) {
        setMessages([getInitialWelcomeMessage()]);
    }
    // Update quick phrases from the last message or set initial ones
    const lastMessage = messages[messages.length - 1];
    if (lastMessage?.role === 'assistant' && lastMessage.structuredResponse?.speakable_phrases) {
      setQuickPhrases(lastMessage.structuredResponse.speakable_phrases);
    } else {
      setQuickPhrases((t('initialQuickPhrases') as unknown as string[]) || []);
    }
  }, [language]); // Rerun when language changes to update welcome message and phrases

  const handleSendMessage = async (text: string, image?: string) => {
    if (isLoading) return;
    const userMessage: ChatMessage = { id: `user-${Date.now()}`, role: 'user', text: text, image: image };
    setMessages((prev) => [...prev, userMessage]);
    setIsLoading(true);

    const loadingBubble: ChatMessage = { id: `loading-${Date.now()}`, role: 'assistant', text: '', isLoading: true };
    setMessages((prev) => [...prev, loadingBubble]);

    try {
      const response: ArogyaMitraResponse = await getAIAssistantResponse(text, image, language);
      const assistantMessage: ChatMessage = { id: `assistant-${Date.now()}`, role: 'assistant', text: response.reply_text, structuredResponse: response };
      setMessages((prev) => prev.filter(m => !m.isLoading).concat(assistantMessage));
      setQuickPhrases(response.speakable_phrases || []);
    } catch (error) {
      console.error(error);
      const errorMessage: ChatMessage = { id: `error-${Date.now()}`, role: 'assistant', text: 'I am sorry, but I encountered an error. Please try again.' };
      setMessages((prev) => prev.filter(m => !m.isLoading).concat(errorMessage));
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
        <div className="flex flex-col lg:flex-row h-full w-full lg:gap-6 lg:p-6">
            <div className="flex flex-col h-[80%] lg:h-full lg:flex-1 bg-gray-50 lg:rounded-2xl shadow-lg overflow-hidden">
                <header className="p-4 border-b bg-white/80 backdrop-blur-sm flex items-center space-x-3">
                    <div className="bg-teal-600 p-2 rounded-full">
                        <BotIcon className="h-5 w-5 text-white" />
                    </div>
                    <div>
                        <h1 className="text-xl font-bold text-teal-700">Arogya Mitra</h1>
                        <p className="text-sm text-gray-500">{t('appSubtitle')}</p>
                    </div>
                </header>
                <main className="flex-1 p-6 space-y-6 overflow-y-auto">
                    {messages.map((msg) => (
                    <ChatBubble key={msg.id} message={msg} onSendMessage={handleSendMessage} />
                    ))}
                    <div ref={chatEndRef} />
                </main>
                <InputBar onSendMessage={handleSendMessage} isLoading={isLoading} onCameraClick={() => setIsCameraOpen(true)} />
            </div>
            
            <div className="h-[20%] lg:h-full w-full lg:w-1/3">
                <QuickPhrases phrases={quickPhrases} onPhraseClick={(phrase) => handleSendMessage(phrase)} />
            </div>
        </div>
        <CameraModal isOpen={isCameraOpen} onClose={() => setIsCameraOpen(false)} />
    </>
  );
};


const Footer = ({ currentScreen, onNavigate }: { currentScreen: Screen, onNavigate: (screen: Screen) => void }) => {
    const { t } = useTranslation();
    const navItems: { screen: Screen, label: string, icon: React.ReactNode }[] = [
        { screen: 'home', label: t('navHome'), icon: <HomeIcon /> },
        { screen: 'calendar', label: t('navCalendar'), icon: <CalendarIcon /> },
        { screen: 'chat', label: t('navChat'), icon: <ArogyaMitraLogo /> },
        { screen: 'messages', label: t('navMessages'), icon: <MessageIcon /> },
        { screen: 'account', label: t('navAccount'), icon: <AccountIcon /> },
    ];
    
    return (
        <footer className="w-full bg-white shadow-t-strong border-t border-gray-200">
            <nav className="flex justify-around items-end p-2">
                {navItems.map(item => {
                    const isActive = currentScreen === item.screen;
                    return (
                        <button key={item.screen} onClick={() => onNavigate(item.screen)} className="flex flex-col items-center justify-center text-center w-16 h-16 rounded-lg transition-colors">
                            {item.screen === 'chat' ? (
                                <div className={`absolute -top-6 p-3 bg-teal-600 text-white rounded-full shadow-lg border-4 border-white transition-transform transform ${isActive ? 'scale-110' : ''}`}>
                                    {item.icon}
                                </div>
                            ) : (
                                <div className={`transition-colors ${isActive ? 'text-teal-600' : 'text-gray-400'}`}>{item.icon}</div>
                            )}
                            <span className={`text-xs font-medium mt-1 transition-colors ${isActive ? 'text-teal-600' : 'text-gray-500'}`}>{item.label}</span>
                        </button>
                    )
                })}
            </nav>
        </footer>
    )
}

interface ScreenWrapperProps {
  title: string;
  onBack: () => void;
  children: React.ReactNode;
}

const ScreenWrapper: React.FC<ScreenWrapperProps> = ({ title, onBack, children }) => (
    <div className="h-full w-full flex flex-col">
        <header className="p-4 border-b bg-white/80 backdrop-blur-sm flex items-center space-x-3 sticky top-0 z-10">
            <button onClick={onBack} className="p-2 text-gray-600 hover:text-teal-600 rounded-full">
                <BackIcon />
            </button>
            <h1 className="text-xl font-bold text-gray-800">{title}</h1>
        </header>
        <main className="flex-1 overflow-y-auto">
            {children}
        </main>
    </div>
);
// --- END: SCREENS & LAYOUT ---


// --- MAIN APP COMPONENT ---
const App: React.FC = () => {
    const [currentScreen, setCurrentScreen] = useState<Screen>('splash');
    const [userName, setUserName] = usePersistentState<string>('arogya-mitra-username', 'Isabella');
    const { t } = useTranslation();

    useEffect(() => {
        if (currentScreen === 'splash') {
            const timer = setTimeout(() => {
                setCurrentScreen('getStarted');
            }, 3000);
            return () => clearTimeout(timer);
        }
    }, [currentScreen]);

    const handleClearData = () => {
        if (confirm(t('clearDataConfirmation'))) {
            localStorage.clear();
            window.location.reload();
        }
    };

    const renderScreen = () => {
        switch (currentScreen) {
            case 'splash':
                 return <SplashScreen />;
            case 'home':
                return <HomeScreen userName={userName} onNavigate={setCurrentScreen} />;
            case 'chat':
                return <ChatScreen />;
            case 'calendar':
                return <CalendarScreen />;
            case 'breathing':
                return <ScreenWrapper title={t('breathingExercise')} onBack={() => setCurrentScreen('home')}><BreathingExerciseScreen /></ScreenWrapper>;
            case 'scanReport':
                return <ScreenWrapper title={t('scanReport')} onBack={() => setCurrentScreen('home')}><ScanReportScreen /></ScreenWrapper>;
            case 'firstAid':
                return <ScreenWrapper title={t('firstAidGuide')} onBack={() => setCurrentScreen('home')}><FirstAidGuideScreen onConsultAI={() => setCurrentScreen('chat')} /></ScreenWrapper>;
            case 'medicationReminders':
                return <ScreenWrapper title={t('medicationReminders')} onBack={() => setCurrentScreen('home')}><MedicationRemindersScreen /></ScreenWrapper>;
            case 'account':
                 return <AccountScreen userName={userName} setUserName={setUserName} onClearData={handleClearData} />;
            case 'messages':
                return <div className="p-8 text-center text-gray-600 h-full flex items-center justify-center">
                    <div className="text-center">
                        <h2 className="text-2xl font-bold mb-2">{t('comingSoon')}</h2>
                        <p>{t('featureInProgress')}</p>
                    </div>
                </div>;
            default:
                return <GetStartedScreen onGetStarted={() => setCurrentScreen('home')} />;
        }
    };
    
    if(currentScreen === 'chat') {
        return (
            <div className="h-screen w-screen bg-gray-100">
                <div className="h-full w-full flex flex-col">
                    <main className="flex-1 overflow-y-auto">
                       <ChatScreen />
                    </main>
                    <Footer currentScreen={currentScreen} onNavigate={setCurrentScreen} />
                </div>
            </div>
        )
    }

    return (
        <div className="h-screen w-screen bg-gray-100 font-sans">
            {(currentScreen === 'getStarted' || currentScreen === 'splash') ? (
                renderScreen()
            ) : (
                <div className="h-full w-full flex flex-col max-w-lg mx-auto bg-white shadow-2xl">
                    <div className="flex-1 overflow-y-auto">
                        {renderScreen()}
                    </div>
                    <Footer currentScreen={currentScreen} onNavigate={setCurrentScreen} />
                </div>
            )}
        </div>
    );
};

export default App;