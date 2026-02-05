import { useState } from 'react';
import { ArrowLeft, Sparkles, Heart, Users } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { AnalysisLoadingAnimation } from '@/components/AnalysisLoadingAnimation';

interface NameAnalysisSectionProps {
  onBackToHome: () => void;
}

type AnalysisType = 'single' | 'compatibility' | 'zodiac' | 'numerology';

export function NameAnalysisSection({ onBackToHome }: NameAnalysisSectionProps) {
  const [analysisType, setAnalysisType] = useState<AnalysisType>('single');
  const [singleName, setSingleName] = useState('');
  const [femaleName, setFemaleName] = useState('');
  const [maleName, setMaleName] = useState('');
  const [femaleZodiac, setFemaleZodiac] = useState('');
  const [maleZodiac, setMaleZodiac] = useState('');
  const [numerologyInput, setNumerologyInput] = useState('');
  const [numerologyType, setNumerologyType] = useState<'name' | 'birthdate'>('name');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const [compatibilityPercentage, setCompatibilityPercentage] = useState<number | null>(null);

  const zodiacSigns = [
    'Koç', 'Boğa', 'İkizler', 'Yengeç', 'Aslan', 'Başak',
    'Terazi', 'Akrep', 'Yay', 'Oğlak', 'Kova', 'Balık'
  ];

  const handleAnalyze = async () => {
    setIsAnalyzing(true);
    setResult(null);
    setCompatibilityPercentage(null);

    // Simulate AI analysis
    await new Promise(resolve => setTimeout(resolve, 3000));

    // Generate mock results based on analysis type
    if (analysisType === 'single') {
      setResult(`${singleName} ismi için detaylı analiz:\n\nBu isim güçlü bir enerji taşıyor ve sahibine özel yetenekler kazandırıyor. Yaratıcılık ve liderlik özellikleri ön planda. Sosyal ilişkilerde başarılı, kariyerde yükselme potansiyeli yüksek.`);
    } else if (analysisType === 'compatibility') {
      const percentage = Math.floor(Math.random() * 41) + 60; // 60-100 arası
      setCompatibilityPercentage(percentage);
      setResult(`${femaleName} ve ${maleName} uyum analizi:\n\nİsimlerinizin enerjileri birbirini tamamlıyor. Ortak hedefleriniz ve değerleriniz uyumlu. İletişim konusunda güçlüsünüz ve birbirinizi destekliyorsunuz.`);
    } else if (analysisType === 'zodiac') {
      const percentage = Math.floor(Math.random() * 41) + 60;
      setCompatibilityPercentage(percentage);
      setResult(`${femaleZodiac} ve ${maleZodiac} burç uyumu:\n\nBu burç kombinasyonu dengeli bir ilişki vaat ediyor. Farklılıklarınız sizi tamamlıyor ve birlikte güçlü bir ekip oluşturuyorsunuz. Aşk, aile ve kariyer konularında uyumlusunuz.`);
    } else if (analysisType === 'numerology') {
      setResult(`Numeroloji analizi:\n\nGirdiğiniz bilgilere göre yaşam yolu numaranız özel bir anlam taşıyor. Kişiliğiniz yaratıcı ve sezgisel. Manevi gelişiminiz güçlü, içsel bilgeliğinize güvenin.`);
    }

    setIsAnalyzing(false);
  };

  const canAnalyze = () => {
    if (analysisType === 'single') return singleName.trim().length > 0;
    if (analysisType === 'compatibility') return femaleName.trim().length > 0 && maleName.trim().length > 0;
    if (analysisType === 'zodiac') return femaleZodiac && maleZodiac;
    if (analysisType === 'numerology') return numerologyInput.trim().length > 0;
    return false;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 py-8">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={onBackToHome}
            className="rounded-full hover:bg-white/50"
          >
            <ArrowLeft className="h-6 w-6" />
          </Button>
          <div>
            <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 bg-clip-text text-transparent">
              Analizler
            </h1>
            <p className="text-gray-600 mt-1">İsim, uyum ve numeroloji analizleri</p>
          </div>
        </div>

        {/* Analysis Type Selection */}
        <Card className="border-2 border-purple-200/50 shadow-xl bg-white/95">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-purple-600" />
              Analiz Türü Seçin
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              <Button
                variant={analysisType === 'single' ? 'default' : 'outline'}
                onClick={() => setAnalysisType('single')}
                className={`h-auto py-4 flex flex-col items-center gap-2 ${
                  analysisType === 'single'
                    ? 'bg-gradient-to-br from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 shadow-lg'
                    : 'border-purple-200 hover:bg-purple-50'
                }`}
              >
                <Sparkles className="h-6 w-6" />
                <span className="text-sm font-medium">İsim Analizi</span>
              </Button>
              <Button
                variant={analysisType === 'compatibility' ? 'default' : 'outline'}
                onClick={() => setAnalysisType('compatibility')}
                className={`h-auto py-4 flex flex-col items-center gap-2 ${
                  analysisType === 'compatibility'
                    ? 'bg-gradient-to-br from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600 shadow-lg'
                    : 'border-purple-200 hover:bg-purple-50'
                }`}
              >
                <Heart className="h-6 w-6" />
                <span className="text-sm font-medium">İsim Uyumu</span>
              </Button>
              <Button
                variant={analysisType === 'zodiac' ? 'default' : 'outline'}
                onClick={() => setAnalysisType('zodiac')}
                className={`h-auto py-4 flex flex-col items-center gap-2 ${
                  analysisType === 'zodiac'
                    ? 'bg-gradient-to-br from-blue-500 to-indigo-500 hover:from-blue-600 hover:to-indigo-600 shadow-lg'
                    : 'border-purple-200 hover:bg-purple-50'
                }`}
              >
                <Users className="h-6 w-6" />
                <span className="text-sm font-medium">Burç Uyumu</span>
              </Button>
              <Button
                variant={analysisType === 'numerology' ? 'default' : 'outline'}
                onClick={() => setAnalysisType('numerology')}
                className={`h-auto py-4 flex flex-col items-center gap-2 ${
                  analysisType === 'numerology'
                    ? 'bg-gradient-to-br from-indigo-500 to-purple-500 hover:from-indigo-600 hover:to-purple-600 shadow-lg'
                    : 'border-purple-200 hover:bg-purple-50'
                }`}
              >
                <Sparkles className="h-6 w-6" />
                <span className="text-sm font-medium">Numeroloji</span>
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Input Form */}
        <Card className="border-2 border-purple-200/50 shadow-xl bg-white/95">
          <CardContent className="pt-6">
            {analysisType === 'single' && (
              <div className="space-y-4">
                <div>
                  <Label htmlFor="singleName">İsim</Label>
                  <Input
                    id="singleName"
                    value={singleName}
                    onChange={(e) => setSingleName(e.target.value)}
                    placeholder="İsminizi girin"
                    className="mt-1"
                  />
                </div>
              </div>
            )}

            {analysisType === 'compatibility' && (
              <div className="space-y-4">
                <div>
                  <Label htmlFor="femaleName">Kadın İsmi</Label>
                  <Input
                    id="femaleName"
                    value={femaleName}
                    onChange={(e) => setFemaleName(e.target.value)}
                    placeholder="Kadın ismini girin"
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label htmlFor="maleName">Erkek İsmi</Label>
                  <Input
                    id="maleName"
                    value={maleName}
                    onChange={(e) => setMaleName(e.target.value)}
                    placeholder="Erkek ismini girin"
                    className="mt-1"
                  />
                </div>
              </div>
            )}

            {analysisType === 'zodiac' && (
              <div className="space-y-4">
                <div>
                  <Label htmlFor="femaleZodiac">Kadın Burcu</Label>
                  <Select value={femaleZodiac} onValueChange={setFemaleZodiac}>
                    <SelectTrigger className="mt-1">
                      <SelectValue placeholder="Burç seçin" />
                    </SelectTrigger>
                    <SelectContent>
                      {zodiacSigns.map((sign) => (
                        <SelectItem key={sign} value={sign}>
                          {sign}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="maleZodiac">Erkek Burcu</Label>
                  <Select value={maleZodiac} onValueChange={setMaleZodiac}>
                    <SelectTrigger className="mt-1">
                      <SelectValue placeholder="Burç seçin" />
                    </SelectTrigger>
                    <SelectContent>
                      {zodiacSigns.map((sign) => (
                        <SelectItem key={sign} value={sign}>
                          {sign}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            )}

            {analysisType === 'numerology' && (
              <div className="space-y-4">
                <div>
                  <Label>Analiz Türü</Label>
                  <div className="flex gap-4 mt-2">
                    <Button
                      variant={numerologyType === 'name' ? 'default' : 'outline'}
                      onClick={() => setNumerologyType('name')}
                      className="flex-1"
                    >
                      İsim
                    </Button>
                    <Button
                      variant={numerologyType === 'birthdate' ? 'default' : 'outline'}
                      onClick={() => setNumerologyType('birthdate')}
                      className="flex-1"
                    >
                      Doğum Tarihi
                    </Button>
                  </div>
                </div>
                <div>
                  <Label htmlFor="numerologyInput">
                    {numerologyType === 'name' ? 'İsim' : 'Doğum Tarihi'}
                  </Label>
                  <Input
                    id="numerologyInput"
                    value={numerologyInput}
                    onChange={(e) => setNumerologyInput(e.target.value)}
                    placeholder={numerologyType === 'name' ? 'İsminizi girin' : 'GG.AA.YYYY'}
                    className="mt-1"
                  />
                </div>
              </div>
            )}

            <Button
              onClick={handleAnalyze}
              disabled={!canAnalyze() || isAnalyzing}
              className="w-full mt-6 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
            >
              {isAnalyzing ? 'Analiz Ediliyor...' : 'Analiz Et'}
            </Button>
          </CardContent>
        </Card>

        {/* Loading Animation */}
        {isAnalyzing && (
          <AnalysisLoadingAnimation message="Analiz yapılıyor" />
        )}

        {/* Results */}
        {result && !isAnalyzing && (
          <Card className="border-2 border-purple-200/50 shadow-xl bg-gradient-to-br from-purple-50/80 via-pink-50/80 to-blue-50/80">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-purple-600" />
                Analiz Sonucu
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {compatibilityPercentage !== null && (
                <div className="text-center py-4">
                  <div className="text-5xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                    %{compatibilityPercentage}
                  </div>
                  <p className="text-gray-600 mt-2">Uyum Oranı</p>
                  <div className="w-full bg-gray-200 rounded-full h-3 mt-4">
                    <div
                      className="bg-gradient-to-r from-purple-600 to-pink-600 h-3 rounded-full transition-all duration-1000"
                      style={{ width: `${compatibilityPercentage}%` }}
                    />
                  </div>
                </div>
              )}
              <div className="prose prose-purple max-w-none">
                <p className="text-gray-700 whitespace-pre-line leading-relaxed">
                  {result}
                </p>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
