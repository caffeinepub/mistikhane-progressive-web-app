import { useState } from 'react';
import { ArrowLeft, Scale } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';

interface KarmaDebtSectionProps {
  onBackToHome: () => void;
}

const karmaThemes = [
  {
    theme: 'Sabır ve Hoşgörü',
    lesson: 'Hayatınızda sabır ve hoşgörü dersleri alıyorsunuz. Zorluklar karşısında sakin kalmayı öğreniyorsunuz.',
    guidance: 'Meditasyon ve nefes egzersizleri yapın. Olayları yargılamadan kabul etmeyi deneyin.',
  },
  {
    theme: 'Sevgi ve Bağışlama',
    lesson: 'Geçmiş ilişkilerden gelen karmik bağlar var. Bağışlamayı ve sevgiyi öğreniyorsunuz.',
    guidance: 'Kalp çakranızı açın. Geçmişi bırakın ve sevgiyle ilerleyin.',
  },
  {
    theme: 'Sorumluluk ve Disiplin',
    lesson: 'Kişisel sorumluluklarınızı üstlenmeyi öğreniyorsunuz. Disiplin ve kararlılık geliştiriyorsunuz.',
    guidance: 'Hedeflerinizi belirleyin ve adım adım ilerleyin. Kendinize karşı dürüst olun.',
  },
  {
    theme: 'İletişim ve İfade',
    lesson: 'Duygularınızı ve düşüncelerinizi ifade etmeyi öğreniyorsunuz. İletişim becerilerinizi geliştiriyorsunuz.',
    guidance: 'Boğaz çakranızı dengeleyin. Kendinizi özgürce ifade edin.',
  },
  {
    theme: 'Güven ve Bağımsızlık',
    lesson: 'Kendinize güvenmeyi ve bağımsız olmayı öğreniyorsunuz. İçsel gücünüzü keşfediyorsunuz.',
    guidance: 'Solar pleksus çakranızı güçlendirin. Kendi kararlarınızı alın.',
  },
];

export function KarmaDebtSection({ onBackToHome }: KarmaDebtSectionProps) {
  const [birthDate, setBirthDate] = useState('');
  const [result, setResult] = useState<typeof karmaThemes[0] | null>(null);

  const handleAnalyze = () => {
    if (!birthDate) return;
    
    // Simple calculation based on birth date
    const date = new Date(birthDate);
    const sum = date.getDate() + date.getMonth() + date.getFullYear();
    const index = sum % karmaThemes.length;
    setResult(karmaThemes[index]);
  };

  return (
    <div className="min-h-screen space-y-8 max-w-4xl mx-auto">
      {/* Header */}
      <div className="flex items-center gap-4 animate-fade-in-scale">
        <Button
          onClick={onBackToHome}
          variant="ghost"
          size="icon"
          className="rounded-full hover:bg-indigo-100/80 transition-all duration-300"
        >
          <ArrowLeft className="h-6 w-6 text-indigo-600" />
        </Button>
        <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-indigo-600 via-purple-500 to-violet-600 bg-clip-text text-transparent">
          Karma Borcu
        </h1>
      </div>

      {/* Input Form */}
      <Card className="border-2 border-indigo-200/60 shadow-mystical bg-white/95 backdrop-blur-sm animate-fade-in-scale" style={{ animationDelay: '0.1s' }}>
        <CardContent className="p-8 space-y-6">
          <div className="space-y-4">
            <label className="text-lg font-semibold text-gray-800">Doğum Tarihiniz</label>
            <Input
              type="date"
              value={birthDate}
              onChange={(e) => setBirthDate(e.target.value)}
              className="border-indigo-200"
            />
          </div>
          
          <Button
            onClick={handleAnalyze}
            disabled={!birthDate}
            className="w-full bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white py-6 text-lg rounded-xl shadow-lg hover:shadow-glow transition-all duration-300"
          >
            <Scale className="mr-2 h-5 w-5" />
            Karma Analizi Yap
          </Button>
        </CardContent>
      </Card>

      {/* Result Display */}
      {result && (
        <Card className="border-2 border-indigo-200/60 shadow-mystical hover:shadow-glow-lg transition-all duration-500 animate-fade-in-scale bg-white/95 backdrop-blur-sm">
          <CardContent className="p-0">
            <div className="relative bg-gradient-to-br from-indigo-100/90 via-purple-50/70 to-violet-50/70 p-12 md:p-16 min-h-[500px]">
              {/* Background glow */}
              <div className="absolute inset-0 bg-gradient-to-br from-white/0 via-white/10 to-white/0 animate-light-pulse"></div>
              
              {/* Decorative balance symbol */}
              <div className="absolute top-8 right-8">
                <Scale className="h-16 w-16 text-indigo-400/30 animate-gentle-bounce" />
              </div>
              
              {/* Content */}
              <div className="relative z-10 space-y-8">
                <div className="flex items-center gap-4">
                  <div className="p-4 rounded-full bg-indigo-500/20 border-2 border-indigo-400/40 shadow-lg animate-gentle-bounce">
                    <Scale className="h-10 w-10 text-indigo-600" />
                  </div>
                  <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
                    {result.theme}
                  </h2>
                </div>
                
                <div className="space-y-6">
                  <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 border border-indigo-200/40">
                    <h3 className="text-xl font-semibold text-indigo-600 mb-3">Karmik Ders</h3>
                    <p className="text-lg text-gray-700 leading-relaxed">
                      {result.lesson}
                    </p>
                  </div>
                  
                  <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 border border-indigo-200/40">
                    <h3 className="text-xl font-semibold text-indigo-600 mb-3">Rehberlik</h3>
                    <p className="text-lg text-gray-700 leading-relaxed">
                      {result.guidance}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
