import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Calendar, Clock, MapPin, Sparkles, ArrowLeft, TrendingUp, Zap } from 'lucide-react';
import { AnalysisLoadingAnimation } from '@/components/AnalysisLoadingAnimation';
import { usePersonalAstrologyTimeline } from '@/hooks/useQueries';

interface PersonalAstrologyTimelineSectionProps {
  onBackToHome: () => void;
}

interface TimelineResult {
  summary: string;
  energyWaves: Array<{
    period: string;
    intensity: number;
    description: string;
    startTime: string;
    endTime: string;
  }>;
  astroEvents: Array<{
    planet: string;
    eventType: string;
    sign: string;
    description: string;
    timestamp: string;
  }>;
  majorPeriods: Array<{
    theme: string;
    description: string;
    startTime: string;
    endTime: string;
  }>;
}

export function PersonalAstrologyTimelineSection({ onBackToHome }: PersonalAstrologyTimelineSectionProps) {
  const [birthDate, setBirthDate] = useState('');
  const [birthTime, setBirthTime] = useState('');
  const [birthCity, setBirthCity] = useState('');
  const [birthCountry, setBirthCountry] = useState('Türkiye');
  const [result, setResult] = useState<TimelineResult | null>(null);
  const [currentStage, setCurrentStage] = useState<string>('');

  const timelineMutation = usePersonalAstrologyTimeline();

  const handleAnalyze = async () => {
    if (!birthDate || !birthTime || !birthCity) {
      alert('Lütfen tüm doğum bilgilerini girin.');
      return;
    }

    try {
      setResult(null);
      const timeline = await timelineMutation.mutateAsync({
        birthDate,
        birthTime,
        birthCity,
        birthCountry,
        onProgress: (stage: string) => {
          setCurrentStage(stage);
        },
      });
      
      setResult(timeline);
    } catch (error) {
      console.error('Personal astrology timeline error:', error);
      alert('Analiz sırasında bir hata oluştu. Lütfen tekrar deneyin.');
    }
  };

  const isAnalyzing = timelineMutation.isPending;
  const canAnalyze = birthDate && birthTime && birthCity && !isAnalyzing;

  return (
    <div className="relative min-h-screen">
      {/* Background */}
      <div className="fixed inset-0 z-0 bg-gradient-to-br from-indigo-100 via-purple-50 to-pink-100"></div>
      
      <div className="fixed inset-0 z-0 opacity-20">
        <img 
          src="/assets/generated/hero-background.dim_1200x800.png" 
          alt="Background" 
          className="w-full h-full object-cover mix-blend-multiply"
        />
      </div>

      <div className="relative z-10 space-y-8 max-w-5xl mx-auto p-4">
        {/* Back Button */}
        <div className="flex items-center gap-4">
          <Button
            variant="outline"
            onClick={onBackToHome}
            className="bg-white/70 backdrop-blur-sm border-primary/30 text-gray-800 hover:bg-white"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Ana Sayfa
          </Button>
        </div>

        {/* Header Section */}
        <div className="text-center space-y-2 bg-white/80 backdrop-blur-md rounded-2xl p-6 md:p-8 border-2 border-primary/30 shadow-2xl">
          <div className="w-24 h-24 mx-auto mb-4 flex items-center justify-center">
            <img 
              src="/assets/generated/yildizname-icon-transparent.dim_200x200.png" 
              alt="Kişisel Astroloji Zaman Çizelgesi" 
              className="w-full h-full object-contain drop-shadow-2xl"
            />
          </div>
          <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-indigo-700 via-purple-600 to-pink-700 bg-clip-text text-transparent">
            Kişisel Astroloji Zaman Çizelgesi
          </h1>
          <p className="text-gray-700 text-lg">
            Gezegen geçişlerinizi ve enerji akışınızı keşfedin
          </p>
        </div>

        {/* Input Form */}
        {!result && !isAnalyzing && (
          <Card className="border-2 border-primary/30 shadow-xl bg-gradient-to-br from-indigo-50/90 to-purple-50/90 backdrop-blur-md">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-gray-800">
                <Sparkles className="h-5 w-5 text-primary" />
                Doğum Bilgileriniz
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Birth Date Input */}
                <div className="space-y-2">
                  <Label htmlFor="birthDate" className="flex items-center gap-2 text-gray-700">
                    <Calendar className="h-4 w-4 text-primary" />
                    Doğum Tarihi
                  </Label>
                  <Input
                    id="birthDate"
                    type="date"
                    value={birthDate}
                    onChange={(e) => setBirthDate(e.target.value)}
                    className="border-2 border-primary/30 focus:border-primary/60 bg-white"
                    placeholder="GG/AA/YYYY"
                  />
                </div>

                {/* Birth Time Input */}
                <div className="space-y-2">
                  <Label htmlFor="birthTime" className="flex items-center gap-2 text-gray-700">
                    <Clock className="h-4 w-4 text-primary" />
                    Doğum Saati
                  </Label>
                  <Input
                    id="birthTime"
                    type="time"
                    value={birthTime}
                    onChange={(e) => setBirthTime(e.target.value)}
                    className="border-2 border-primary/30 focus:border-primary/60 bg-white"
                    placeholder="SS:DD"
                  />
                </div>

                {/* Birth City Input */}
                <div className="space-y-2">
                  <Label htmlFor="birthCity" className="flex items-center gap-2 text-gray-700">
                    <MapPin className="h-4 w-4 text-primary" />
                    Doğum Yeri (Şehir)
                  </Label>
                  <Input
                    id="birthCity"
                    type="text"
                    value={birthCity}
                    onChange={(e) => setBirthCity(e.target.value)}
                    className="border-2 border-primary/30 focus:border-primary/60 bg-white"
                    placeholder="Örn: İstanbul"
                  />
                </div>

                {/* Birth Country Input */}
                <div className="space-y-2">
                  <Label htmlFor="birthCountry" className="flex items-center gap-2 text-gray-700">
                    <MapPin className="h-4 w-4 text-primary" />
                    Ülke
                  </Label>
                  <Input
                    id="birthCountry"
                    type="text"
                    value={birthCountry}
                    onChange={(e) => setBirthCountry(e.target.value)}
                    className="border-2 border-primary/30 focus:border-primary/60 bg-white"
                    placeholder="Türkiye"
                  />
                </div>
              </div>

              <div className="pt-4">
                <Button
                  onClick={handleAnalyze}
                  disabled={!canAnalyze}
                  className="w-full py-6 text-lg font-semibold shadow-lg hover:shadow-xl transition-all"
                >
                  <TrendingUp className="mr-2 h-5 w-5" />
                  Zaman Çizelgemi Oluştur
                </Button>
              </div>

              <div className="text-sm text-gray-600 text-center space-y-1">
                <p>✨ Gezegen konumlarınız hesaplanacak</p>
                <p>🌟 Enerji dalgalarınız analiz edilecek</p>
                <p>⭐ Kişisel astroloji zaman çizelgeniz oluşturulacak</p>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Loading Animation */}
        {isAnalyzing && (
          <AnalysisLoadingAnimation
            message="Astroloji zaman çizelgeniz oluşturuluyor"
            stage={currentStage}
          />
        )}

        {/* Results Display */}
        {result && !isAnalyzing && (
          <div className="space-y-6">
            {/* Summary */}
            <Card className="border-2 border-primary/30 shadow-xl bg-white/95 overflow-hidden">
              <CardHeader className="bg-gradient-to-r from-indigo-100/50 to-purple-100/50 border-b-2 border-primary/20">
                <CardTitle className="flex items-center gap-2 text-gray-800">
                  <Sparkles className="h-5 w-5 text-primary" />
                  Genel Bakış
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                <p className="text-gray-700 leading-relaxed text-base md:text-lg whitespace-pre-line">
                  {result.summary}
                </p>
              </CardContent>
            </Card>

            {/* Energy Waves Graph */}
            <Card className="border-2 border-primary/30 shadow-xl bg-white/95">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-gray-800">
                  <Zap className="h-5 w-5 text-amber-500" />
                  Enerji Dalgaları
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                <div className="space-y-4">
                  {/* Graph */}
                  <div className="flex items-end justify-between h-48 gap-2">
                    {result.energyWaves.map((wave, idx) => (
                      <div key={idx} className="flex-1 flex flex-col items-center gap-2">
                        <div className="relative w-full flex items-end justify-center h-40">
                          <div
                            className="w-full bg-gradient-to-t from-indigo-400 to-purple-400 rounded-t-lg transition-all duration-1000 animate-gentle-wave"
                            style={{
                              height: `${wave.intensity * 10}%`,
                              animationDelay: `${idx * 0.1}s`,
                            }}
                            title={wave.description}
                          />
                        </div>
                        <div className="text-xs text-gray-600 font-medium text-center">
                          {wave.period}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Wave Details */}
                  <div className="space-y-3 mt-6">
                    {result.energyWaves.map((wave, idx) => (
                      <div key={idx} className="p-4 rounded-lg bg-gradient-to-r from-indigo-50 to-purple-50 border border-primary/20">
                        <div className="flex items-center justify-between mb-2">
                          <h4 className="font-semibold text-gray-800">{wave.period}</h4>
                          <span className="text-sm text-gray-600">
                            Yoğunluk: {wave.intensity}/10
                          </span>
                        </div>
                        <p className="text-sm text-gray-700">{wave.description}</p>
                        <p className="text-xs text-gray-500 mt-2">
                          {new Date(wave.startTime).toLocaleDateString('tr-TR')} - {new Date(wave.endTime).toLocaleDateString('tr-TR')}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Astro Events */}
            {result.astroEvents.length > 0 && (
              <Card className="border-2 border-primary/30 shadow-xl bg-white/95">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-gray-800">
                    <TrendingUp className="h-5 w-5 text-indigo-500" />
                    Önemli Gezegen Geçişleri
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <div className="space-y-3">
                    {result.astroEvents.map((event, idx) => (
                      <div key={idx} className="p-4 rounded-lg bg-gradient-to-r from-indigo-50 to-blue-50 border border-primary/20">
                        <div className="flex items-start gap-3">
                          <div className="p-2 rounded-full bg-indigo-100 border border-indigo-200 flex-shrink-0">
                            <Sparkles className="h-4 w-4 text-indigo-600" />
                          </div>
                          <div className="flex-1">
                            <h4 className="font-semibold text-gray-800 mb-1">
                              {event.planet} - {event.eventType}
                            </h4>
                            <p className="text-sm text-gray-700 mb-2">{event.description}</p>
                            <div className="flex items-center gap-2 text-xs text-gray-500">
                              <span className="px-2 py-1 rounded-full bg-indigo-100 border border-indigo-200">
                                {event.sign}
                              </span>
                              <span>{new Date(event.timestamp).toLocaleDateString('tr-TR')}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Major Periods */}
            {result.majorPeriods.length > 0 && (
              <Card className="border-2 border-primary/30 shadow-xl bg-white/95">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-gray-800">
                    <Calendar className="h-5 w-5 text-purple-500" />
                    Önemli Dönemler
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <div className="space-y-3">
                    {result.majorPeriods.map((period, idx) => (
                      <div key={idx} className="p-4 rounded-lg bg-gradient-to-r from-purple-50 to-pink-50 border border-primary/20">
                        <h4 className="font-semibold text-gray-800 mb-2">{period.theme}</h4>
                        <p className="text-sm text-gray-700 mb-2">{period.description}</p>
                        <p className="text-xs text-gray-500">
                          {new Date(period.startTime).toLocaleDateString('tr-TR')} - {new Date(period.endTime).toLocaleDateString('tr-TR')}
                        </p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}

            {/* New Analysis Button */}
            <div className="flex justify-center pt-4">
              <Button
                onClick={() => {
                  setResult(null);
                  setBirthDate('');
                  setBirthTime('');
                  setBirthCity('');
                  setBirthCountry('Türkiye');
                }}
                variant="outline"
                className="border-2 border-primary/30 bg-white/70 backdrop-blur-sm text-gray-800 hover:bg-white"
              >
                <TrendingUp className="mr-2 h-4 w-4" />
                Yeni Analiz Yap
              </Button>
            </div>
          </div>
        )}

        {/* Info Section */}
        <Card className="border-2 border-primary/20 bg-gradient-to-br from-indigo-50/50 to-purple-50/50 backdrop-blur-md">
          <CardContent className="p-6">
            <div className="space-y-3 text-sm text-gray-600">
              <p className="flex items-start gap-2">
                <span className="text-primary mt-0.5">✨</span>
                <span>
                  Kişisel astroloji zaman çizelgesi, doğum bilgilerinize göre gezegen geçişlerinizi ve enerji akışınızı analiz eder.
                </span>
              </p>
              <p className="flex items-start gap-2">
                <span className="text-primary mt-0.5">🌟</span>
                <span>
                  Günlük, haftalık ve aylık enerji dalgalarınızı görselleştirerek dönemsel değişimleri takip edebilirsiniz.
                </span>
              </p>
              <p className="flex items-start gap-2">
                <span className="text-primary mt-0.5">⭐</span>
                <span>
                  Önemli gezegen geçişleri ve dönemler hakkında detaylı bilgi alarak geleceğinizi planlayabilirsiniz.
                </span>
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

