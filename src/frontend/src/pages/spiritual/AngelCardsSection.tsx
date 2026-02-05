import { useState } from 'react';
import { ArrowLeft, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

interface AngelCardsSectionProps {
  onBackToHome: () => void;
}

const angelCards = [
  { title: 'Sevgi', message: 'Melekler size sevgi ve şefkat gönderiyor. Kalbinizi açın ve sevgiyi kabul edin.' },
  { title: 'Huzur', message: 'İçsel huzurunuzu bulun. Melekler size sakinlik ve dinginlik getiriyor.' },
  { title: 'Cesaret', message: 'Korkularınızı bırakın. Melekler size cesaret ve güç veriyor.' },
  { title: 'Umut', message: 'Geleceğe umutla bakın. Melekler size yeni başlangıçlar müjdeliyor.' },
  { title: 'Şifa', message: 'Şifa enerjisi size ulaşıyor. Melekler sizi iyileştiriyor.' },
  { title: 'Bereket', message: 'Bolluk ve bereket yolda. Melekler size zenginlik getiriyor.' },
  { title: 'Koruma', message: 'Melekler sizi koruyor. Güvende olduğunuzu bilin.' },
  { title: 'Rehberlik', message: 'Doğru yoldasınız. Melekler size rehberlik ediyor.' },
];

export function AngelCardsSection({ onBackToHome }: AngelCardsSectionProps) {
  const [selectedCard, setSelectedCard] = useState<typeof angelCards[0] | null>(null);
  const [isFlipped, setIsFlipped] = useState(false);

  const handleCardDraw = () => {
    const randomCard = angelCards[Math.floor(Math.random() * angelCards.length)];
    setSelectedCard(randomCard);
    setIsFlipped(false);
    setTimeout(() => setIsFlipped(true), 300);
  };

  return (
    <div className="min-h-screen space-y-8 max-w-4xl mx-auto">
      {/* Header */}
      <div className="flex items-center gap-4 animate-fade-in-scale">
        <Button
          onClick={onBackToHome}
          variant="ghost"
          size="icon"
          className="rounded-full hover:bg-sky-100/80 transition-all duration-300"
        >
          <ArrowLeft className="h-6 w-6 text-sky-600" />
        </Button>
        <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-sky-600 via-blue-500 to-indigo-600 bg-clip-text text-transparent">
          Melek Kartları
        </h1>
      </div>

      {/* Draw Card Button */}
      {!selectedCard && (
        <div className="text-center space-y-6 animate-fade-in-scale" style={{ animationDelay: '0.1s' }}>
          <p className="text-lg text-gray-600">Meleklerden bir mesaj almak için kart çekin</p>
          <Button
            onClick={handleCardDraw}
            size="lg"
            className="bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-600 hover:to-blue-700 text-white px-8 py-6 text-lg rounded-2xl shadow-lg hover:shadow-glow transition-all duration-300"
          >
            <Sparkles className="mr-2 h-5 w-5" />
            Kart Çek
          </Button>
        </div>
      )}

      {/* Card Display */}
      {selectedCard && (
        <Card className={`border-2 border-sky-200/60 shadow-mystical hover:shadow-glow-lg transition-all duration-500 animate-fade-in-scale bg-white/95 backdrop-blur-sm ${isFlipped ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}>
          <CardContent className="p-0">
            <div className="relative bg-gradient-to-br from-sky-100/90 via-blue-50/70 to-indigo-50/70 p-12 md:p-16 min-h-[400px] flex items-center justify-center">
              {/* Background shimmer effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-white/0 via-white/20 to-white/0 animate-light-pulse"></div>
              
              {/* Decorative elements */}
              <div className="absolute top-8 left-8">
                <Sparkles className="h-8 w-8 text-sky-400/40 animate-sparkle-rotate" />
              </div>
              <div className="absolute bottom-8 right-8">
                <Sparkles className="h-8 w-8 text-blue-400/40 animate-sparkle-rotate" style={{ animationDelay: '1s' }} />
              </div>
              
              {/* Card content */}
              <div className="relative z-10 text-center space-y-6">
                <div className="flex justify-center">
                  <div className="p-4 rounded-full bg-sky-500/20 border-2 border-sky-400/40 shadow-lg animate-gentle-bounce">
                    <Sparkles className="h-12 w-12 text-sky-600" />
                  </div>
                </div>
                
                <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
                  {selectedCard.title}
                </h2>
                
                <p className="text-xl md:text-2xl text-gray-700 leading-relaxed max-w-2xl mx-auto">
                  {selectedCard.message}
                </p>
                
                <div className="pt-6">
                  <Button
                    onClick={handleCardDraw}
                    variant="outline"
                    className="border-sky-300 hover:bg-sky-50 text-sky-700"
                  >
                    Yeni Kart Çek
                  </Button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
