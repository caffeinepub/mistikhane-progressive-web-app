import { useState, useEffect, useRef } from 'react';
import { ArrowLeft, Volume2, VolumeX, RotateCcw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';

interface EnergyCollectionGameProps {
  onBack: () => void;
}

interface EnergyOrb {
  id: string;
  color: string;
  image: string;
  x: number;
  y: number;
  vx: number;
  vy: number;
  collected: boolean;
}

export function EnergyCollectionGame({ onBack }: EnergyCollectionGameProps) {
  const [orbs, setOrbs] = useState<EnergyOrb[]>([]);
  const [score, setScore] = useState(0);
  const [balance, setBalance] = useState(50);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const canvasRef = useRef<HTMLDivElement>(null);
  const animationRef = useRef<number | null>(null);

  const orbTypes = [
    { color: 'blue', image: '/assets/generated/energy-orb-blue-transparent.dim_80x80.png' },
    { color: 'purple', image: '/assets/generated/energy-orb-purple-transparent.dim_80x80.png' },
    { color: 'gold', image: '/assets/generated/energy-orb-gold-transparent.dim_80x80.png' },
  ];

  useEffect(() => {
    initializeGame();
    return () => {
      if (animationRef.current !== null) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (orbs.length > 0) {
      animationRef.current = requestAnimationFrame(updateOrbs);
    }
    return () => {
      if (animationRef.current !== null) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [orbs]);

  const initializeGame = () => {
    const newOrbs: EnergyOrb[] = [];
    for (let i = 0; i < 8; i++) {
      const orbType = orbTypes[Math.floor(Math.random() * orbTypes.length)];
      newOrbs.push({
        id: `orb-${i}`,
        color: orbType.color,
        image: orbType.image,
        x: Math.random() * 80 + 10,
        y: Math.random() * 80 + 10,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        collected: false,
      });
    }
    setOrbs(newOrbs);
    setScore(0);
    setBalance(50);
  };

  const updateOrbs = () => {
    setOrbs(prev =>
      prev.map(orb => {
        if (orb.collected) return orb;

        let newX = orb.x + orb.vx;
        let newY = orb.y + orb.vy;
        let newVx = orb.vx;
        let newVy = orb.vy;

        // Bounce off walls
        if (newX <= 0 || newX >= 95) {
          newVx = -newVx;
          newX = Math.max(0, Math.min(95, newX));
        }
        if (newY <= 0 || newY >= 95) {
          newVy = -newVy;
          newY = Math.max(0, Math.min(95, newY));
        }

        return { ...orb, x: newX, y: newY, vx: newVx, vy: newVy };
      })
    );

    animationRef.current = requestAnimationFrame(updateOrbs);
  };

  const collectOrb = (orb: EnergyOrb) => {
    if (orb.collected) return;

    setOrbs(prev =>
      prev.map(o => (o.id === orb.id ? { ...o, collected: true } : o))
    );
    setScore(prev => prev + 5);

    // Update balance based on color
    const balanceChange = orb.color === 'blue' ? -5 : orb.color === 'gold' ? 5 : 0;
    setBalance(prev => Math.max(0, Math.min(100, prev + balanceChange)));

    if (soundEnabled) {
      playCollectSound(orb.color);
    }

    // Spawn new orb after a delay
    setTimeout(() => {
      const orbType = orbTypes[Math.floor(Math.random() * orbTypes.length)];
      const newOrb: EnergyOrb = {
        id: `orb-${Date.now()}`,
        color: orbType.color,
        image: orbType.image,
        x: Math.random() * 80 + 10,
        y: Math.random() * 80 + 10,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        collected: false,
      };
      setOrbs(prev => [...prev.filter(o => !o.collected), newOrb]);
    }, 1000);
  };

  const playCollectSound = (color: string) => {
    const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);

    const frequencies: Record<string, number> = {
      blue: 396,
      purple: 528,
      gold: 639,
    };

    oscillator.frequency.value = frequencies[color] || 528;
    gainNode.gain.value = 0.1;

    oscillator.start();
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.2);
    oscillator.stop(audioContext.currentTime + 0.2);
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button
            variant="outline"
            size="icon"
            onClick={onBack}
            className="rounded-full border-2 border-primary/30 hover:border-primary/60"
          >
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div>
            <h2 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Enerji Toplama ve Dengeleme
            </h2>
            <p className="text-sm text-muted-foreground">Skor: {score}</p>
          </div>
        </div>

        <div className="flex gap-2">
          <Button
            variant="outline"
            size="icon"
            onClick={() => setSoundEnabled(!soundEnabled)}
            className="rounded-full"
          >
            {soundEnabled ? <Volume2 className="h-5 w-5" /> : <VolumeX className="h-5 w-5" />}
          </Button>
          <Button
            variant="outline"
            size="icon"
            onClick={initializeGame}
            className="rounded-full"
          >
            <RotateCcw className="h-5 w-5" />
          </Button>
        </div>
      </div>

      {/* Enhanced Balance Indicator - More Prominent */}
      <Card className="border-4 border-primary/40 shadow-2xl bg-gradient-to-br from-blue-50 via-purple-50 to-cyan-50">
        <CardContent className="p-8">
          <div className="space-y-4">
            <div className="text-center">
              <h3 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-2 animate-pulse">
                Enerji Dengesi
              </h3>
            </div>
            <div className="flex justify-between text-lg font-bold">
              <span className="text-blue-600 flex items-center gap-2">
                ❄️ Soğuk Enerji
              </span>
              <span className="text-2xl font-black bg-gradient-to-r from-blue-600 via-purple-600 to-amber-600 bg-clip-text text-transparent">
                {balance}%
              </span>
              <span className="text-amber-600 flex items-center gap-2">
                Sıcak Enerji 🔥
              </span>
            </div>
            <div className="relative">
              <Progress value={balance} className="h-6 shadow-lg" />
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 via-purple-500/20 to-amber-500/20 rounded-full animate-pulse pointer-events-none" />
            </div>
            <p className="text-center text-lg font-semibold mt-4">
              {balance < 40 && (
                <span className="text-amber-600 animate-pulse">
                  🔥 Daha fazla sıcak enerji toplayın
                </span>
              )}
              {balance >= 40 && balance <= 60 && (
                <span className="text-green-600 animate-pulse">
                  ✨ Mükemmel denge!
                </span>
              )}
              {balance > 60 && (
                <span className="text-blue-600 animate-pulse">
                  ❄️ Daha fazla soğuk enerji toplayın
                </span>
              )}
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Game Canvas */}
      <Card className="border-2 border-primary/30 bg-gradient-to-br from-blue-100/80 via-purple-100/60 to-cyan-100/60 overflow-hidden">
        <CardContent className="p-0">
          <div
            ref={canvasRef}
            className="relative aspect-video bg-gradient-to-br from-blue-200/30 to-purple-300/30 overflow-hidden"
          >
            {orbs.map((orb) => (
              <button
                key={orb.id}
                onClick={() => collectOrb(orb)}
                disabled={orb.collected}
                className={`absolute transition-opacity duration-300 ${
                  orb.collected ? 'opacity-0 pointer-events-none' : 'opacity-100'
                }`}
                style={{
                  left: `${orb.x}%`,
                  top: `${orb.y}%`,
                  transform: 'translate(-50%, -50%)',
                }}
              >
                <img
                  src={orb.image}
                  alt={`${orb.color} orb`}
                  className="w-12 h-12 md:w-16 md:h-16 object-contain drop-shadow-lg animate-pulse-slow hover:scale-110 transition-transform"
                />
              </button>
            ))}

            {/* Ambient Background Effect */}
            <div className="absolute inset-0 pointer-events-none">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 via-purple-500/5 to-cyan-500/5 animate-pulse-slow" />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Instructions */}
      <Card className="border-2 border-primary/20 bg-white/80">
        <CardContent className="p-4 space-y-2 text-center text-sm text-muted-foreground">
          <p>💙 Mavi küreler: Soğuk enerji (dengeyi sola kaydırır)</p>
          <p>💛 Altın küreler: Sıcak enerji (dengeyi sağa kaydırır)</p>
          <p>💜 Mor küreler: Nötr enerji (dengeyi etkilemez)</p>
          <p className="mt-3 font-semibold">✨ Mükemmel dengeyi koruyun!</p>
        </CardContent>
      </Card>
    </div>
  );
}
