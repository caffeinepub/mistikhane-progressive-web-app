import { useState } from 'react';
import { ArrowLeft, Heart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

interface LoveMessageSectionProps {
  onBackToHome: () => void;
}

const loveMessages = [
  'Aşk, kalbinizin en derin köşelerinde saklı. Onu bulmak için içinize bakın.',
  'Bugün, sevdiğiniz kişiye duygularınızı ifade etmek için mükemmel bir gün.',
  'Gerçek aşk, sabır ve anlayış gerektirir. Zamanı geldiğinde karşınıza çıkacak.',
  'Kendinizi sevmeden başkalarını seveemezsiniz. Önce kendinize değer verin.',
  'Aşk, hayatın en güzel hediyesidir. Onu koruyun ve besleyin.',
  'Kalpler birbirine bağlandığında, mesafeler önemsizdir.',
  'Bugün, sevginizi kelimelerle değil, eylemlerle gösterin.',
  'Aşk, iki ruhun dansıdır. Ritmi yakalayın ve akışa bırakın.',
  'Sevgi dolu bir kalp, tüm dünyayı değiştirebilir.',
  'Aşk, beklenmedik anlarda kapınızı çalar. Hazır olun.',
];

export function LoveMessageSection({ onBackToHome }: LoveMessageSectionProps) {
  const [message, setMessage] = useState('');
  const [isDrawing, setIsDrawing] = useState(false);

  const handleDraw = () => {
    setIsDrawing(true);
    setMessage('');
    
    setTimeout(() => {
      const randomMessage = loveMessages[Math.floor(Math.random() * loveMessages.length)];
      setMessage(randomMessage);
      setIsDrawing(false);
    }, 1500);
  };

  return (
    <div className="min-h-screen space-y-8 max-w-4xl mx-auto">
      {/* Header */}
      <div className="flex items-center gap-4 animate-fade-in-scale">
        <Button
          onClick={onBackToHome}
          variant="ghost"
          size="icon"
          className="rounded-full hover:bg-pink-100/80 transition-all duration-300"
        >
          <ArrowLeft className="h-6 w-6 text-pink-600" />
        </Button>
        <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-pink-600 via-rose-500 to-red-600 bg-clip-text text-transparent">
          Aşk Mesajı Çek
        </h1>
      </div>

      {/* Draw Button */}
      {!message && !isDrawing && (
        <div className="text-center space-y-6 animate-fade-in-scale" style={{ animationDelay: '0.1s' }}>
          <p className="text-lg text-gray-600">Bugün için bir aşk mesajı çekin</p>
          <Button
            onClick={handleDraw}
            size="lg"
            className="bg-gradient-to-r from-pink-500 to-rose-600 hover:from-pink-600 hover:to-rose-700 text-white px-8 py-6 text-lg rounded-2xl shadow-lg hover:shadow-glow transition-all duration-300"
          >
            <Heart className="mr-2 h-5 w-5" />
            Mesaj Çek
          </Button>
        </div>
      )}

      {/* Drawing Animation */}
      {isDrawing && (
        <Card className="border-2 border-pink-200/60 shadow-mystical animate-fade-in-scale bg-white/95 backdrop-blur-sm">
          <CardContent className="p-16 text-center">
            <div className="space-y-6">
              <div className="flex justify-center">
                <Heart className="h-24 w-24 text-pink-500 animate-pulse" />
              </div>
              <p className="text-xl text-gray-600 animate-pulse">
                Aşk mesajınız hazırlanıyor...
              </p>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Message Display */}
      {message && !isDrawing && (
        <Card className="border-2 border-pink-200/60 shadow-mystical hover:shadow-glow-lg transition-all duration-500 animate-fade-in-scale bg-white/95 backdrop-blur-sm">
          <CardContent className="p-0">
            <div className="relative bg-gradient-to-br from-pink-100/90 via-rose-50/70 to-red-50/70 p-12 md:p-16 min-h-[400px] flex items-center justify-center">
              {/* Floating hearts */}
              <div className="absolute inset-0 overflow-hidden">
                {[...Array(10)].map((_, i) => (
                  <div
                    key={i}
                    className="absolute text-2xl opacity-20 animate-float"
                    style={{
                      top: `${Math.random() * 100}%`,
                      left: `${Math.random() * 100}%`,
                      animationDelay: `${Math.random() * 3}s`,
                      animationDuration: `${3 + Math.random() * 2}s`,
                    }}
                  >
                    💕
                  </div>
                ))}
              </div>
              
              {/* Background glow */}
              <div className="absolute inset-0 bg-gradient-to-br from-white/0 via-white/10 to-white/0 animate-light-pulse"></div>
              
              {/* Content */}
              <div className="relative z-10 text-center space-y-6">
                <div className="flex justify-center">
                  <div className="p-4 rounded-full bg-pink-500/20 border-2 border-pink-400/40 shadow-lg animate-gentle-bounce">
                    <Heart className="h-12 w-12 text-pink-600" />
                  </div>
                </div>
                
                <p className="text-2xl md:text-3xl font-semibold text-gray-800 leading-relaxed max-w-2xl mx-auto">
                  "{message}"
                </p>
                
                <div className="pt-6">
                  <Button
                    onClick={handleDraw}
                    variant="outline"
                    className="border-pink-300 hover:bg-pink-50 text-pink-700"
                  >
                    Yeni Mesaj Çek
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
