import { useState, useEffect, useRef } from 'react';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

interface FlowEnergyGameProps {
  onBack: () => void;
}

interface FlowShape {
  id: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  trail: { x: number; y: number; opacity: number }[];
}

export function FlowEnergyGame({ onBack }: FlowEnergyGameProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [shapes, setShapes] = useState<FlowShape[]>([]);
  const [mousePos, setMousePos] = useState<{ x: number; y: number } | null>(null);
  const animationRef = useRef<number | null>(null);
  const shapeIdCounter = useRef(0);

  const colors = [
    'rgba(168, 85, 247, 0.8)', // purple
    'rgba(236, 72, 153, 0.8)', // pink
    'rgba(59, 130, 246, 0.8)', // blue
    'rgba(251, 146, 60, 0.8)', // orange
    'rgba(34, 197, 94, 0.8)', // green
  ];

  useEffect(() => {
    // Initialize shapes
    const initialShapes: FlowShape[] = [];
    for (let i = 0; i < 8; i++) {
      initialShapes.push({
        id: shapeIdCounter.current++,
        x: Math.random() * 800,
        y: Math.random() * 600,
        vx: (Math.random() - 0.5) * 2,
        vy: (Math.random() - 0.5) * 2,
        size: 20 + Math.random() * 20,
        color: colors[Math.floor(Math.random() * colors.length)],
        trail: [],
      });
    }
    setShapes(initialShapes);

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
      ctx.fillStyle = 'rgba(250, 245, 255, 0.15)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      setShapes((prevShapes) => {
        return prevShapes.map((shape) => {
          let newX = shape.x;
          let newY = shape.y;
          let newVx = shape.vx;
          let newVy = shape.vy;

          // Apply mouse influence
          if (mousePos) {
            const dx = mousePos.x - shape.x;
            const dy = mousePos.y - shape.y;
            const distance = Math.sqrt(dx * dx + dy * dy);
            
            if (distance < 150) {
              const force = (150 - distance) / 150;
              newVx += (dx / distance) * force * 0.5;
              newVy += (dy / distance) * force * 0.5;
            }
          }

          // Apply velocity damping
          newVx *= 0.98;
          newVy *= 0.98;

          // Update position
          newX += newVx;
          newY += newVy;

          // Bounce off walls
          if (newX < shape.size || newX > canvas.width - shape.size) {
            newVx *= -0.8;
            newX = Math.max(shape.size, Math.min(canvas.width - shape.size, newX));
          }
          if (newY < shape.size || newY > canvas.height - shape.size) {
            newVy *= -0.8;
            newY = Math.max(shape.size, Math.min(canvas.height - shape.size, newY));
          }

          // Update trail
          const newTrail = [
            { x: shape.x, y: shape.y, opacity: 1 },
            ...shape.trail.map((t) => ({ ...t, opacity: t.opacity * 0.95 })),
          ].slice(0, 15);

          // Draw trail
          newTrail.forEach((point, i) => {
            if (point.opacity > 0.1) {
              ctx.beginPath();
              ctx.arc(point.x, point.y, shape.size * 0.5 * point.opacity, 0, Math.PI * 2);
              ctx.fillStyle = shape.color.replace('0.8', String(point.opacity * 0.3));
              ctx.fill();
            }
          });

          // Draw shape with glow
          ctx.shadowBlur = 20;
          ctx.shadowColor = shape.color;
          ctx.beginPath();
          ctx.arc(newX, newY, shape.size, 0, Math.PI * 2);
          ctx.fillStyle = shape.color;
          ctx.fill();
          ctx.shadowBlur = 0;

          // Draw inner glow
          const gradient = ctx.createRadialGradient(newX, newY, 0, newX, newY, shape.size);
          gradient.addColorStop(0, 'rgba(255, 255, 255, 0.8)');
          gradient.addColorStop(1, 'rgba(255, 255, 255, 0)');
          ctx.beginPath();
          ctx.arc(newX, newY, shape.size, 0, Math.PI * 2);
          ctx.fillStyle = gradient;
          ctx.fill();

          return {
            ...shape,
            x: newX,
            y: newY,
            vx: newVx,
            vy: newVy,
            trail: newTrail,
          };
        });
      });

      animationRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [mousePos]);

  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const rect = canvas.getBoundingClientRect();
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    e.preventDefault();
    const rect = canvas.getBoundingClientRect();
    const touch = e.touches[0];
    setMousePos({
      x: touch.clientX - rect.left,
      y: touch.clientY - rect.top,
    });
  };

  const handleMouseLeave = () => {
    setMousePos(null);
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
          <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 bg-clip-text text-transparent">
            Akış Oyunları (Enerji Akışı)
          </h1>
          <p className="text-muted-foreground mt-1">
            Hareketli şekilleri yönlendirerek akış hissi yaratın
          </p>
        </div>
      </div>

      {/* Game Canvas */}
      <Card className="border-2 border-primary/30 overflow-hidden bg-gradient-to-br from-purple-50/80 via-pink-50/60 to-blue-50/60">
        <CardContent className="p-0">
          <canvas
            ref={canvasRef}
            width={800}
            height={600}
            className="w-full h-auto cursor-pointer touch-none"
            style={{ maxHeight: '70vh' }}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleMouseLeave}
          />
        </CardContent>
      </Card>

      {/* Instructions */}
      <Card className="border-2 border-primary/20 bg-gradient-to-br from-purple-50/80 via-pink-50/60 to-blue-50/60">
        <CardContent className="p-6 space-y-3">
          <h3 className="text-lg font-semibold text-center">🌊 Nasıl Oynanır</h3>
          <p className="text-muted-foreground text-center">
            Fareyi veya parmağınızı hareket ettirerek şekilleri yönlendirin
          </p>
          <p className="text-muted-foreground text-center">
            Şekiller sizin hareketlerinize yumuşak bir şekilde tepki verecek
          </p>
          <p className="text-muted-foreground text-center">
            Kazanma veya kaybetme yok - sadece akış ve rahatlama
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
