import { useState, useEffect } from 'react';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';

const moonPhases = [
  { name: 'Yeni Ay', phase: 0, emoji: '🌑' },
  { name: 'Hilal', phase: 0.125, emoji: '🌒' },
  { name: 'İlk Dördün', phase: 0.25, emoji: '🌓' },
  { name: 'Şişkin Ay', phase: 0.375, emoji: '🌔' },
  { name: 'Dolunay', phase: 0.5, emoji: '🌕' },
  { name: 'Azalan Ay', phase: 0.625, emoji: '🌖' },
  { name: 'Son Dördün', phase: 0.75, emoji: '🌗' },
  { name: 'Eski Hilal', phase: 0.875, emoji: '🌘' },
];

export default function MoonPhaseGame({ onBack }: { onBack: () => void }) {
  const [currentPhaseIndex, setCurrentPhaseIndex] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);
  const [sessionTime, setSessionTime] = useState(0);

  const currentPhase = moonPhases[currentPhaseIndex];

  // Auto-advance phases
  useEffect(() => {
    if (!autoPlay) return;

    const interval = setInterval(() => {
      setCurrentPhaseIndex((prev) => (prev + 1) % moonPhases.length);
    }, 15000); // 15 seconds per phase

    return () => clearInterval(interval);
  }, [autoPlay]);

  // Session timer
  useEffect(() => {
    const timer = setInterval(() => {
      setSessionTime((prev) => prev + 1);
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const handleTap = () => {
    setAutoPlay(false);
    setCurrentPhaseIndex((prev) => (prev + 1) % moonPhases.length);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-800 via-gray-800 to-zinc-800 relative overflow-hidden">
      {/* Stars background */}
      <div className="absolute inset-0">
        {[...Array(50)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-white rounded-full animate-pulse"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              opacity: Math.random() * 0.7 + 0.3,
            }}
          />
        ))}
      </div>

      {/* Header */}
      <div className="relative z-10 p-4">
        <div className="flex items-center justify-between max-w-4xl mx-auto">
          <Button
            onClick={onBack}
            variant="ghost"
            size="icon"
            className="rounded-full bg-white/10 backdrop-blur-sm hover:bg-white/20 text-white"
          >
            <ArrowLeft className="h-6 w-6" />
          </Button>
          <div className="flex items-center gap-4">
            <button
              onClick={() => setAutoPlay(!autoPlay)}
              className="px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm text-white text-sm hover:bg-white/20 transition-colors"
            >
              {autoPlay ? 'Otomatik' : 'Manuel'}
            </button>
            <div className="text-white text-lg font-semibold bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full">
              {formatTime(sessionTime)}
            </div>
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-[calc(100vh-100px)] px-4">
        <div className="text-center mb-8">
          <h2 className="text-3xl md:text-4xl font-bold text-white drop-shadow-lg mb-2">
            Ay Döngüsü Takibi
          </h2>
          <p className="text-white/80 text-lg">
            {currentPhase.name}
          </p>
        </div>

        {/* Moon display */}
        <div
          className="relative cursor-pointer transition-transform hover:scale-105"
          onClick={handleTap}
        >
          <div className="absolute inset-0 bg-white/20 rounded-full blur-3xl animate-pulse" />
          <div className="relative text-[200px] md:text-[300px] leading-none select-none">
            {currentPhase.emoji}
          </div>
        </div>

        {/* Phase indicator */}
        <div className="mt-12 flex gap-2">
          {moonPhases.map((phase, index) => (
            <button
              key={index}
              onClick={() => {
                setAutoPlay(false);
                setCurrentPhaseIndex(index);
              }}
              className={`w-3 h-3 rounded-full transition-all ${
                index === currentPhaseIndex
                  ? 'bg-white scale-125'
                  : 'bg-white/30 hover:bg-white/50'
              }`}
            />
          ))}
        </div>

        <p className="mt-8 text-white/60 text-sm text-center max-w-md">
          {autoPlay
            ? 'Ay evreleri otomatik olarak değişiyor. Dokunarak manuel kontrol edebilirsiniz.'
            : 'Aya dokunarak evreleri ilerletin.'}
        </p>
      </div>
    </div>
  );
}
