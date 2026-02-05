import { useEffect, useState } from 'react';
import { Sparkles, Eye, Moon, Star } from 'lucide-react';

interface AnalysisLoadingAnimationProps {
  message?: string;
  stage?: string;
}

export function AnalysisLoadingAnimation({ 
  message = 'Analiz yapılıyor...',
  stage
}: AnalysisLoadingAnimationProps) {
  const [dots, setDots] = useState('');
  const [pulseIndex, setPulseIndex] = useState(0);
  const [progressStage, setProgressStage] = useState(0);

  // Default stages if not provided
  const defaultStages = [
    'Metin analiz ediliyor',
    'Anlam çıkarılıyor',
    'Yorum oluşturuluyor'
  ];

  const currentStage = stage || defaultStages[progressStage];

  useEffect(() => {
    const dotsInterval = setInterval(() => {
      setDots(prev => (prev.length >= 3 ? '' : prev + '.'));
    }, 500);

    const pulseInterval = setInterval(() => {
      setPulseIndex(prev => (prev + 1) % 4);
    }, 800);

    // Auto-cycle through stages if no external stage provided
    let stageInterval: NodeJS.Timeout | null = null;
    if (!stage) {
      stageInterval = setInterval(() => {
        setProgressStage(prev => (prev + 1) % defaultStages.length);
      }, 2500);
    }

    return () => {
      clearInterval(dotsInterval);
      clearInterval(pulseInterval);
      if (stageInterval) clearInterval(stageInterval);
    };
  }, [stage]);

  return (
    <div className="relative w-full py-12 px-6 flex flex-col items-center justify-center bg-gradient-to-br from-purple-100/50 via-pink-100/50 to-lavender-100/50 rounded-2xl border-2 border-primary/30 shadow-2xl overflow-hidden">
      {/* Animated background particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-purple-400 rounded-full animate-float opacity-60" style={{ animationDelay: '0s' }} />
        <div className="absolute top-1/3 right-1/4 w-3 h-3 bg-pink-400 rounded-full animate-float opacity-50" style={{ animationDelay: '0.5s' }} />
        <div className="absolute bottom-1/4 left-1/3 w-2 h-2 bg-lavender-400 rounded-full animate-float opacity-70" style={{ animationDelay: '1s' }} />
        <div className="absolute bottom-1/3 right-1/3 w-3 h-3 bg-purple-300 rounded-full animate-float opacity-40" style={{ animationDelay: '1.5s' }} />
      </div>

      {/* Central mystical eye animation */}
      <div className="relative mb-8">
        <div className="relative w-32 h-32 flex items-center justify-center">
          {/* Outer rotating ring */}
          <div className="absolute inset-0 rounded-full border-4 border-primary/30 animate-spin-slow" />
          
          {/* Middle pulsing ring */}
          <div className="absolute inset-4 rounded-full border-2 border-primary/40 animate-pulse" />
          
          {/* Inner glow */}
          <div className="absolute inset-8 rounded-full bg-gradient-to-br from-purple-400/30 to-pink-400/30 animate-glow" />
          
          {/* Central eye icon */}
          <div className="relative z-10 w-16 h-16 flex items-center justify-center bg-white/90 rounded-full shadow-2xl">
            <Eye className="w-8 h-8 text-primary animate-pulse" />
          </div>
        </div>

        {/* Orbiting mystical symbols */}
        <div className="absolute inset-0 animate-spin-slow">
          <Sparkles 
            className={`absolute top-0 left-1/2 -translate-x-1/2 w-5 h-5 text-purple-500 transition-all duration-300 ${pulseIndex === 0 ? 'scale-125 opacity-100' : 'scale-100 opacity-60'}`} 
          />
        </div>
        <div className="absolute inset-0 animate-spin-slow" style={{ animationDelay: '-0.75s' }}>
          <Moon 
            className={`absolute top-0 left-1/2 -translate-x-1/2 w-5 h-5 text-pink-500 transition-all duration-300 ${pulseIndex === 1 ? 'scale-125 opacity-100' : 'scale-100 opacity-60'}`} 
          />
        </div>
        <div className="absolute inset-0 animate-spin-slow" style={{ animationDelay: '-1.5s' }}>
          <Star 
            className={`absolute top-0 left-1/2 -translate-x-1/2 w-5 h-5 text-lavender-500 transition-all duration-300 ${pulseIndex === 2 ? 'scale-125 opacity-100' : 'scale-100 opacity-60'}`} 
          />
        </div>
        <div className="absolute inset-0 animate-spin-slow" style={{ animationDelay: '-2.25s' }}>
          <Sparkles 
            className={`absolute top-0 left-1/2 -translate-x-1/2 w-5 h-5 text-purple-400 transition-all duration-300 ${pulseIndex === 3 ? 'scale-125 opacity-100' : 'scale-100 opacity-60'}`} 
          />
        </div>
      </div>

      {/* Loading message */}
      <div className="relative z-10 text-center space-y-3">
        <h3 className="text-xl md:text-2xl font-bold bg-gradient-to-r from-purple-700 via-pink-600 to-lavender-700 bg-clip-text text-transparent">
          {message}{dots}
        </h3>
        
        {/* Multi-stage progress indicator */}
        <div className="mt-4 space-y-2">
          <p className="text-base md:text-lg font-semibold text-gray-700 animate-pulse">
            {currentStage}...
          </p>
          <p className="text-sm text-gray-600 max-w-md mx-auto">
            Yapay zeka motorumuz çalışıyor, lütfen bekleyin
          </p>
        </div>
      </div>

      {/* Progress indicator bars with stage-based animation */}
      <div className="relative z-10 mt-8 w-full max-w-xs space-y-2">
        <div className="h-1 bg-gray-200 rounded-full overflow-hidden">
          <div 
            className={`h-full bg-gradient-to-r from-purple-500 to-pink-500 rounded-full transition-all duration-500 ${
              progressStage >= 0 || stage ? 'animate-shimmer' : ''
            }`} 
            style={{ 
              width: progressStage >= 0 || stage ? '100%' : '0%',
            }} 
          />
        </div>
        <div className="h-1 bg-gray-200 rounded-full overflow-hidden">
          <div 
            className={`h-full bg-gradient-to-r from-pink-500 to-lavender-500 rounded-full transition-all duration-500 ${
              progressStage >= 1 || stage ? 'animate-shimmer' : ''
            }`} 
            style={{ 
              width: progressStage >= 1 || stage ? '100%' : '0%',
              animationDelay: '0.3s' 
            }} 
          />
        </div>
        <div className="h-1 bg-gray-200 rounded-full overflow-hidden">
          <div 
            className={`h-full bg-gradient-to-r from-lavender-500 to-purple-500 rounded-full transition-all duration-500 ${
              progressStage >= 2 || stage ? 'animate-shimmer' : ''
            }`} 
            style={{ 
              width: progressStage >= 2 || stage ? '100%' : '0%',
              animationDelay: '0.6s' 
            }} 
          />
        </div>
      </div>

      {/* Mystical text */}
      <div className="relative z-10 mt-6 text-xs text-gray-500 italic">
        Mistik güçler ve yapay zeka birlikte çalışıyor...
      </div>
    </div>
  );
}
