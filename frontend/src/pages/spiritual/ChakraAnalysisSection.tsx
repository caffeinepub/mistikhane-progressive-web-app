import { useState } from 'react';
import { ArrowLeft, Flower2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

interface ChakraAnalysisSectionProps {
  onBackToHome: () => void;
}

const chakras = [
  {
    name: 'Kök Çakra',
    color: 'Kırmızı',
    crystal: 'Kırmızı Akik',
    frequency: '396 Hz',
    description: 'Güvenlik ve topraklanma enerjisi. Kırmızı renk ve topraklama egzersizleri ile dengeleyebilirsiniz.',
    gradient: 'from-red-100 via-red-50 to-pink-50',
  },
  {
    name: 'Sakral Çakra',
    color: 'Turuncu',
    crystal: 'Karneol',
    frequency: '417 Hz',
    description: 'Yaratıcılık ve duygusal denge. Turuncu renk ve yaratıcı aktiviteler ile güçlendirebilirsiniz.',
    gradient: 'from-orange-100 via-orange-50 to-amber-50',
  },
  {
    name: 'Solar Pleksus Çakra',
    color: 'Sarı',
    crystal: 'Sitrin',
    frequency: '528 Hz',
    description: 'Kişisel güç ve özgüven. Sarı renk ve güneş ışığı ile dengeleyebilirsiniz.',
    gradient: 'from-yellow-100 via-yellow-50 to-amber-50',
  },
  {
    name: 'Kalp Çakra',
    color: 'Yeşil',
    crystal: 'Yeşim',
    frequency: '639 Hz',
    description: 'Sevgi ve şefkat enerjisi. Yeşil renk ve doğa ile uyum sağlayabilirsiniz.',
    gradient: 'from-green-100 via-green-50 to-emerald-50',
  },
  {
    name: 'Boğaz Çakra',
    color: 'Mavi',
    crystal: 'Turkuaz',
    frequency: '741 Hz',
    description: 'İletişim ve ifade gücü. Mavi renk ve şarkı söylemek ile güçlendirebilirsiniz.',
    gradient: 'from-blue-100 via-blue-50 to-cyan-50',
  },
  {
    name: 'Üçüncü Göz Çakra',
    color: 'İndigo',
    crystal: 'Lapis Lazuli',
    frequency: '852 Hz',
    description: 'Sezgi ve içgörü. İndigo renk ve meditasyon ile geliştirebilirsiniz.',
    gradient: 'from-indigo-100 via-indigo-50 to-purple-50',
  },
  {
    name: 'Taç Çakra',
    color: 'Mor',
    crystal: 'Ametist',
    frequency: '963 Hz',
    description: 'Ruhsal bağlantı ve aydınlanma. Mor renk ve ruhsal pratikler ile açabilirsiniz.',
    gradient: 'from-purple-100 via-purple-50 to-violet-50',
  },
];

const moods = [
  { value: 'stressed', label: 'Stresli', chakra: 'Kök Çakra' },
  { value: 'creative', label: 'Yaratıcı', chakra: 'Sakral Çakra' },
  { value: 'confident', label: 'Özgüvenli', chakra: 'Solar Pleksus Çakra' },
  { value: 'loving', label: 'Sevgi Dolu', chakra: 'Kalp Çakra' },
  { value: 'expressive', label: 'İfade Edici', chakra: 'Boğaz Çakra' },
  { value: 'intuitive', label: 'Sezgisel', chakra: 'Üçüncü Göz Çakra' },
  { value: 'spiritual', label: 'Ruhsal', chakra: 'Taç Çakra' },
];

export function ChakraAnalysisSection({ onBackToHome }: ChakraAnalysisSectionProps) {
  const [selectedMood, setSelectedMood] = useState('');
  const [result, setResult] = useState<typeof chakras[0] | null>(null);

  const handleAnalyze = () => {
    const mood = moods.find(m => m.value === selectedMood);
    if (mood) {
      const chakra = chakras.find(c => c.name === mood.chakra);
      if (chakra) {
        setResult(chakra);
      }
    }
  };

  return (
    <div className="min-h-screen space-y-8 max-w-4xl mx-auto">
      {/* Header */}
      <div className="flex items-center gap-4 animate-fade-in-scale">
        <Button
          onClick={onBackToHome}
          variant="ghost"
          size="icon"
          className="rounded-full hover:bg-violet-100/80 transition-all duration-300"
        >
          <ArrowLeft className="h-6 w-6 text-violet-600" />
        </Button>
        <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-violet-600 via-purple-500 to-fuchsia-600 bg-clip-text text-transparent">
          Çakra Analizi
        </h1>
      </div>

      {/* Mood Selection */}
      <Card className="border-2 border-violet-200/60 shadow-mystical bg-white/95 backdrop-blur-sm animate-fade-in-scale" style={{ animationDelay: '0.1s' }}>
        <CardContent className="p-8 space-y-6">
          <div className="space-y-4">
            <label className="text-lg font-semibold text-gray-800">Bugün nasıl hissediyorsunuz?</label>
            <Select value={selectedMood} onValueChange={setSelectedMood}>
              <SelectTrigger className="w-full border-violet-200">
                <SelectValue placeholder="Ruh halinizi seçin" />
              </SelectTrigger>
              <SelectContent>
                {moods.map(mood => (
                  <SelectItem key={mood.value} value={mood.value}>
                    {mood.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          
          <Button
            onClick={handleAnalyze}
            disabled={!selectedMood}
            className="w-full bg-gradient-to-r from-violet-500 to-purple-600 hover:from-violet-600 hover:to-purple-700 text-white py-6 text-lg rounded-xl shadow-lg hover:shadow-glow transition-all duration-300"
          >
            <Flower2 className="mr-2 h-5 w-5" />
            Çakra Analizi Yap
          </Button>
        </CardContent>
      </Card>

      {/* Result Display */}
      {result && (
        <Card className="border-2 border-violet-200/60 shadow-mystical hover:shadow-glow-lg transition-all duration-500 animate-fade-in-scale bg-white/95 backdrop-blur-sm">
          <CardContent className="p-0">
            <div className={`relative bg-gradient-to-br ${result.gradient} p-12 md:p-16 min-h-[400px]`}>
              {/* Background glow */}
              <div className="absolute inset-0 bg-gradient-to-br from-white/0 via-white/10 to-white/0 animate-light-pulse"></div>
              
              {/* Rotating chakra symbol */}
              <div className="absolute top-8 right-8">
                <Flower2 className="h-16 w-16 text-violet-400/30 animate-spin" style={{ animationDuration: '20s' }} />
              </div>
              
              {/* Content */}
              <div className="relative z-10 space-y-6">
                <div className="flex items-center gap-4">
                  <div className="p-4 rounded-full bg-violet-500/20 border-2 border-violet-400/40 shadow-lg animate-gentle-bounce">
                    <Flower2 className="h-10 w-10 text-violet-600" />
                  </div>
                  <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
                    {result.name}
                  </h2>
                </div>
                
                <div className="space-y-4 text-gray-700">
                  <p className="text-xl leading-relaxed">{result.description}</p>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4">
                    <div className="bg-white/60 backdrop-blur-sm rounded-xl p-4 border border-violet-200/40">
                      <p className="text-sm font-semibold text-violet-600 mb-1">Renk</p>
                      <p className="text-lg font-bold">{result.color}</p>
                    </div>
                    <div className="bg-white/60 backdrop-blur-sm rounded-xl p-4 border border-violet-200/40">
                      <p className="text-sm font-semibold text-violet-600 mb-1">Kristal</p>
                      <p className="text-lg font-bold">{result.crystal}</p>
                    </div>
                    <div className="bg-white/60 backdrop-blur-sm rounded-xl p-4 border border-violet-200/40">
                      <p className="text-sm font-semibold text-violet-600 mb-1">Frekans</p>
                      <p className="text-lg font-bold">{result.frequency}</p>
                    </div>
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
