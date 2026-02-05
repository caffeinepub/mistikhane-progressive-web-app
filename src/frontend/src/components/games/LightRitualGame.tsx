import { useState, useRef, useEffect } from 'react';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface Wave {
  id: number;
  x: number;
  y: number;
  radius: number;
  color: string;
  opacity: number;
}

const colorThemes = [
  { name: 'Altın', colors: ['#FFD700', '#FFA500', '#FF8C00'] },
  { name: 'Mor', colors: ['#9333EA', '#A855F7', '#C084FC'] },
  { name: 'Mavi', colors: ['#3B82F6', '#60A5FA', '#93C5FD'] },
  { name: 'Pembe', colors: ['#EC4899', '#F472B6', '#FBCFE8'] },
];

export default function LightRitualGame({ onBack }: { onBack: () => void }) {
  const [waves, setWaves] = useState<Wave[]>([]);
  const [currentThemeIndex, setCurrentThemeIndex] = useState(0);
  const canvasRef = useRef<HTMLDivElement>(null);
  const nextWaveId = useRef(0);

  const currentTheme = colorThemes[currentThemeIndex];

  useEffect(() => {
    const interval = setInterval(() => {
      setWaves((prev) =>
        prev
          .map((wave) => ({
            ...wave,
            radius: wave.radius + 3,
            opacity: wave.opacity - 0.01,
          }))
          .filter((wave) => wave.opacity > 0)
      );
    }, 30);

    return () => clearInterval(interval);
  }, []);

  const handleTap = (e: React.MouseEvent<HTMLDivElement> | React.TouchEvent<HTMLDivElement>) => {
    if (!canvasRef.current) return;

    const rect = canvasRef.current.getBoundingClientRect();
    let x: number, y: number;

    if ('touches' in e) {
      x = e.touches[0].clientX - rect.left;
      y = e.touches[0].clientY - rect.top;
    } else {
      x = e.clientX - rect.left;
      y = e.clientY - rect.top;
    }

    const color = currentTheme.colors[Math.floor(Math.random() * currentTheme.colors.length)];

    const newWave: Wave = {
      id: nextWaveId.current++,
      x,
      y,
      radius: 0,
      color,
      opacity: 1,
    };

    setWaves((prev) => [...prev, newWave]);

    // Play harmony tone (simple beep)
    const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);

    const frequency = 440 + Math.random() * 440;
    oscillator.frequency.value = frequency;
    oscillator.type = 'sine';

    gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);

    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 0.5);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-300 via-yellow-300 to-orange-300 relative overflow-hidden">
      {/* Header */}
      <div className="relative z-20 p-4">
        <div className="flex items-center justify-between max-w-4xl mx-auto">
          <Button
            onClick={onBack}
            variant="ghost"
            size="icon"
            className="rounded-full bg-white/20 backdrop-blur-sm hover:bg-white/30 text-white"
          >
            <ArrowLeft className="h-6 w-6" />
          </Button>
          <div className="flex gap-2">
            {colorThemes.map((theme, index) => (
              <button
                key={theme.name}
                onClick={() => setCurrentThemeIndex(index)}
                className={`px-4 py-2 rounded-full text-sm font-semibold transition-all ${
                  index === currentThemeIndex
                    ? 'bg-white text-gray-800 shadow-lg scale-110'
                    : 'bg-white/20 text-white hover:bg-white/30'
                }`}
              >
                {theme.name}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Title */}
      <div className="relative z-10 text-center mb-4">
        <h2 className="text-3xl md:text-4xl font-bold text-white drop-shadow-lg">
          Işık Ritüeli
        </h2>
        <p className="text-white/90 text-lg mt-2">
          Dokunarak ışık dalgaları yaratın
        </p>
      </div>

      {/* Interactive canvas */}
      <div
        ref={canvasRef}
        className="relative z-10 mx-4 rounded-3xl bg-white/10 backdrop-blur-sm shadow-2xl cursor-pointer overflow-hidden"
        style={{ height: 'calc(100vh - 250px)' }}
        onClick={handleTap}
        onTouchStart={handleTap}
      >
        {waves.map((wave) => (
          <div
            key={wave.id}
            className="absolute rounded-full pointer-events-none"
            style={{
              left: wave.x,
              top: wave.y,
              width: wave.radius * 2,
              height: wave.radius * 2,
              transform: 'translate(-50%, -50%)',
              border: `3px solid ${wave.color}`,
              opacity: wave.opacity,
              boxShadow: `0 0 20px ${wave.color}`,
            }}
          />
        ))}
      </div>
    </div>
  );
}
