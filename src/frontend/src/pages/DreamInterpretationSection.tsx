import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { CloudMoon, RotateCcw, Sparkles, ArrowLeft } from 'lucide-react';
import { AnalysisLoadingAnimation } from '@/components/AnalysisLoadingAnimation';
import { useDreamInterpretation } from '@/hooks/useQueries';
import { Alert, AlertDescription } from '@/components/ui/alert';

interface DreamInterpretationSectionProps {
  onBackToHome: () => void;
}

const CATEGORIES = ['Aşk', 'Sağlık', 'Aile', 'Kariyer', 'Para'];

export function DreamInterpretationSection({ onBackToHome }: DreamInterpretationSectionProps) {
  const [dreamText, setDreamText] = useState('');
  const [results, setResults] = useState<Record<string, string> | null>(null);
  const [currentStage, setCurrentStage] = useState<string>('');

  const dreamMutation = useDreamInterpretation();

  const handleAnalyze = async () => {
    if (!dreamText.trim()) return;

    try {
      const result = await dreamMutation.mutateAsync({
        dreamText: dreamText.trim(),
        onProgress: (stage) => setCurrentStage(stage),
      });
      
      // Convert array of strings to category-based object
      const categoryResults: Record<string, string> = {};
      result.vision.forEach((interpretation, index) => {
        if (index < CATEGORIES.length) {
          categoryResults[CATEGORIES[index]] = interpretation;
        }
      });
      
      setResults(categoryResults);
    } catch (error) {
      console.error('Dream interpretation error:', error);
    }
  };

  const handleReset = () => {
    setDreamText('');
    setResults(null);
    setCurrentStage('');
  };

  const isAnalyzing = dreamMutation.isPending;
  const canAnalyze = dreamText.trim().length >= 10;

  return (
    <div className="relative min-h-screen">
      {/* Background */}
      <div className="fixed inset-0 z-0 bg-gradient-to-br from-blue-100 via-indigo-50 to-purple-100"></div>
      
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

        {/* Hero Section */}
        <div className="text-center space-y-2 bg-white/80 backdrop-blur-md rounded-2xl p-6 md:p-8 border-2 border-primary/30 shadow-2xl">
          <div className="w-24 h-24 mx-auto mb-4 flex items-center justify-center">
            <img 
              src="/assets/generated/dream-interpretation-icon-transparent.dim_200x200.png" 
              alt="Rüya Yorumları" 
              className="w-full h-full object-contain drop-shadow-2xl"
            />
          </div>
          <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-blue-700 via-indigo-600 to-purple-700 bg-clip-text text-transparent">
            Rüya Yorumları
          </h1>
          <p className="text-gray-700 text-lg">Rüyalarınızın gizemli anlamlarını keşfedin</p>
        </div>

        {!results ? (
          <>
            {/* Dream Input Form */}
            <Card className="border-2 border-primary/30 shadow-lg bg-gradient-to-br from-blue-50/90 to-purple-50/90 backdrop-blur-md">
              <CardHeader>
                <CardTitle className="text-center text-2xl text-gray-800">
                  🌙 Rüyanızı Anlatın
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-center text-gray-700">
                  Gördüğünüz rüyayı detaylı bir şekilde yazın. Ne kadar çok detay verirseniz, yorum o kadar zengin olur.
                </p>
                
                <Textarea
                  value={dreamText}
                  onChange={(e) => setDreamText(e.target.value)}
                  placeholder="Rüyanızı buraya yazın... Örneğin: 'Dün gece rüyamda büyük bir bahçede yürüyordum. Etrafımda renkli çiçekler vardı ve gökyüzü çok parlaktı...'"
                  className="min-h-[200px] text-base resize-none border-2 border-primary/20 focus:border-primary/40 bg-white"
                  disabled={isAnalyzing}
                />

                <div className="flex items-center justify-between text-sm text-gray-600">
                  <span>{dreamText.length} karakter</span>
                  <span className={canAnalyze ? 'text-green-600 font-semibold' : 'text-gray-500'}>
                    {canAnalyze ? '✓ Analiz için hazır' : 'En az 10 karakter gerekli'}
                  </span>
                </div>
              </CardContent>
            </Card>

            {/* Loading Animation */}
            {isAnalyzing && (
              <AnalysisLoadingAnimation 
                message="Rüyanız analiz ediliyor"
                stage={currentStage}
              />
            )}

            {/* Action Buttons */}
            {!isAnalyzing && (
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button
                  onClick={handleAnalyze}
                  disabled={!canAnalyze}
                  size="lg"
                  className="shadow-lg"
                >
                  <Sparkles className="mr-2 h-5 w-5" />
                  Rüyayı Yorumla
                </Button>
                <Button
                  onClick={handleReset}
                  variant="outline"
                  size="lg"
                  className="border-2 border-primary/30 bg-white/70 backdrop-blur-sm text-gray-800 hover:bg-white"
                >
                  <RotateCcw className="mr-2 h-5 w-5" />
                  Temizle
                </Button>
              </div>
            )}

            {dreamMutation.isError && (
              <Alert variant="destructive">
                <AlertDescription>
                  Bir hata oluştu. Lütfen tekrar deneyin.
                </AlertDescription>
              </Alert>
            )}
          </>
        ) : (
          <>
            {/* Results */}
            <Card className="border-2 border-primary/30 shadow-lg bg-gradient-to-br from-blue-50/90 to-purple-50/90 backdrop-blur-md">
              <CardHeader>
                <CardTitle className="text-center text-2xl text-gray-800">
                  ✨ Rüya Yorumunuz
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Dream Summary */}
                <div className="bg-white/60 rounded-lg p-4 border border-primary/20">
                  <h3 className="text-lg font-bold text-gray-800 mb-2">📖 Rüyanız:</h3>
                  <p className="text-gray-700 italic leading-relaxed">
                    "{dreamText.substring(0, 200)}{dreamText.length > 200 ? '...' : ''}"
                  </p>
                </div>

                {/* Interpretations by Category */}
                {Object.entries(results).map(([category, interpretation]) => (
                  <div key={category} className="p-4 rounded-lg bg-white/70 backdrop-blur-sm border-2 border-primary/20 shadow-lg hover:shadow-xl hover:border-primary/40 transition-all">
                    <h3 className="font-semibold text-primary mb-2 flex items-center gap-2">
                      <span className="text-xl">
                        {category === 'Aşk' && '💕'}
                        {category === 'Sağlık' && '🌿'}
                        {category === 'Aile' && '👨‍👩‍👧‍👦'}
                        {category === 'Kariyer' && '💼'}
                        {category === 'Para' && '💰'}
                      </span>
                      {category}
                    </h3>
                    <p className="text-sm leading-relaxed text-gray-700">{interpretation}</p>
                  </div>
                ))}

                {/* Mystical Note */}
                <div className="mt-6 p-4 bg-gradient-to-r from-blue-100/50 to-purple-100/50 rounded-lg border border-primary/20">
                  <p className="text-sm text-gray-700 text-center italic">
                    🌟 Rüyalar bilinçaltımızın mesajlarıdır. Bu yorumlar size rehberlik etmek için hazırlanmıştır.
                  </p>
                </div>
              </CardContent>
            </Card>

            <div className="flex justify-center">
              <Button
                onClick={handleReset}
                size="lg"
                className="shadow-lg"
              >
                <RotateCcw className="mr-2 h-5 w-5" />
                Yeni Rüya Yorumla
              </Button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
