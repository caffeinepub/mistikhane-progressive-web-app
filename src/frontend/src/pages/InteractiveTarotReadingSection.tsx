import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Sparkles, RotateCcw, ArrowLeft } from 'lucide-react';
import { AnalysisLoadingAnimation } from '@/components/AnalysisLoadingAnimation';
import { useInteractiveTarotReading } from '@/hooks/useQueries';
import { Alert, AlertDescription } from '@/components/ui/alert';

// Mapping between tarot card names and their front face images
const CARD_IMAGE_MAP: Record<string, string> = {
  // Major Arcana
  'The Fool': '/assets/generated/tarot-fool-transparent.dim_200x300.png',
  'The Magician': '/assets/generated/tarot-magician-transparent.dim_200x300.png',
  'The High Priestess': '/assets/generated/tarot-high-priestess-transparent.dim_200x300.png',
  'The Empress': '/assets/generated/tarot-empress-transparent.dim_200x300.png',
  'The Emperor': '/assets/generated/tarot-emperor-transparent.dim_200x300.png',
  'The Hierophant': '/assets/generated/tarot-hierophant-transparent.dim_200x300.png',
  'The Lovers': '/assets/generated/tarot-lovers-transparent.dim_200x300.png',
  'The Chariot': '/assets/generated/tarot-chariot-transparent.dim_200x300.png',
  'Strength': '/assets/generated/tarot-strength-transparent.dim_200x300.png',
  'The Hermit': '/assets/generated/tarot-hermit-transparent.dim_200x300.png',
  'Wheel of Fortune': '/assets/generated/tarot-wheel-fortune-transparent.dim_200x300.png',
  'Justice': '/assets/generated/tarot-justice-transparent.dim_200x300.png',
  'The Hanged Man': '/assets/generated/tarot-hanged-man-transparent.dim_200x300.png',
  'Death': '/assets/generated/tarot-death-transparent.dim_200x300.png',
  'Temperance': '/assets/generated/tarot-temperance-transparent.dim_200x300.png',
  'The Devil': '/assets/generated/tarot-devil-transparent.dim_200x300.png',
  'The Tower': '/assets/generated/tarot-tower-transparent.dim_200x300.png',
  'The Star': '/assets/generated/tarot-star-transparent.dim_200x300.png',
  'The Moon': '/assets/generated/tarot-moon-transparent.dim_200x300.png',
  'The Sun': '/assets/generated/tarot-sun-transparent.dim_200x300.png',
  'Judgement': '/assets/generated/tarot-judgement-transparent.dim_200x300.png',
  'The World': '/assets/generated/tarot-world-transparent.dim_200x300.png',
  // Minor Arcana - Wands
  'Ace of Wands': '/assets/generated/tarot-ace-wands-transparent.dim_200x300.png',
  'Two of Wands': '/assets/generated/tarot-two-wands-transparent.dim_200x300.png',
  'Three of Wands': '/assets/generated/tarot-three-wands-transparent.dim_200x300.png',
  'Four of Wands': '/assets/generated/tarot-four-wands-transparent.dim_200x300.png',
  'Five of Wands': '/assets/generated/tarot-five-wands-transparent.dim_200x300.png',
  'Six of Wands': '/assets/generated/tarot-six-wands-transparent.dim_200x300.png',
  'Seven of Wands': '/assets/generated/tarot-seven-wands-transparent.dim_200x300.png',
  'Eight of Wands': '/assets/generated/tarot-eight-wands-transparent.dim_200x300.png',
};

// Fallback image for cards without specific images
const CARD_BACK_IMAGE = '/assets/generated/tarot-card-back.dim_200x300.png';

