import { useState, useEffect, useRef } from 'react';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface FloatingElement {
  id: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  type: 'symbol' | 'light' | 'particle';
  size: number;
  opacity: number;
  rotation: number;
  rotationSpeed: number;
}

const symbolImages = [
  '/assets/generated/exploration-element-1-transparent.png',
  '/assets/generated/exploration-element-2-transparent.png',
  '/assets/generated/exploration-element-3-transparent.png',
  '/assets/generated/ancient-symbol-1-transparent.png',
  '/assets/generated/energy-symbol-1-transparent.png',
];

export default function SilentExplorationGame({ onBack }: { onBack: () => void }) {
  const [elements, setElements] = useState<FloatingElement[]>([]);
  const [touchedElements, setTouchedElements] = useState<Set<number>>(new Set());
  const containerRef = useRef<HTMLDivElement>(null);
  const nextElementId = useRef(0);

  // Initialize floating elements
  useEffect(() => {
    const initialElements: FloatingElement[] = [];
    for (let i = 0; i < 15; i++) {
      initialElements.push({
        id: nextElementId.current++,
        x: Math.random() * 100,
        y: Math.random() * 100,
        vx: (Math.random() - 0.5) * 0.1,
        vy: (Math.random() - 0.5) * 0.1,
        type: Math.random() > 0.5 ? 'symbol' : 'light',
        size: Math.random() * 40 + 40,
        opacity: Math.random() * 0.5 + 0.5,
        rotation: Math.random() * 360,
        rotationSpeed: (Math.random() - 0.5) * 0.5,
      });
    }
    setElements(initialElements);
  }, []);

  // Animate elements
  useEffect(() => {
    const interval = setInterval(() => {
      setElements((prev) =>
        prev.map((el) => {
          let newX = el.x + el.vx;
          let newY = el.y + el.vy;
          let newVx = el.vx;
          let newVy = el.vy;

          // Bounce off edges
          if (newX < 0 || newX > 100) {
            newVx = -el.vx;
            newX = Math.max(0, Math.min(100, newX));
          }
          if (newY < 0 || newY > 100) {
            newVy = -el.vy;
            newY = Math.max(0, Math.min(100, newY));
          }

          return {
            ...el,
            x: newX,
            y: newY,
            vx: newVx,
            vy: newVy,
            rotation: el.rotation + el.rotationSpeed,
          };
        })
      );
    }, 50);

    return () => clearInterval(interval);
  }, []);

  const handleElementTouch = (id: number) => {
    setTouchedElements((prev) => new Set(prev).add(id));

    // Play ambient sound
    const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);

    const frequency = 200 + Math.random() * 400;
    oscillator.frequency.value = frequency;
    oscillator.type = 'sine';

    gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 1);

    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 1);

    // Reset after animation
    setTimeout(() => {
      setTouchedElements((prev) => {
        const newSet = new Set(prev);
        newSet.delete(id);
        return newSet;
      });
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-300 via-rose-300 to-red-300 relative overflow-hidden">
      {/* Ambient background */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-1/3 left-1/3 w-96 h-96 bg-purple-400 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/3 right-1/3 w-96 h-96 bg-orange-400 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1.5s' }} />
      </div>

      {/* Header - minimal, no text */}
      <div className="relative z-20 p-4">
        <Button
          onClick={onBack}
          variant="ghost"
          size="icon"
          className="rounded-full bg-white/20 backdrop-blur-sm hover:bg-white/30 text-white"
        >
          <ArrowLeft className="h-6 w-6" />
        </Button>
      </div>

      {/* Exploration area */}
      <div
        ref={containerRef}
        className="relative z-10 mx-4 rounded-3xl overflow-hidden"
        style={{ height: 'calc(100vh - 100px)' }}
      >
        {elements.map((el) => {
          const isTouched = touchedElements.has(el.id);
          
          return (
            <div
              key={el.id}
              className="absolute cursor-pointer transition-all duration-300"
              style={{
                left: `${el.x}%`,
                top: `${el.y}%`,
                transform: `translate(-50%, -50%) rotate(${el.rotation}deg) scale(${isTouched ? 1.5 : 1})`,
                opacity: isTouched ? 1 : el.opacity,
              }}
              onClick={() => handleElementTouch(el.id)}
              onTouchStart={() => handleElementTouch(el.id)}
            >
              {el.type === 'symbol' ? (
                <img
                  src={symbolImages[el.id % symbolImages.length]}
                  alt=""
                  className="drop-shadow-2xl"
                  style={{
                    width: el.size,
                    height: el.size,
                    filter: isTouched ? 'brightness(1.5) drop-shadow(0 0 20px rgba(255,255,255,0.8))' : 'none',
                  }}
                />
              ) : (
                <div
                  className="rounded-full bg-gradient-to-br from-white to-yellow-200"
                  style={{
                    width: el.size,
                    height: el.size,
                    boxShadow: isTouched ? '0 0 40px rgba(255,255,255,0.8)' : '0 0 20px rgba(255,255,255,0.3)',
                  }}
                />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
