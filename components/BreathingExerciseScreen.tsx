import React, { useState, useEffect } from 'react';
import useTranslation from '../hooks/useTranslation';

const BreathingExerciseScreen: React.FC = () => {
  const { t } = useTranslation();
  const [phase, setPhase] = useState('getReady'); // getReady, inhale, hold, exhale
  const [text, setText] = useState(t('breathingGetReady'));
  const [counter, setCounter] = useState(3);

  const cycle = [
    { name: 'inhale', text: t('breathingInhale'), duration: 4 },
    { name: 'hold', text: t('breathingHold'), duration: 4 },
    { name: 'exhale', text: t('breathingExhale'), duration: 6 },
  ];

  useEffect(() => {
    let phaseIndex = 0;
    setText(t('breathingGetReady'));
    setCounter(3);

    const initialCountdown = setInterval(() => {
      setCounter(prev => {
        if (prev === 1) {
          clearInterval(initialCountdown);
          setPhase('inhale');
          setText(t('breathingInhale'));
          return 4;
        }
        return prev - 1;
      });
    }, 1000);

    let phaseTimer: number;
    const startCycle = () => {
      const currentPhase = cycle[phaseIndex];
      setPhase(currentPhase.name);
      setText(currentPhase.text);
      setCounter(currentPhase.duration);
      
      phaseTimer = window.setInterval(() => {
        setCounter(prev => {
          if (prev === 1) {
            phaseIndex = (phaseIndex + 1) % cycle.length;
            const nextPhase = cycle[phaseIndex];
            setPhase(nextPhase.name);
            setText(nextPhase.text);
            return nextPhase.duration;
          }
          return prev - 1;
        });
      }, 1000);
    };

    if (phase !== 'getReady') {
      clearInterval(initialCountdown);
      startCycle();
    }
    
    return () => {
      clearInterval(initialCountdown);
      clearInterval(phaseTimer);
    };
  }, [phase === 'getReady', t]);

  return (
    <div className="flex flex-col items-center justify-center h-full bg-teal-50 text-center p-4">
      <div 
        className="w-48 h-48 bg-teal-300 rounded-full flex items-center justify-center transition-transform duration-1000 ease-in-out transform"
        style={{
          transform: `scale(${phase === 'inhale' ? 1.5 : phase === 'hold' ? 1.5 : 1})`,
          transition: `transform ${phase === 'inhale' ? '4s' : phase === 'exhale' ? '6s' : '1s'} ease-in-out`
        }}
      >
        <div className="w-40 h-40 bg-teal-400 rounded-full flex items-center justify-center">
            <div className="text-center">
              <p className="text-3xl font-bold text-white">{text}</p>
              <p className="text-5xl font-bold text-white opacity-75">{counter}</p>
            </div>
        </div>
      </div>
      <p className="mt-8 text-lg text-teal-800">{t('breathingGuidance')}</p>
    </div>
  );
};

export default BreathingExerciseScreen;