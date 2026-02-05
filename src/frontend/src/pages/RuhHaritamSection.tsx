import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowLeft, Heart, Sparkles, Radio, Palette, TrendingUp } from 'lucide-react';
import { useSoulMapAnalysis } from '@/hooks/useQueries';
import { AnalysisLoadingAnimation } from '@/components/AnalysisLoadingAnimation';

type Section = 'home' | 'horoscope' | 'palm' | 'coffee' | 'analizler' | 'tarot' | 'starchart' | 'dream' | 'frequency' | 'minigames' | 'ruhani-rehberlik' | 'ruh-haritam' | 'personal-astrology-timeline';

interface RuhHaritamSectionProps {
  onSectionChange: (section: Section) => void;
}

interface MoodEntry {
  date: string;
  mood: string;
  energy: number;
}

interface SoulMapResult {
  meditation: string;
  frequency: string;
  color: string;
  colorHex: string;
  guidance: string;
}

const moods = [
  { id: 'mutlu', label: 'Mutlu', emoji: '😊', color: 'from-yellow-200 to-orange-200' },
  { id: 'huzurlu', label: 'Huzurlu', emoji: '😌', color: 'from-blue-200 to-cyan-200' },
  { id: 'enerjik', label: 'Enerjik', emoji: '⚡', color: 'from-green-200 to-emerald-200' },
  { id: 'yorgun', label: 'Yorgun', emoji: '😴', color: 'from-purple-200 to-indigo-200' },
  { id: 'stresli', label: 'Stresli', emoji: '😰', color: 'from-red-200 to-pink-200' },
  { id: 'melankolik', label: 'Melankolik', emoji: '😔', color: 'from-gray-200 to-slate-200' },
  { id: 'umutlu', label: 'Umutlu', emoji: '🌟', color: 'from-amber-200 to-yellow-200' },
  { id: 'sakin', label: 'Sakin', emoji: '🧘', color: 'from-teal-200 to-cyan-200' },
];

