import { useState } from 'react';
import { ArrowLeft, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

interface AuraReadingSectionProps {
  onBackToHome: () => void;
}

const auraColors = [
  {
    name: 'Kırmızı',
    meaning: 'Güç, tutku ve enerji. Liderlik özellikleri güçlü.',
    gradient: 'from-red-200 via-red-100 to-pink-100',
    textColor: 'text-red-700',
  },
  {
    name: 'Turuncu',
    meaning: 'Yaratıcılık, coşku ve sosyallik. İletişim becerileri yüksek.',
    gradient: 'from-orange-200 via-orange-100 to-amber-100',
    textColor: 'text-orange-700',
  },
  {
    name: 'Sarı',
    meaning: 'Neşe, zeka ve iyimserlik. Pozitif enerji yayıyor.',
    gradient: 'from-yellow-200 via-yellow-100 to-amber-100',
    textColor: 'text-yellow-700',
  },
  {
    name: 'Yeşil',
    meaning: 'Denge, şifa ve büyüme. Doğayla uyum içinde.',
    gradient: 'from-green-200 via-green-100 to-emerald-100',
    textColor: 'text-green-700',
  },
  {
    name: 'Mavi',
    meaning: 'Huzur, iletişim ve sakinlik. İçsel barış dolu.',
    gradient: 'from-blue-200 via-blue-100 to-cyan-100',
    textColor: 'text-blue-700',
  },
  {
    name: 'İndigo',
    meaning: 'Sezgi, bilgelik ve ruhsallık. Derin içgörü sahibi.',
    gradient: 'from-indigo-200 via-indigo-100 to-purple-100',
    textColor: 'text-indigo-700',
  },
  {
    name: 'Mor',
    meaning: 'Ruhsal bağlantı, dönüşüm ve mistisizm. Yüksek bilinç.',
    gradient: 'from-purple-200 via-purple-100 to-violet-100',
    textColor: 'text-purple-700',
  },
];

export function AuraReadingSection({ onBackToHome }: AuraReadingSectionProps) {
  const [aura, setAura] = useState<typeof auraColors[0] | null>(null);
  const [isReading, setIsReading] = useState(false);

  const handleRead = () => {
    setIsReading(true);
    setAura(null);
    
    setTimeout(() => {
      const randomAura = auraColors[Math.floor(Math.random() * auraColors.length)];
      setAura(randomAura);
      setIsReading(false);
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
          className="rounded-full hover:bg-cyan-100/80 transition-all duration-300"
        >
          <ArrowLeft className="h-6 w-6 text-cyan-600" />
        </Button>
        <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-cyan-600 via-teal-500 to-emerald-600 bg-clip-text text-transparent">
          Enerji Alanı Okuması
        </h1>
      </div>

      {/* Reading Button */}
      {!aura && !isReading && (
        <div className="text-center space-y-6 animate-fade-in-scale" style={{ animationDelay: '0.1s' }}>
          <p className="text-lg text-gray-600">Bugünkü aura renginizi keşfedin</p>
          <Button
            onClick={handleRead}
            size="lg"
            className="bg-gradient-to-r from-cyan-500 to-teal-600 hover:from-cyan-600 hover:to-teal-700 text-white px-8 py-6 text-lg rounded-2xl shadow-lg hover:shadow-glow transition-all duration-300"
          >
            <Zap className="mr-2 h-5 w-5" />
            Auramı Oku
          </Button>
        </div>
      )}

      {/* Reading Animation */}
      {isReading && (
        <Card className="border-2 border-cyan-200/60 shadow-mystical animate-fade-in-scale bg-white/95 backdrop-blur-sm">
          <CardContent className="p-16 text-center">
            <div className="space-y-6">
              <div className="flex justify-center">
                <Zap className="h-24 w-24 text-cyan-500 animate-pulse" />
              </div>
              <p className="text-xl text-gray-600 animate-pulse">
                Enerji alanınız okunuyor...
              </p>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Aura Display */}
      {aura && !isReading && (
        <Card className="border-2 border-cyan-200/60 shadow-mystical hover:shadow-glow-lg transition-all duration-500 animate-fade-in-scale bg-white/95 backdrop-blur-sm">
          <CardContent className="p-0">
            <div className={`relative bg-gradient-to-br ${aura.gradient} p-12 md:p-16 min-h-[400px]`}>
              {/* Breathing aura effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-white/0 via-white/20 to-white/0 animate-light-pulse"></div>
              
              {/* Decorative energy symbols */}
              <div className="absolute top-8 left-8">
                <Zap className="h-8 w-8 text-cyan-400/40 animate-pulse" />
              </div>
              <div className="absolute bottom-8 right-8">
                <Zap className="h-8 w-8 text-teal-400/40 animate-pulse" style={{ animationDelay: '1s' }} />
              </div>
              
              {/* Content */}
              <div className="relative z-10 text-center space-y-6">
                <div className="flex justify-center">
                  <div className="p-6 rounded-full bg-white/40 backdrop-blur-sm border-2 border-white/60 shadow-2xl animate-gentle-bounce">
                    <Zap className={`h-16 w-16 ${aura.textColor}`} />
                  </div>
                </div>
                
                <div className="space-y-4">
                  <h2 className="text-4xl md:text-5xl font-bold text-gray-800">
                    {aura.name} Aura
                  </h2>
                  
                  <p className="text-xl md:text-2xl text-gray-700 leading-relaxed max-w-2xl mx-auto">
                    {aura.meaning}
                  </p>
                </div>
                
                <div className="pt-6">
                  <Button
                    onClick={handleRead}
                    variant="outline"
                    className="border-white/60 bg-white/40 backdrop-blur-sm hover:bg-white/60 text-gray-800"
                  >
                    Tekrar Oku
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