const TAROT_CARDS = [
  // Major Arcana (22 cards)
  { name: 'The Fool', turkish: 'Deli' },
  { name: 'The Magician', turkish: 'Sihirbaz' },
  { name: 'The High Priestess', turkish: 'Yüksek Rahibe' },
  { name: 'The Empress', turkish: 'İmparatoriçe' },
  { name: 'The Emperor', turkish: 'İmparator' },
  { name: 'The Hierophant', turkish: 'Aziz' },
  { name: 'The Lovers', turkish: 'Aşıklar' },
  { name: 'The Chariot', turkish: 'Savaş Arabası' },
  { name: 'Strength', turkish: 'Güç' },
  { name: 'The Hermit', turkish: 'Ermiş' },
  { name: 'Wheel of Fortune', turkish: 'Kader Çarkı' },
  { name: 'Justice', turkish: 'Adalet' },
  { name: 'The Hanged Man', turkish: 'Asılan Adam' },
  { name: 'Death', turkish: 'Ölüm' },
  { name: 'Temperance', turkish: 'Ölçülülük' },
  { name: 'The Devil', turkish: 'Şeytan' },
  { name: 'The Tower', turkish: 'Kule' },
  { name: 'The Star', turkish: 'Yıldız' },
  { name: 'The Moon', turkish: 'Ay' },
  { name: 'The Sun', turkish: 'Güneş' },
  { name: 'Judgement', turkish: 'Mahkeme' },
  { name: 'The World', turkish: 'Dünya' },
  // Minor Arcana - Cups (14 cards)
  { name: 'Ace of Cups', turkish: 'Kadeh Ası' },
  { name: 'Two of Cups', turkish: 'İki Kadeh' },
  { name: 'Three of Cups', turkish: 'Üç Kadeh' },
  { name: 'Four of Cups', turkish: 'Dört Kadeh' },
  { name: 'Five of Cups', turkish: 'Beş Kadeh' },
  { name: 'Six of Cups', turkish: 'Altı Kadeh' },
  { name: 'Seven of Cups', turkish: 'Yedi Kadeh' },
  { name: 'Eight of Cups', turkish: 'Sekiz Kadeh' },
  { name: 'Nine of Cups', turkish: 'Dokuz Kadeh' },
  { name: 'Ten of Cups', turkish: 'On Kadeh' },
  { name: 'Page of Cups', turkish: 'Kadeh Prensi' },
  { name: 'Knight of Cups', turkish: 'Kadeh Şövalyesi' },
  { name: 'Queen of Cups', turkish: 'Kadeh Kraliçesi' },
  { name: 'King of Cups', turkish: 'Kadeh Kralı' },
  // Minor Arcana - Pentacles (14 cards)
  { name: 'Ace of Pentacles', turkish: 'Tılsım Ası' },
  { name: 'Two of Pentacles', turkish: 'İki Tılsım' },
  { name: 'Three of Pentacles', turkish: 'Üç Tılsım' },
  { name: 'Four of Pentacles', turkish: 'Dört Tılsım' },
  { name: 'Five of Pentacles', turkish: 'Beş Tılsım' },
  { name: 'Six of Pentacles', turkish: 'Altı Tılsım' },
  { name: 'Seven of Pentacles', turkish: 'Yedi Tılsım' },
  { name: 'Eight of Pentacles', turkish: 'Sekiz Tılsım' },
  { name: 'Nine of Pentacles', turkish: 'Dokuz Tılsım' },
  { name: 'Ten of Pentacles', turkish: 'On Tılsım' },
  { name: 'Page of Pentacles', turkish: 'Tılsım Prensi' },
  { name: 'Knight of Pentacles', turkish: 'Tılsım Şövalyesi' },
  { name: 'Queen of Pentacles', turkish: 'Tılsım Kraliçesi' },
  { name: 'King of Pentacles', turkish: 'Tılsım Kralı' },
  // Minor Arcana - Swords (14 cards)
  { name: 'Ace of Swords', turkish: 'Kılıç Ası' },
  { name: 'Two of Swords', turkish: 'İki Kılıç' },
  { name: 'Three of Swords', turkish: 'Üç Kılıç' },
  { name: 'Four of Swords', turkish: 'Dört Kılıç' },
  { name: 'Five of Swords', turkish: 'Beş Kılıç' },
  { name: 'Six of Swords', turkish: 'Altı Kılıç' },
  { name: 'Seven of Swords', turkish: 'Yedi Kılıç' },
  { name: 'Eight of Swords', turkish: 'Sekiz Kılıç' },
  { name: 'Nine of Swords', turkish: 'Dokuz Kılıç' },
  { name: 'Ten of Swords', turkish: 'On Kılıç' },
  { name: 'Page of Swords', turkish: 'Kılıç Prensi' },
  { name: 'Knight of Swords', turkish: 'Kılıç Şövalyesi' },
  { name: 'Queen of Swords', turkish: 'Kılıç Kraliçesi' },
  { name: 'King of Swords', turkish: 'Kılıç Kralı' },
  // Minor Arcana - Wands (14 cards)
  { name: 'Ace of Wands', turkish: 'Asa Ası' },
  { name: 'Two of Wands', turkish: 'İki Asa' },
  { name: 'Three of Wands', turkish: 'Üç Asa' },
  { name: 'Four of Wands', turkish: 'Dört Asa' },
  { name: 'Five of Wands', turkish: 'Beş Asa' },
  { name: 'Six of Wands', turkish: 'Altı Asa' },
  { name: 'Seven of Wands', turkish: 'Yedi Asa' },
  { name: 'Eight of Wands', turkish: 'Sekiz Asa' },
  { name: 'Nine of Wands', turkish: 'Dokuz Asa' },
  { name: 'Ten of Wands', turkish: 'On Asa' },
  { name: 'Page of Wands', turkish: 'Asa Prensi' },
  { name: 'Knight of Wands', turkish: 'Asa Şövalyesi' },
  { name: 'Queen of Wands', turkish: 'Asa Kraliçesi' },
  { name: 'King of Wands', turkish: 'Asa Kralı' },
];