export function RuhHaritamSection({ onSectionChange }: RuhHaritamSectionProps) {
  const [selectedMood, setSelectedMood] = useState<string | null>(null);
  const [result, setResult] = useState<SoulMapResult | null>(null);
  const [moodHistory, setMoodHistory] = useState<MoodEntry[]>([]);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisStage, setAnalysisStage] = useState('');

  const soulMapMutation = useSoulMapAnalysis();

  // Load mood history from localStorage
  useEffect(() => {
    const stored = localStorage.getItem('moodHistory');
    if (stored) {
      try {
        setMoodHistory(JSON.parse(stored));
      } catch (e) {
        console.error('Failed to parse mood history:', e);
      }
    }
  }, []);

  // Save mood history to localStorage
  const saveMoodHistory = (history: MoodEntry[]) => {
    localStorage.setItem('moodHistory', JSON.stringify(history));
    setMoodHistory(history);
  };

  const handleAnalyze = async () => {
    if (!selectedMood) return;

    setIsAnalyzing(true);
    setResult(null);

    try {
      const analysis = await soulMapMutation.mutateAsync({
        mood: selectedMood,
        onProgress: (stage: string) => {
          setAnalysisStage(stage);
        },
      });

      setResult(analysis);

      // Save to mood history
      const today = new Date().toISOString().split('T')[0];
      const moodData = moods.find(m => m.id === selectedMood);
      const energy = ['mutlu', 'enerjik', 'umutlu'].includes(selectedMood) ? 8 :
                     ['huzurlu', 'sakin'].includes(selectedMood) ? 6 :
                     ['melankolik', 'yorgun'].includes(selectedMood) ? 4 : 5;

      const newEntry: MoodEntry = {
        date: today,
        mood: moodData?.label || selectedMood,
        energy,
      };

      // Keep last 30 days
      const updatedHistory = [newEntry, ...moodHistory.filter(e => e.date !== today)].slice(0, 30);
      saveMoodHistory(updatedHistory);
    } catch (error) {
      console.error('Soul map analysis failed:', error);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleReset = () => {
    setSelectedMood(null);
    setResult(null);
  };

  // Get last 7 days for graph
  const last7Days = Array.from({ length: 7 }, (_, i) => {
    const date = new Date();
    date.setDate(date.getDate() - (6 - i));
    return date.toISOString().split('T')[0];
  });

  const graphData = last7Days.map(date => {
    const entry = moodHistory.find(e => e.date === date);
    return {
      date: new Date(date).toLocaleDateString('tr-TR', { weekday: 'short' }),
      energy: entry?.energy || 0,
      mood: entry?.mood || '',
    };
  });

  const maxEnergy = 10;

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50 py-8 px-4">
      <div className="max-w-4xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => onSectionChange('home')}
            className="rounded-full hover:bg-white/50"
          >
            <ArrowLeft className="h-6 w-6" />
          </Button>
          <div>
            <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 bg-clip-text text-transparent">
              Kişisel Ruh Haritam
            </h1>
            <p className="text-gray-600 mt-1">Ruh halinize özel rehberlik ve öneriler</p>
          </div>
        </div>

        {/* Quick Access to Personal Astrology Timeline */}
        <Card className="border-2 border-indigo-200/60 shadow-mystical bg-gradient-to-r from-indigo-50/90 to-purple-50/90 backdrop-blur-sm">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <TrendingUp className="h-8 w-8 text-indigo-600" />
                <div>
                  <h3 className="font-semibold text-gray-800">Kişisel Astroloji Zaman Çizelgesi</h3>
                  <p className="text-sm text-gray-600">Gezegen geçişlerinizi ve enerji akışınızı keşfedin</p>
                </div>
              </div>
              <Button
                onClick={() => onSectionChange('personal-astrology-timeline')}
                className="bg-gradient-to-r from-indigo-500 to-purple-500 hover:from-indigo-600 hover:to-purple-600"
              >
                Keşfet
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Mood Selection */}
        {!result && (
          <Card className="border-2 border-purple-200/60 shadow-mystical bg-white/95 backdrop-blur-sm animate-fade-in-scale">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-2xl">
                <Heart className="h-6 w-6 text-pink-500" />
                Şu An Nasıl Hissediyorsunuz?
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {moods.map((mood) => (
                  <button
                    key={mood.id}
                    onClick={() => setSelectedMood(mood.id)}
                    className={`p-6 rounded-2xl border-2 transition-all duration-300 ${
                      selectedMood === mood.id
                        ? 'border-purple-500 bg-gradient-to-br ' + mood.color + ' shadow-glow scale-105'
                        : 'border-gray-200 bg-white hover:border-purple-300 hover:shadow-md'
                    }`}
                  >
                    <div className="text-4xl mb-2">{mood.emoji}</div>
                    <div className="text-sm font-medium text-gray-700">{mood.label}</div>
                  </button>
                ))}
              </div>

              <Button
                onClick={handleAnalyze}
                disabled={!selectedMood || isAnalyzing}
                className="w-full py-6 text-lg bg-gradient-to-r from-purple-500 via-pink-500 to-blue-500 hover:from-purple-600 hover:via-pink-600 hover:to-blue-600 shadow-lg"
              >
                <Sparkles className="mr-2 h-5 w-5" />
                Ruh Haritamı Oluştur
              </Button>
            </CardContent>
          </Card>
        )}

        {/* Loading Animation */}
        {isAnalyzing && (
          <div className="animate-fade-in-scale">
            <AnalysisLoadingAnimation
              message="Ruh haritanız oluşturuluyor"
              stage={analysisStage}
            />
          </div>
        )}

        {/* Results */}
        {result && !isAnalyzing && (
          <div className="space-y-6 animate-fade-in-scale">
            {/* Daily Color */}
            <Card className="border-2 border-purple-200/60 shadow-mystical bg-white/95 backdrop-blur-sm overflow-hidden">
              <div
                className="h-32 flex items-center justify-center transition-all duration-1000 animate-gentle-wave"
                style={{ backgroundColor: result.colorHex }}
              >
                <div className="text-center">
                  <Palette className="h-12 w-12 mx-auto mb-2 text-white drop-shadow-lg" />
                  <p className="text-white text-xl font-bold drop-shadow-lg">Bugünün Renginiz</p>
                  <p className="text-white/90 text-lg drop-shadow-md">{result.color}</p>
                </div>
              </div>
            </Card>

            {/* Meditation Theme */}
            <Card className="border-2 border-purple-200/60 shadow-mystical bg-white/95 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Heart className="h-5 w-5 text-pink-500" />
                  Meditasyon Teması
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700 leading-relaxed">{result.meditation}</p>
              </CardContent>
            </Card>

            {/* Frequency Suggestion */}
            <Card className="border-2 border-purple-200/60 shadow-mystical bg-white/95 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Radio className="h-5 w-5 text-emerald-500" />
                  Önerilen Frekans
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700 leading-relaxed">{result.frequency}</p>
                <Button
                  onClick={() => onSectionChange('frequency')}
                  variant="outline"
                  className="mt-4 border-emerald-300 hover:bg-emerald-50"
                >
                  FrekansHane'ye Git
                </Button>
              </CardContent>
            </Card>

            {/* Guidance */}
            <Card className="border-2 border-purple-200/60 shadow-mystical bg-white/95 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Sparkles className="h-5 w-5 text-amber-500" />
                  Ruhsal Rehberlik
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700 leading-relaxed whitespace-pre-line">{result.guidance}</p>
              </CardContent>
            </Card>

            <Button
              onClick={handleReset}
              variant="outline"
              className="w-full border-purple-300 hover:bg-purple-50"
            >
              Yeni Analiz Yap
            </Button>
          </div>
        )}

        {/* Mood Graph */}
        {moodHistory.length > 0 && (
          <Card className="border-2 border-purple-200/60 shadow-mystical bg-white/95 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-purple-500" />
                Enerji Grafiğiniz (Son 7 Gün)
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-end justify-between h-48 gap-2">
                  {graphData.map((day, idx) => (
                    <div key={idx} className="flex-1 flex flex-col items-center gap-2">
                      <div className="relative w-full flex items-end justify-center h-40">
                        <div
                          className="w-full bg-gradient-to-t from-purple-400 to-pink-400 rounded-t-lg transition-all duration-1000 animate-gentle-wave"
                          style={{
                            height: `${(day.energy / maxEnergy) * 100}%`,
                            animationDelay: `${idx * 0.1}s`,
                          }}
                          title={day.mood || 'Veri yok'}
                        />
                      </div>
                      <div className="text-xs text-gray-600 font-medium">{day.date}</div>
                    </div>
                  ))}
                </div>
                <div className="text-center text-sm text-gray-500">
                  Günlük ruh halinizi takip edin ve enerjinizi dengeleyin
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}

