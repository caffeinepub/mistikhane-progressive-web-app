import { useState, useEffect } from 'react';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';

const symbols = [
  '/assets/generated/meditation-symbol-1-transparent.png',
  '/assets/generated/meditation-symbol-2-transparent.png',
  '/assets/generated/meditation-symbol-3-transparent.png',
  '/assets/generated/ancient-symbol-1-transparent.png',
  '/assets/generated/runic-symbol-1-transparent.png',
  '/assets/generated/energy-symbol-1-transparent.png',
];

export default function SymbolMeditationGame({ onBack }: { onBack: () => void }) {
  const [currentSymbolIndex, setCurrentSymbolIndex] = useState(0);
  const [pulseScale, setPulseScale] = useState(1);
  const [sessionTime, setSessionTime] = useState(0);

  // Rotate symbol every 3 minutes
  useEffect(() => {
    const symbolInterval = setInterval(() => {
      setCurrentSymbolIndex((prev) => (prev + 1) % symbols.length);
    }, 180000); // 3 minutes

    return () => clearInterval(symbolInterval);
  }, []);

  // Pulsating animation
  useEffect(() => {
    const pulseInterval = setInterval(() => {
      setPulseScale((prev) => {
        if (prev >= 1.15) return 1;
        return prev + 0.005;
      });
    }, 50);

    return () => clearInterval(pulseInterval);
  }, []);

  // Session timer
  useEffect(() => {
    const timer = setInterval(() => {
      setSessionTime((prev) => prev + 1);
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-violet-300 via-purple-300 to-fuchsia-300 relative overflow-hidden">
      {/* Ambient background effects */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-400 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-pink-400 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
      </div>

      {/* Header */}
      <div className="relative z-10 p-4">
        <div className="flex items-center justify-between max-w-4xl mx-auto">
          <Button
            onClick={onBack}
            variant="ghost"
            size="icon"
            className="rounded-full bg-white/20 backdrop-blur-sm hover:bg-white/30 text-white"
          >
            <ArrowLeft className="h-6 w-6" />
          </Button>
          <div className="text-white text-lg font-semibold bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full">
            {formatTime(sessionTime)}
          </div>
        </div>
      </div>

      {/* Main meditation area */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-[calc(100vh-100px)] px-4">
        <div className="text-center mb-8">
          <h2 className="text-3xl md:text-4xl font-bold text-white drop-shadow-lg mb-2">
            Sembol Meditasyonu
          </h2>
          <p className="text-white/90 text-lg">
            Sembole odaklanın ve nefes alın
          </p>
        </div>

        {/* Symbol display with pulsating glow */}
        <div className="relative">
          <div
            className="absolute inset-0 bg-white rounded-full blur-3xl opacity-50"
            style={{
              transform: `scale(${pulseScale})`,
              transition: 'transform 0.05s ease-out',
            }}
          />
          <div
            className="relative bg-white/10 backdrop-blur-sm rounded-full p-8 shadow-2xl"
            style={{
              transform: `scale(${pulseScale})`,
              transition: 'transform 0.05s ease-out',
            }}
          >
            <img
              src={symbols[currentSymbolIndex]}
              alt="Meditation Symbol"
              className="w-48 h-48 md:w-64 md:h-64 object-contain drop-shadow-2xl"
            />
          </div>
        </div>

        {/* Breathing guide */}
        <div className="mt-12 text-center">
          <p className="text-white/80 text-sm">
            Derin nefes alın ve sembole odaklanın
          </p>
        </div>
      </div>
    </div>
  );
}
