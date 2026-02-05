import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Stars, Calendar, Clock, Sparkles, ArrowLeft, RefreshCw } from 'lucide-react';
import { AnalysisLoadingAnimation } from '@/components/AnalysisLoadingAnimation';
import { useStarChartAnalysis } from '@/hooks/useQueries';

interface StarChartSectionProps {
  onBackToHome: () => void;
}

export function StarChartSection({ onBackToHome }: StarChartSectionProps) {
  const [birthDate, setBirthDate] = useState('');
  const [birthTime, setBirthTime] = useState('');
  const [result, setResult] = useState<string | null>(null);
  const [currentStage, setCurrentStage] = useState<string>('');

  const starChartMutation = useStarChartAnalysis();

  const handleAnalyze = async () => {
    if (!birthDate || !birthTime) {
      alert('Lütfen doğum tarihi ve saatini girin.');
      return;
    }

    try {
      setResult(null);
      const reading = await starChartMutation.mutateAsync({
        birthDate,
        birthTime,
        onProgress: (stage: string) => {
          setCurrentStage(stage);
        },
      });
      
      // Get unified text from fortunes array
      const unifiedText = reading.fortunes[0] || 'Yıldız haritanız hazırlanıyor...';
      setResult(unifiedText);
    } catch (error) {
      console.error('Star chart analysis error:', error);
      alert('Analiz sırasında bir hata oluştu. Lütfen tekrar deneyin.');
    }
  };

  const handleRegenerate = async () => {
    if (!birthDate || !birthTime) return;
    
    try {
      setCurrentStage('');
      const reading = await starChartMutation.mutateAsync({
        birthDate,
        birthTime,
        onProgress: (stage: string) => {
          setCurrentStage(stage);
        },
      });
      
      // Get unified text from fortunes array
      const unifiedText = reading.fortunes[0] || 'Yıldız haritanız hazırlanıyor...';
      setResult(unifiedText);
    } catch (error) {
      console.error('Star chart regeneration error:', error);
      alert('Yeniden oluşturma sırasında bir hata oluştu. Lütfen tekrar deneyin.');
    }
  };

  const isAnalyzing = starChartMutation.isPending;
  const canAnalyze = birthDate && birthTime && !isAnalyzing;

  return (
    <div className="relative min-h-screen">
      {/* Background */}
      <div className="fixed inset-0 z-0 bg-gradient-to-br from-violet-100 via-indigo-50 to-blue-100"></div>
      
      <div className="fixed inset-0 z-0 opacity-20">
        <img 
          src="/assets/generated/hero-background.dim_1200x800.png" 
          alt="Background" 
          className="w-full h-full object-cover mix-blend-multiply"
        />
      </div>

      <div className="relative z-10 space-y-8 max-w-4xl mx-auto p-4">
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
              alt="Yıldızname" 
              className="w-full h-full object-contain drop-shadow-2xl"
            />
          </div>
          <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-violet-700 via-indigo-600 to-blue-700 bg-clip-text text-transparent">
            Yıldızname
          </h1>
          <p className="text-gray-700 text-lg">
            Doğum tarihiniz ve saatinizle kişisel yıldız haritanızı keşfedin
          </p>
        </div>

        {/* Input Form */}
        {!result && !isAnalyzing && (
          <Card className="border-2 border-primary/30 shadow-xl bg-gradient-to-br from-violet-50/90 to-indigo-50/90 backdrop-blur-md">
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
              </div>

              <div className="pt-4">
                <Button
                  onClick={handleAnalyze}
                  disabled={!canAnalyze}
                  className="w-full py-6 text-lg font-semibold shadow-lg hover:shadow-xl transition-all"
                >
                  <Stars className="mr-2 h-5 w-5" />
                  Yıldız Haritamı Oluştur
                </Button>
              </div>

              <div className="text-sm text-gray-600 text-center space-y-1">
                <p>✨ Yapay zeka motorumuz doğum bilgilerinizi analiz edecek</p>
                <p>🌟 Gezegen konumlarınız hesaplanacak</p>
                <p>⭐ Kişisel yıldız haritanız oluşturulacak</p>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Loading Animation */}
        {isAnalyzing && (
          <AnalysisLoadingAnimation
            message="Yıldız haritanız oluşturuluyor"
            stage={currentStage}
          />
        )}

        {/* Results Display - Unified Narrative */}
        {result && !isAnalyzing && (
          <div className="space-y-6">
            {/* Result Header with Regenerate Button */}
            <Card className="border-2 border-primary/30 shadow-xl bg-gradient-to-br from-violet-50/90 to-indigo-50/90 backdrop-blur-md">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center gap-2 text-gray-800">
                    <Stars className="h-5 w-5 text-primary" />
                    Yıldız Haritanız Hazır
                  </CardTitle>
                  <Button
                    onClick={handleRegenerate}
                    variant="outline"
                    size="sm"
                    className="border-2 border-primary/30 bg-white/70 backdrop-blur-sm text-gray-800 hover:bg-white"
                  >
                    <RefreshCw className="h-4 w-4 mr-2" />
                    Yeniden Oluştur
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700">
                  Doğum tarihiniz: {new Date(birthDate).toLocaleDateString('tr-TR')} - {birthTime}
                </p>
              </CardContent>
            </Card>

            {/* Unified Narrative Result */}
            <Card className="border-2 border-primary/30 shadow-xl bg-white/95 overflow-hidden">
              <CardHeader className="bg-gradient-to-r from-violet-100/50 to-indigo-100/50 border-b-2 border-primary/20">
                <CardTitle className="flex items-center gap-2 text-gray-800">
                  <div className="p-2 rounded-full bg-primary/20 border border-primary/30">
                    <Sparkles className="h-5 w-5 text-primary" />
                  </div>
                  Yıldız Haritanız
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                <p className="text-gray-700 leading-relaxed text-base md:text-lg whitespace-pre-line">
                  {result}
                </p>
              </CardContent>
            </Card>

            {/* New Analysis Button */}
            <div className="flex justify-center pt-4">
              <Button
                onClick={() => {
                  setResult(null);
                  setBirthDate('');
                  setBirthTime('');
                }}
                variant="outline"
                className="border-2 border-primary/30 bg-white/70 backdrop-blur-sm text-gray-800 hover:bg-white"
              >
                <Stars className="mr-2 h-4 w-4" />
                Yeni Analiz Yap
              </Button>
            </div>
          </div>
        )}

        {/* Info Section */}
        <Card className="border-2 border-primary/20 bg-gradient-to-br from-violet-50/50 to-indigo-50/50 backdrop-blur-md">
          <CardContent className="p-6">
            <div className="space-y-3 text-sm text-gray-600">
              <p className="flex items-start gap-2">
                <span className="text-primary mt-0.5">✨</span>
                <span>
                  Yıldızname analizi, doğum tarihiniz ve saatinize göre gezegen konumlarınızı hesaplar ve kişisel astrolojik haritanızı oluşturur.
                </span>
              </p>
              <p className="flex items-start gap-2">
                <span className="text-primary mt-0.5">🌟</span>
                <span>
                  Güneş, Ay ve Yükselen burçlarınızın yanı sıra diğer gezegen konumlarınız da analiz edilir.
                </span>
              </p>
              <p className="flex items-start gap-2">
                <span className="text-primary mt-0.5">⭐</span>
                <span>
                  Her analiz benzersizdir ve yapay zeka motorumuz tarafından özel olarak sizin için oluşturulur.
                </span>
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
