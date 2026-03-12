import { useState, useEffect } from 'react';
import { ArrowLeft, Moon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

interface MoonCalendarSectionProps {
  onBackToHome: () => void;
}

const moonPhases = [
  {
    name: 'Yeni Ay',
    emoji: '🌑',
    description: 'Yeni başlangıçlar zamanı. Niyetlerinizi belirleyin ve yeni projeler başlatın.',
    energy: 'Yenilenme ve başlangıç enerjisi',
  },
  {
    name: 'İlk Dördün',
    emoji: '🌓',
    description: 'Büyüme ve gelişme dönemi. Planlarınızı hayata geçirin.',
    energy: 'Büyüme ve ilerleme enerjisi',
  },
  {
    name: 'Dolunay',
    emoji: '🌕',
    description: 'Tamamlanma ve bereket zamanı. Şükran ve kutlama dönemi.',
    energy: 'Bolluk ve tamamlanma enerjisi',
  },
  {
    name: 'Son Dördün',
    emoji: '🌗',
    description: 'Bırakma ve temizlenme zamanı. Artık size hizmet etmeyenleri bırakın.',
    energy: 'Arınma ve bırakma enerjisi',
  },
];

export function MoonCalendarSection({ onBackToHome }: MoonCalendarSectionProps) {
  const [currentPhase, setCurrentPhase] = useState(moonPhases[0]);

  useEffect(() => {
    // Simple moon phase calculation based on date
    const today = new Date();
    const dayOfMonth = today.getDate();
    const phaseIndex = Math.floor((dayOfMonth % 28) / 7);
    setCurrentPhase(moonPhases[phaseIndex]);
  }, []);

  return (
    <div className="min-h-screen space-y-8 max-w-4xl mx-auto">
      {/* Header */}
      <div className="flex items-center gap-4 animate-fade-in-scale">
        <Button
          onClick={onBackToHome}
          variant="ghost"
          size="icon"
          className="rounded-full hover:bg-slate-100/80 transition-all duration-300"
        >
          <ArrowLeft className="h-6 w-6 text-slate-600" />
        </Button>
        <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-slate-600 via-gray-500 to-zinc-600 bg-clip-text text-transparent">
          Ay Takvimi
        </h1>
      </div>

      {/* Current Phase Display */}
      <Card className="border-2 border-slate-200/60 shadow-mystical hover:shadow-glow-lg transition-all duration-500 animate-fade-in-scale bg-white/95 backdrop-blur-sm" style={{ animationDelay: '0.1s' }}>
        <CardContent className="p-0">
          <div className="relative bg-gradient-to-br from-slate-100/90 via-gray-50/70 to-zinc-50/70 p-12 md:p-16 min-h-[400px]">
            {/* Starry background effect */}
            <div className="absolute inset-0 overflow-hidden">
              {[...Array(20)].map((_, i) => (
                <div
                  key={i}
                  className="absolute w-1 h-1 bg-white/40 rounded-full animate-pulse"
                  style={{
                    top: `${Math.random() * 100}%`,
                    left: `${Math.random() * 100}%`,
                    animationDelay: `${Math.random() * 3}s`,
                    animationDuration: `${2 + Math.random() * 2}s`,
                  }}
                />
              ))}
            </div>
            
            {/* Content */}
            <div className="relative z-10 text-center space-y-8">
              <div className="flex justify-center">
                <div className="text-8xl md:text-9xl animate-gentle-bounce">
                  {currentPhase.emoji}
                </div>
              </div>
              
              <div className="space-y-4">
                <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
                  {currentPhase.name}
                </h2>
                
                <p className="text-xl md:text-2xl text-gray-700 leading-relaxed max-w-2xl mx-auto">
                  {currentPhase.description}
                </p>
                
                <div className="pt-4">
                  <div className="inline-block bg-slate-500/10 backdrop-blur-sm rounded-xl px-6 py-3 border border-slate-300/40">
                    <p className="text-sm font-semibold text-slate-600 mb-1">Ay Enerjisi</p>
                    <p className="text-lg font-bold text-gray-800">{currentPhase.energy}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* All Phases */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 animate-fade-in-scale" style={{ animationDelay: '0.2s' }}>
        {moonPhases.map((phase, index) => (
          <Card
            key={index}
            className={`border-2 transition-all duration-300 cursor-pointer ${
              phase.name === currentPhase.name
                ? 'border-slate-400 bg-slate-50'
                : 'border-slate-200/40 hover:border-slate-300 bg-white/80'
            }`}
            onClick={() => setCurrentPhase(phase)}
          >
            <CardContent className="p-6 text-center space-y-2">
              <div className="text-4xl">{phase.emoji}</div>
              <p className="text-sm font-semibold text-gray-700">{phase.name}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
