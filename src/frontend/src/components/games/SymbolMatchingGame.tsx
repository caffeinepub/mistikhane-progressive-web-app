import { useState, useEffect } from 'react';
import { ArrowLeft, Volume2, VolumeX, RotateCcw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

interface SymbolMatchingGameProps {
  onBack: () => void;
}

interface Symbol {
  id: string;
  image: string;
  type: string;
  x: number;
  y: number;
  matched: boolean;
}

export function SymbolMatchingGame({ onBack }: SymbolMatchingGameProps) {
  const [symbols, setSymbols] = useState<Symbol[]>([]);
  const [selectedSymbol, setSelectedSymbol] = useState<Symbol | null>(null);
  const [score, setScore] = useState(0);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [particles, setParticles] = useState<Array<{ id: string; x: number; y: number }>>([]);

  // Expanded symbol types with more diversity
  const symbolTypes = [
    '/assets/generated/runic-symbol-1-transparent.dim_100x100.png',
    '/assets/generated/ancient-symbol-1-transparent.dim_100x100.png',
    '/assets/generated/energy-symbol-1-transparent.dim_100x100.png',
    '/assets/generated/meditation-symbol-1-transparent.dim_200x200.png',
    '/assets/generated/meditation-symbol-2-transparent.dim_200x200.png',
    '/assets/generated/meditation-symbol-3-transparent.dim_200x200.png',
  ];

  useEffect(() => {
    initializeGame();
  }, []);

  const initializeGame = () => {
    const newSymbols: Symbol[] = [];
    const gridSize = 4;
    const types = [...symbolTypes, ...symbolTypes];
    
    for (let i = 0; i < gridSize * 3; i++) {
      const typeIndex = Math.floor(Math.random() * types.length);
      newSymbols.push({
        id: `symbol-${i}`,
        image: types[typeIndex],
        type: types[typeIndex],
        x: (i % gridSize) * 100,
        y: Math.floor(i / gridSize) * 100,
        matched: false,
      });
      types.splice(typeIndex, 1);
    }
    
    setSymbols(newSymbols);
    setScore(0);
    setSelectedSymbol(null);
  };

  const handleSymbolClick = (symbol: Symbol) => {
    if (symbol.matched) return;

    if (!selectedSymbol) {
      setSelectedSymbol(symbol);
    } else if (selectedSymbol.id === symbol.id) {
      setSelectedSymbol(null);
    } else if (selectedSymbol.type === symbol.type) {
      // Match found!
      setSymbols(prev =>
        prev.map(s =>
          s.id === symbol.id || s.id === selectedSymbol.id
            ? { ...s, matched: true }
            : s
        )
      );
      setScore(prev => prev + 10);
      setSelectedSymbol(null);
      
      // Create particle effect
      createParticles(symbol.x + 50, symbol.y + 50);
      
      if (soundEnabled) {
        playMatchSound();
      }
    } else {
      setSelectedSymbol(symbol);
    }
  };

  const createParticles = (x: number, y: number) => {
    const newParticles = Array.from({ length: 12 }, (_, i) => ({
      id: `particle-${Date.now()}-${i}`,
      x,
      y,
    }));
    setParticles(prev => [...prev, ...newParticles]);
    
    setTimeout(() => {
      setParticles(prev => prev.filter(p => !newParticles.find(np => np.id === p.id)));
    }, 1000);
  };

  const playMatchSound = () => {
    // Simple beep sound using Web Audio API
    const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    oscillator.frequency.value = 528;
    gainNode.gain.value = 0.1;
    
    oscillator.start();
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.3);
    oscillator.stop(audioContext.currentTime + 0.3);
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
            <h2 className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              Sembolleri Birleştir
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

      {/* Game Board */}
      <Card className="border-2 border-primary/30 bg-gradient-to-br from-purple-100/80 via-pink-100/60 to-blue-100/60 overflow-hidden">
        <CardContent className="p-8">
          <div className="relative grid grid-cols-4 gap-4 max-w-lg mx-auto">
            {symbols.map((symbol) => (
              <button
                key={symbol.id}
                onClick={() => handleSymbolClick(symbol)}
                disabled={symbol.matched}
                className={`
                  relative aspect-square rounded-xl border-2 transition-all duration-300
                  ${symbol.matched 
                    ? 'bg-green-200/50 border-green-400 opacity-50 cursor-not-allowed' 
                    : selectedSymbol?.id === symbol.id
                    ? 'bg-purple-200 border-purple-500 scale-110 shadow-lg shadow-purple-500/50'
                    : 'bg-white/80 border-primary/30 hover:border-primary/60 hover:scale-105 hover:shadow-lg'
                  }
                `}
              >
                <img
                  src={symbol.image}
                  alt="Symbol"
                  className={`w-full h-full object-contain p-2 transition-all duration-300 ${
                    symbol.matched ? 'grayscale' : ''
                  }`}
                />
                {selectedSymbol?.id === symbol.id && (
                  <div className="absolute inset-0 bg-purple-500/20 rounded-xl animate-pulse" />
                )}
              </button>
            ))}
            
            {/* Particle Effects */}
            {particles.map((particle) => (
              <div
                key={particle.id}
                className="absolute w-4 h-4 bg-gradient-to-br from-yellow-400 to-pink-500 rounded-full animate-particle-burst pointer-events-none"
                style={{
                  left: `${particle.x}px`,
                  top: `${particle.y}px`,
                }}
              />
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Instructions */}
      <Card className="border-2 border-primary/20 bg-white/80">
        <CardContent className="p-4 text-center text-sm text-muted-foreground">
          <p>✨ Aynı sembolleri eşleştirerek enerji patlamaları yaratın</p>
          <p className="mt-2">🎯 Tüm sembolleri eşleştirerek oyunu tamamlayın</p>
        </CardContent>
      </Card>
    </div>
  );
}
