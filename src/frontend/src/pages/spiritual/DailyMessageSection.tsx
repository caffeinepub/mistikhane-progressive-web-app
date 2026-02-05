import { useState, useEffect } from 'react';
import { ArrowLeft, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

interface DailyMessageSectionProps {
  onBackToHome: () => void;
}

const dailyMessages = [
  "Bugün içinizdeki ışığı parlatalım. Her zorluk, yeni bir başlangıcın habercisidir.",
  "Evrenin size sunduğu fırsatları görün. Bugün, kalbinizin sesini dinleyin.",
  "Sabır ve sevgi, bugün size rehberlik edecek. İçsel huzurunuzu koruyun.",
  "Bugün, geçmişi bırakıp geleceğe adım atma zamanı. Yeni başlangıçlar sizi bekliyor.",
  "İçinizdeki güç, düşündüğünüzden çok daha fazla. Bugün kendinize inanın.",
  "Sevgi ve şefkat, bugün size yol gösterecek. Kalplerinizi açın.",
  "Bugün, ruhunuzun derinliklerinde saklı cevapları bulacaksınız.",
  "Evren size destek oluyor. Bugün, akışa bırakın ve güvenin.",
];

export function DailyMessageSection({ onBackToHome }: DailyMessageSectionProps) {
  const [message, setMessage] = useState('');
  const [isRevealed, setIsRevealed] = useState(false);

  useEffect(() => {
    // Get today's date as seed for consistent daily message
    const today = new Date();
    const seed = today.getFullYear() * 10000 + (today.getMonth() + 1) * 100 + today.getDate();
    const index = seed % dailyMessages.length;
    setMessage(dailyMessages[index]);
    
    // Auto-reveal after a short delay
    setTimeout(() => setIsRevealed(true), 500);
  }, []);

  return (
    <div className="min-h-screen space-y-8 max-w-4xl mx-auto">
      {/* Header */}
      <div className="flex items-center gap-4 animate-fade-in-scale">
        <Button
          onClick={onBackToHome}
          variant="ghost"
          size="icon"
          className="rounded-full hover:bg-purple-100/80 transition-all duration-300"
        >
          <ArrowLeft className="h-6 w-6 text-purple-600" />
        </Button>
        <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-amber-600 via-orange-500 to-yellow-600 bg-clip-text text-transparent">
          Günün Mesajı
        </h1>
      </div>

      {/* Message Card */}
      <Card className="border-2 border-amber-200/60 shadow-mystical hover:shadow-glow-lg transition-all duration-500 animate-fade-in-scale bg-white/95 backdrop-blur-sm" style={{ animationDelay: '0.1s' }}>
        <CardContent className="p-0">
          <div className="relative bg-gradient-to-br from-amber-100/90 via-yellow-50/70 to-orange-50/70 p-12 md:p-16 min-h-[400px] flex items-center justify-center">
            {/* Background glow effect */}
            <div className="absolute inset-0 bg-gradient-to-br from-white/0 via-white/10 to-white/0 animate-light-pulse"></div>
            
            {/* Decorative sparkles */}
            <div className="absolute top-8 left-8">
              <Sparkles className="h-8 w-8 text-amber-400/40 animate-sparkle-rotate" />
            </div>
            <div className="absolute bottom-8 right-8">
              <Sparkles className="h-8 w-8 text-orange-400/40 animate-sparkle-rotate" style={{ animationDelay: '1s' }} />
            </div>
            <div className="absolute top-1/2 right-12">
              <Sparkles className="h-6 w-6 text-yellow-400/30 animate-sparkle-rotate" style={{ animationDelay: '2s' }} />
            </div>
            
            {/* Message content */}
            <div className={`relative z-10 text-center space-y-6 transition-all duration-1000 ${isRevealed ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}>
              <div className="flex justify-center">
                <div className="p-4 rounded-full bg-amber-500/20 border-2 border-amber-400/40 shadow-lg animate-gentle-bounce">
                  <Sparkles className="h-12 w-12 text-amber-600" />
                </div>
              </div>
              
              <p className="text-2xl md:text-3xl font-semibold text-gray-800 leading-relaxed max-w-2xl mx-auto">
                "{message}"
              </p>
              
              <div className="flex items-center justify-center gap-2 text-amber-600/70 text-sm">
                <span className="animate-sparkle-1">✨</span>
                <span>Bugünün ruhani rehberliği</span>
                <span className="animate-sparkle-2">✨</span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Info text */}
      <div className="text-center text-gray-600 animate-fade-in-scale" style={{ animationDelay: '0.2s' }}>
        <p className="text-sm">Bu mesaj her gün otomatik olarak yenilenir</p>
      </div>
    </div>
  );
}
