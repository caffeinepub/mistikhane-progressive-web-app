import { useState } from 'react';
import { ArrowLeft, Disc } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

interface FateWheelSectionProps {
  onBackToHome: () => void;
}

const fortunes = [
  'Bugün beklenmedik bir sürpriz sizi mutlu edecek.',
  'Yeni bir arkadaşlık kapınızı çalacak.',
  'Sabır ve azim bugün size ödül getirecek.',
  'İçinizdeki yaratıcılığı serbest bırakın.',
  'Bugün kendinize zaman ayırın ve dinlenin.',
  'Sevdiklerinizle güzel anlar yaşayacaksınız.',
  'Yeni bir fırsat karşınıza çıkacak.',
  'Bugün şanslı gününüz, riskler alabilirsiniz.',
  'İçsel huzurunuzu bulacağınız bir gün.',
  'Geçmişten gelen bir mesaj size ulaşacak.',
  'Bugün kendinize güvenin, başarı sizinle.',
  'Yeni bir yolculuk sizi bekliyor.',
];

export function FateWheelSection({ onBackToHome }: FateWheelSectionProps) {
  const [fortune, setFortune] = useState('');
  const [isSpinning, setIsSpinning] = useState(false);
  const [canSpin, setCanSpin] = useState(true);

  const handleSpin = () => {
    if (!canSpin) return;
    
    setIsSpinning(true);
    setFortune('');
    
    setTimeout(() => {
      const randomFortune = fortunes[Math.floor(Math.random() * fortunes.length)];
      setFortune(randomFortune);
      setIsSpinning(false);
      setCanSpin(false);
      
      // Reset after 24 hours (simplified to 1 minute for demo)
      setTimeout(() => setCanSpin(true), 60000);
    }, 2000);
  };

  return (
    <div className="min-h-screen space-y-8 max-w-4xl mx-auto">
      {/* Header */}
      <div className="flex items-center gap-4 animate-fade-in-scale">
        <Button
          onClick={onBackToHome}
          variant="ghost"
          size="icon"
          className="rounded-full hover:bg-rose-100/80 transition-all duration-300"
        >
          <ArrowLeft className="h-6 w-6 text-rose-600" />
        </Button>
        <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-rose-600 via-pink-500 to-red-600 bg-clip-text text-transparent">
          Kader Çarkı
        </h1>
      </div>

      {/* Wheel Display */}
      <Card className="border-2 border-rose-200/60 shadow-mystical hover:shadow-glow-lg transition-all duration-500 animate-fade-in-scale bg-white/95 backdrop-blur-sm" style={{ animationDelay: '0.1s' }}>
        <CardContent className="p-0">
          <div className="relative bg-gradient-to-br from-rose-100/90 via-pink-50/70 to-red-50/70 p-12 md:p-16 min-h-[500px] flex flex-col items-center justify-center">
            {/* Background glow */}
            <div className="absolute inset-0 bg-gradient-to-br from-white/0 via-white/10 to-white/0 animate-light-pulse"></div>
            
            {/* Wheel */}
            <div className="relative z-10 space-y-8 text-center w-full">
              <div className="flex justify-center">
                <div className={`p-8 rounded-full bg-rose-500/20 border-4 border-rose-400/40 shadow-2xl ${isSpinning ? 'animate-spin' : ''}`}>
                  <Disc className="h-32 w-32 text-rose-600" />
                </div>
              </div>
              
              {fortune && !isSpinning && (
                <div className="space-y-4 animate-fade-in-scale">
                  <h2 className="text-2xl md:text-3xl font-bold text-gray-800">
                    Bugünün Mesajı
                  </h2>
                  <p className="text-xl md:text-2xl text-gray-700 leading-relaxed max-w-2xl mx-auto">
                    {fortune}
                  </p>
                </div>
              )}
              
              {isSpinning && (
                <p className="text-xl text-gray-600 animate-pulse">
                  Kader çarkı dönüyor...
                </p>
              )}
              
              {!fortune && !isSpinning && (
                <p className="text-lg text-gray-600">
                  Çarkı çevirin ve bugünün mesajını öğrenin
                </p>
              )}
              
              <div className="pt-6">
                <Button
                  onClick={handleSpin}
                  disabled={!canSpin || isSpinning}
                  size="lg"
                  className="bg-gradient-to-r from-rose-500 to-pink-600 hover:from-rose-600 hover:to-pink-700 text-white px-8 py-6 text-lg rounded-2xl shadow-lg hover:shadow-glow transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {canSpin ? 'Çarkı Çevir' : 'Yarın Tekrar Deneyin'}
                </Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