interface InteractiveTarotReadingSectionProps {
  onBackToHome: () => void;
}

export function InteractiveTarotReadingSection({ onBackToHome }: InteractiveTarotReadingSectionProps) {
  const [selectedCards, setSelectedCards] = useState<string[]>([]);
  const [flippedCards, setFlippedCards] = useState<Set<number>>(new Set());
  const [result, setResult] = useState<string | null>(null);
  const [currentStage, setCurrentStage] = useState<string>('');

  const tarotMutation = useInteractiveTarotReading();

  const handleCardClick = (index: number, cardName: string) => {
    if (selectedCards.length >= 3 && !selectedCards.includes(cardName)) {
      return; // Max 3 cards
    }

    setFlippedCards(prev => {
      const newSet = new Set(prev);
      if (newSet.has(index)) {
        newSet.delete(index);
      } else {
        newSet.add(index);
      }
      return newSet;
    });

    setSelectedCards(prev => {
      if (prev.includes(cardName)) {
        return prev.filter(c => c !== cardName);
      } else if (prev.length < 3) {
        return [...prev, cardName];
      }
      return prev;
    });
  };

  const handleAnalyze = async () => {
    if (selectedCards.length === 0) return;

    try {
      const reading = await tarotMutation.mutateAsync({
        selectedCards,
        onProgress: (stage) => setCurrentStage(stage),
      });
      
      // Get unified text from fortunes array
      const unifiedText = reading.fortunes[0] || 'Tarot yorumunuz hazırlanıyor...';
      setResult(unifiedText);
    } catch (error) {
      console.error('Tarot reading error:', error);
    }
  };

  const handleReset = () => {
    setSelectedCards([]);
    setFlippedCards(new Set());
    setResult(null);
    setCurrentStage('');
  };

  const isAnalyzing = tarotMutation.isPending;

  // Helper function to get card image with fallback
  const getCardImage = (cardName: string): string => {
    return CARD_IMAGE_MAP[cardName] || CARD_BACK_IMAGE;
  };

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

      <div className="relative z-10 space-y-8 max-w-7xl mx-auto p-4">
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
              src="/assets/generated/tarot-reading-icon-transparent.dim_200x200.png" 
              alt="Tarot Falı" 
              className="w-full h-full object-contain drop-shadow-2xl"
            />
          </div>
          <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-indigo-700 via-purple-600 to-pink-700 bg-clip-text text-transparent">
            Tarot Falı
          </h1>
          <p className="text-gray-700 text-lg">Kartları seçin ve gizemli mesajları keşfedin</p>
        </div>

        {!result ? (
          <>
            {/* Instructions */}
            <Card className="border-2 border-primary/30 shadow-lg bg-gradient-to-br from-indigo-50/90 to-purple-50/90 backdrop-blur-md">
              <CardHeader>
                <CardTitle className="text-center text-2xl text-gray-800">
                  🎴 3 Kart Seçin
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-center text-gray-700">
                  Sezgilerinize güvenin ve size çağıran kartları seçin. Seçtiğiniz {selectedCards.length}/3 kart.
                </p>
              </CardContent>
            </Card>

            {/* Card Selection Grid */}
            {!isAnalyzing && (
              <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-4">
                {TAROT_CARDS.map((card, index) => {
                  const isFlipped = flippedCards.has(index);
                  const isSelected = selectedCards.includes(card.name);
                  const frontImage = getCardImage(card.name);
                  const hasSpecificImage = CARD_IMAGE_MAP[card.name] !== undefined;
                  
                  return (
                    <div
                      key={index}
                      onClick={() => handleCardClick(index, card.name)}
                      className={`relative cursor-pointer transition-all duration-300 hover:scale-105 ${
                        isSelected ? 'ring-4 ring-yellow-400 shadow-2xl scale-105' : ''
                      }`}
                      style={{ perspective: '1000px' }}
                    >
                      <div
                        className={`relative w-full aspect-[2/3] transition-transform duration-700`}
                        style={{ 
                          transformStyle: 'preserve-3d',
                          transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)'
                        }}
                      >
                        {/* Card Back */}
                        <div
                          className="absolute inset-0 rounded-lg overflow-hidden shadow-lg border-2 border-purple-300"
                          style={{ backfaceVisibility: 'hidden' }}
                        >
                          <img
                            src={CARD_BACK_IMAGE}
                            alt="Tarot Card Back"
                            className="w-full h-full object-cover"
                          />
                          <div className="absolute inset-0 bg-gradient-to-br from-purple-500/20 to-pink-500/20 animate-glow" />
                        </div>

                        {/* Card Front */}
                        <div
                          className="absolute inset-0 rounded-lg overflow-hidden shadow-lg border-2 border-purple-300"
                          style={{ 
                            backfaceVisibility: 'hidden', 
                            transform: 'rotateY(180deg)' 
                          }}
                        >
                          {hasSpecificImage ? (
                            // Display unique card image if available
                            <div className="w-full h-full relative bg-gradient-to-br from-purple-50 to-pink-50">
                              <img
                                src={frontImage}
                                alt={card.turkish}
                                className="w-full h-full object-contain p-1"
                                onError={(e) => {
                                  // Fallback if image fails to load
                                  e.currentTarget.src = CARD_BACK_IMAGE;
                                }}
                              />
                              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-purple-900/80 to-transparent p-2">
                                <p className="text-xs font-semibold text-center text-white drop-shadow-lg">
                                  {card.turkish}
                                </p>
                              </div>
                            </div>
                          ) : (
                            // Fallback design for cards without specific images - use card back
                            <div className="w-full h-full relative">
                              <img
                                src={CARD_BACK_IMAGE}
                                alt={card.turkish}
                                className="w-full h-full object-cover"
                              />
                              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-purple-900/90 to-transparent p-2">
                                <p className="text-xs font-semibold text-center text-white drop-shadow-lg">
                                  {card.turkish}
                                </p>
                              </div>
                            </div>
                          )}
                        </div>
                      </div>

                      {isSelected && (
                        <div className="absolute -top-2 -right-2 w-6 h-6 bg-yellow-400 rounded-full flex items-center justify-center text-xs font-bold text-gray-900 shadow-lg animate-pulse z-10">
                          ✓
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}

            {/* Loading Animation */}
            {isAnalyzing && (
              <AnalysisLoadingAnimation 
                message="Tarot kartlarınız analiz ediliyor"
                stage={currentStage}
              />
            )}

            {/* Action Buttons */}
            {!isAnalyzing && (
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button
                  onClick={handleAnalyze}
                  disabled={selectedCards.length === 0}
                  size="lg"
                  className="shadow-lg"
                >
                  <Sparkles className="mr-2 h-5 w-5" />
                  Kartları Analiz Et
                </Button>
                <Button
                  onClick={handleReset}
                  variant="outline"
                  size="lg"
                  className="border-2 border-primary/30 bg-white/70 backdrop-blur-sm text-gray-800 hover:bg-white"
                >
                  <RotateCcw className="mr-2 h-5 w-5" />
                  Yeniden Başla
                </Button>
              </div>
            )}

            {tarotMutation.isError && (
              <Alert variant="destructive">
                <AlertDescription>
                  Bir hata oluştu. Lütfen tekrar deneyin.
                </AlertDescription>
              </Alert>
            )}
          </>
        ) : (
          <>
            {/* Results - Unified Narrative */}
            <Card className="border-2 border-primary/30 shadow-lg bg-gradient-to-br from-indigo-50/90 to-purple-50/90 backdrop-blur-md">
              <CardHeader>
                <CardTitle className="text-center text-2xl text-gray-800">
                  ✨ Tarot Yorumunuz
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Selected Cards Display */}
                <div className="flex justify-center gap-4 mb-6 flex-wrap">
                  {selectedCards.map((cardName, idx) => {
                    const card = TAROT_CARDS.find(c => c.name === cardName);
                    const frontImage = getCardImage(cardName);
                    const hasSpecificImage = CARD_IMAGE_MAP[cardName] !== undefined;
                    
                    return (
                      <div key={idx} className="text-center">
                        <div className="w-24 h-36 rounded-lg overflow-hidden shadow-lg border-2 border-purple-300">
                          {hasSpecificImage ? (
                            <div className="w-full h-full relative bg-gradient-to-br from-purple-50 to-pink-50">
                              <img
                                src={frontImage}
                                alt={card?.turkish}
                                className="w-full h-full object-contain p-1"
                                onError={(e) => {
                                  e.currentTarget.src = CARD_BACK_IMAGE;
                                }}
                              />
                              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-purple-900/80 to-transparent p-1">
                                <p className="text-xs font-semibold text-center text-white drop-shadow-lg">
                                  {card?.turkish}
                                </p>
                              </div>
                            </div>
                          ) : (
                            <div className="w-full h-full relative">
                              <img
                                src={CARD_BACK_IMAGE}
                                alt={card?.turkish}
                                className="w-full h-full object-cover"
                              />
                              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-purple-900/90 to-transparent p-1">
                                <p className="text-xs font-semibold text-center text-white drop-shadow-lg">
                                  {card?.turkish}
                                </p>
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Unified Narrative Result */}
                <div className="p-6 rounded-lg bg-white/70 backdrop-blur-sm border-2 border-primary/20 shadow-lg">
                  <p className="text-base md:text-lg leading-relaxed text-gray-700 whitespace-pre-line">
                    {result}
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
                Yeni Okuma Yap
              </Button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
