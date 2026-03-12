import { useState, useEffect, useRef } from 'react';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

interface TouchDisperseMistGameProps {
  onBack: () => void;
}

interface Particle {
  id: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  opacity: number;
  color: string;
  type: 'star' | 'mist' | 'light' | 'smoke';
}

interface TouchableElement {
  id: number;
  x: number;
  y: number;
  size: number;
  type: 'star' | 'mist' | 'light' | 'smoke';
  particles: Particle[];
  dispersing: boolean;
}

export function TouchDisperseMistGame({ onBack }: TouchDisperseMistGameProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [elements, setElements] = useState<TouchableElement[]>([]);
  const animationRef = useRef<number | null>(null);
  const elementIdCounter = useRef(0);
  const particleIdCounter = useRef(0);

  const elementTypes: Array<'star' | 'mist' | 'light' | 'smoke'> = ['star', 'mist', 'light', 'smoke'];
  const colors = {
    star: 'rgba(251, 191, 36, 0.9)', // amber
    mist: 'rgba(167, 139, 250, 0.7)', // violet
    light: 'rgba(252, 211, 77, 0.9)', // yellow
    smoke: 'rgba(203, 213, 225, 0.6)', // slate
  };

  const createNewElement = (): TouchableElement => {
    const canvas = canvasRef.current;
    if (!canvas) return null as any;

    const type = elementTypes[Math.floor(Math.random() * elementTypes.length)];
    return {
      id: elementIdCounter.current++,
      x: 50 + Math.random() * (canvas.width - 100),
      y: 50 + Math.random() * (canvas.height - 100),
      size: 30 + Math.random() * 30,
      type,
      particles: [],
      dispersing: false,
    };
  };

  useEffect(() => {
    // Initialize elements
    const initialElements: TouchableElement[] = [];
    for (let i = 0; i < 12; i++) {
      const element = createNewElement();
      if (element) initialElements.push(element);
    }
    setElements(initialElements);

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const animate = () => {
      // Clear canvas with fade effect
      ctx.fillStyle = 'rgba(250, 245, 255, 0.2)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      setElements((prevElements) => {
        const updatedElements = prevElements.map((element) => {
          if (element.dispersing) {
            // Update particles
            const updatedParticles = element.particles
              .map((particle) => ({
                ...particle,
                x: particle.x + particle.vx,
                y: particle.y + particle.vy,
                opacity: particle.opacity * 0.96,
                size: particle.size * 0.99,
              }))
              .filter((p) => p.opacity > 0.05);

            // Draw particles
            updatedParticles.forEach((particle) => {
              ctx.shadowBlur = 15;
              ctx.shadowColor = particle.color;
              ctx.beginPath();
              ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
              ctx.fillStyle = particle.color.replace(/[\d.]+\)$/, `${particle.opacity})`);
              ctx.fill();
              ctx.shadowBlur = 0;
            });

            // If all particles are gone, create new element
            if (updatedParticles.length === 0) {
              return createNewElement();
            }

            return { ...element, particles: updatedParticles };
          } else {
            // Draw non-dispersing element
            const color = colors[element.type];
            
            // Draw glow
            ctx.shadowBlur = 25;
            ctx.shadowColor = color;
            
            if (element.type === 'star') {
              // Draw star
              ctx.beginPath();
              for (let i = 0; i < 5; i++) {
                const angle = (i * 4 * Math.PI) / 5 - Math.PI / 2;
                const x = element.x + Math.cos(angle) * element.size;
                const y = element.y + Math.sin(angle) * element.size;
                if (i === 0) ctx.moveTo(x, y);
                else ctx.lineTo(x, y);
              }
              ctx.closePath();
              ctx.fillStyle = color;
              ctx.fill();
            } else if (element.type === 'mist' || element.type === 'smoke') {
              // Draw cloud-like shape
              for (let i = 0; i < 5; i++) {
                const offsetX = (Math.random() - 0.5) * element.size * 0.5;
                const offsetY = (Math.random() - 0.5) * element.size * 0.5;
                ctx.beginPath();
                ctx.arc(
                  element.x + offsetX,
                  element.y + offsetY,
                  element.size * (0.6 + Math.random() * 0.4),
                  0,
                  Math.PI * 2
                );
                ctx.fillStyle = color;
                ctx.fill();
              }
            } else {
              // Draw light orb
              const gradient = ctx.createRadialGradient(
                element.x,
                element.y,
                0,
                element.x,
                element.y,
                element.size
              );
              gradient.addColorStop(0, color);
              gradient.addColorStop(1, color.replace(/[\d.]+\)$/, '0)'));
              ctx.beginPath();
              ctx.arc(element.x, element.y, element.size, 0, Math.PI * 2);
              ctx.fillStyle = gradient;
              ctx.fill();
            }
            
            ctx.shadowBlur = 0;
            return element;
          }
        });

        return updatedElements;
      });

      animationRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, []);

  const handleTouch = (x: number, y: number) => {
    setElements((prevElements) => {
      return prevElements.map((element) => {
        if (element.dispersing) return element;

        const dx = x - element.x;
        const dy = y - element.y;
        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance < element.size) {
          // Create dispersal particles
          const particles: Particle[] = [];
          const particleCount = 20 + Math.floor(Math.random() * 20);
          
          for (let i = 0; i < particleCount; i++) {
            const angle = (Math.PI * 2 * i) / particleCount + (Math.random() - 0.5) * 0.5;
            const speed = 2 + Math.random() * 3;
            particles.push({
              id: particleIdCounter.current++,
              x: element.x,
              y: element.y,
              vx: Math.cos(angle) * speed,
              vy: Math.sin(angle) * speed,
              size: 3 + Math.random() * 5,
              opacity: 1,
              color: colors[element.type],
              type: element.type,
            });
          }

          return { ...element, dispersing: true, particles };
        }

        return element;
      });
    });
  };

  const handleCanvasClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const rect = canvas.getBoundingClientRect();
    handleTouch(e.clientX - rect.left, e.clientY - rect.top);
  };

  const handleCanvasTouch = (e: React.TouchEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    e.preventDefault();
    const rect = canvas.getBoundingClientRect();
    const touch = e.touches[0];
    handleTouch(touch.clientX - rect.left, touch.clientY - rect.top);
  };

  return (
    <div className="space-y-6 max-w-6xl mx-auto animate-fade-in">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Button
          variant="outline"
          size="icon"
          onClick={onBack}
          className="rounded-full border-2 border-primary/30 hover:border-primary/60 hover:bg-primary/10"
        >
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <div>
          <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-purple-600 via-violet-600 to-indigo-600 bg-clip-text text-transparent">
            Dokun & Dağıt (Sis Perdesi)
          </h1>
          <p className="text-muted-foreground mt-1">
            Yıldızlara, sise ve ışık kürelerine dokunarak stresi atın
          </p>
        </div>
      </div>

      {/* Game Canvas */}
      <Card className="border-2 border-primary/30 overflow-hidden bg-gradient-to-br from-purple-50/80 via-violet-50/60 to-indigo-50/60">
        <CardContent className="p-0">
          <canvas
            ref={canvasRef}
            width={800}
            height={600}
            className="w-full h-auto cursor-pointer touch-none"
            style={{ maxHeight: '70vh' }}
            onClick={handleCanvasClick}
            onTouchStart={handleCanvasTouch}
          />
        </CardContent>
      </Card>

      {/* Instructions */}
      <Card className="border-2 border-primary/20 bg-gradient-to-br from-purple-50/80 via-violet-50/60 to-indigo-50/60">
        <CardContent className="p-6 space-y-3">
          <h3 className="text-lg font-semibold text-center">✨ Nasıl Oynanır</h3>
          <p className="text-muted-foreground text-center">
            Yıldızlara, sis bulutlarına, ışık kürelerine veya duman desenlerine dokunun
          </p>
          <p className="text-muted-foreground text-center">
            Her dokunuşta öğeler parçacıklara dönüşerek dağılacak
          </p>
          <p className="text-muted-foreground text-center">
            Yeni öğeler sürekli olarak yeniden oluşacak - sonsuz rahatlama
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
