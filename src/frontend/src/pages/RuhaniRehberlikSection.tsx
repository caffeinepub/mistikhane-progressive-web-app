import { useState } from 'react';
import { ArrowLeft, MessageCircle, Heart, Flower2, Calendar, Disc, Zap, Mail, Scale } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { DailyMessageSection } from './spiritual/DailyMessageSection';
import { AngelCardsSection } from './spiritual/AngelCardsSection';
import { ChakraAnalysisSection } from './spiritual/ChakraAnalysisSection';
import { MoonCalendarSection } from './spiritual/MoonCalendarSection';
import { FateWheelSection } from './spiritual/FateWheelSection';
import { AuraReadingSection } from './spiritual/AuraReadingSection';
import { LoveMessageSection } from './spiritual/LoveMessageSection';
import { KarmaDebtSection } from './spiritual/KarmaDebtSection';

interface RuhaniRehberlikSectionProps {
  onBackToHome: () => void;
}

type SpiritualSubsection = 
  | 'menu'
  | 'daily-message'
  | 'angel-cards'
  | 'chakra-analysis'
  | 'moon-calendar'
  | 'fate-wheel'
  | 'aura-reading'
  | 'love-message'
  | 'karma-debt';

export function RuhaniRehberlikSection({ onBackToHome }: RuhaniRehberlikSectionProps) {
  const [currentSubsection, setCurrentSubsection] = useState<SpiritualSubsection>('menu');

  const spiritualSections = [
    {
      id: 'daily-message' as SpiritualSubsection,
      title: 'Günün Mesajı',
      description: 'Günlük ruhani rehberlik mesajı',
      icon: MessageCircle,
      gradient: 'from-amber-100/90 via-yellow-50/70 to-orange-50/70',
      glowColor: 'group-hover:shadow-[0_10px_50px_rgba(251,191,36,0.3)]',
    },
    {
      id: 'angel-cards' as SpiritualSubsection,
      title: 'Melek Kartları',
      description: 'Meleklerden mesaj alın',
      icon: Zap,
      gradient: 'from-sky-100/90 via-blue-50/70 to-indigo-50/70',
      glowColor: 'group-hover:shadow-[0_10px_50px_rgba(56,189,248,0.3)]',
    },
    {
      id: 'chakra-analysis' as SpiritualSubsection,
      title: 'Çakra Analizi',
      description: 'Enerji dengenizi keşfedin',
      icon: Flower2,
      gradient: 'from-violet-100/90 via-purple-50/70 to-fuchsia-50/70',
      glowColor: 'group-hover:shadow-[0_10px_50px_rgba(167,139,250,0.3)]',
    },
    {
      id: 'moon-calendar' as SpiritualSubsection,
      title: 'Ay Takvimi',
      description: 'Ay fazlarının enerjisini hissedin',
      icon: Calendar,
      gradient: 'from-slate-100/90 via-gray-50/70 to-zinc-50/70',
      glowColor: 'group-hover:shadow-[0_10px_50px_rgba(148,163,184,0.3)]',
    },
    {
      id: 'fate-wheel' as SpiritualSubsection,
      title: 'Kader Çarkı',
      description: 'Günün sürpriz mesajını çevirin',
      icon: Disc,
      gradient: 'from-rose-100/90 via-pink-50/70 to-red-50/70',
      glowColor: 'group-hover:shadow-[0_10px_50px_rgba(251,113,133,0.3)]',
    },
    {
      id: 'aura-reading' as SpiritualSubsection,
      title: 'Enerji Alanı Okuması',
      description: 'Auranızın rengini keşfedin',
      icon: Zap,
      gradient: 'from-cyan-100/90 via-teal-50/70 to-emerald-50/70',
      glowColor: 'group-hover:shadow-[0_10px_50px_rgba(34,211,238,0.3)]',
    },
    {
      id: 'love-message' as SpiritualSubsection,
      title: 'Aşk Mesajı Çek',
      description: 'Romantik ve mistik mesajlar',
      icon: Heart,
      gradient: 'from-pink-100/90 via-rose-50/70 to-red-50/70',
      glowColor: 'group-hover:shadow-[0_10px_50px_rgba(244,114,182,0.3)]',
    },
    {
      id: 'karma-debt' as SpiritualSubsection,
      title: 'Karma Borcu',
      description: 'Karmik derslerinizi öğrenin',
      icon: Scale,
      gradient: 'from-indigo-100/90 via-purple-50/70 to-violet-50/70',
      glowColor: 'group-hover:shadow-[0_10px_50px_rgba(129,140,248,0.3)]',
    },
  ];

  const handleBackToMenu = () => {
    setCurrentSubsection('menu');
  };

  // Render subsection content
  if (currentSubsection === 'daily-message') {
    return <DailyMessageSection onBackToHome={handleBackToMenu} />;
  }
  if (currentSubsection === 'angel-cards') {
    return <AngelCardsSection onBackToHome={handleBackToMenu} />;
  }
  if (currentSubsection === 'chakra-analysis') {
    return <ChakraAnalysisSection onBackToHome={handleBackToMenu} />;
  }
  if (currentSubsection === 'moon-calendar') {
    return <MoonCalendarSection onBackToHome={handleBackToMenu} />;
  }
  if (currentSubsection === 'fate-wheel') {
    return <FateWheelSection onBackToHome={handleBackToMenu} />;
  }
  if (currentSubsection === 'aura-reading') {
    return <AuraReadingSection onBackToHome={handleBackToMenu} />;
  }
  if (currentSubsection === 'love-message') {
    return <LoveMessageSection onBackToHome={handleBackToMenu} />;
  }
  if (currentSubsection === 'karma-debt') {
    return <KarmaDebtSection onBackToHome={handleBackToMenu} />;
  }

  // Render main menu
  return (
    <div className="min-h-screen space-y-8 max-w-6xl mx-auto">
      {/* Header */}
      <div className="flex items-center gap-4 animate-fade-in-scale">
        <Button
          onClick={onBackToHome}
          variant="ghost"
          size="icon"
          className="rounded-full hover:bg-purple-100/80 transition-all duration-300"
        >
          <ArrowLeft className="h-6 w-6 text-purple-600" />
        </Button>
        <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-purple-600 via-pink-500 to-orange-500 bg-clip-text text-transparent">
          Ruhani Rehberlik
        </h1>
      </div>

      {/* Description */}
      <div className="text-center space-y-4 animate-fade-in-scale" style={{ animationDelay: '0.1s' }}>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Ruhsal yolculuğunuzda size eşlik edecek özel rehberlik araçları. Her biri farklı bir enerji ve anlam taşıyor.
        </p>
      </div>

      {/* Spiritual Sections Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {spiritualSections.map((section, index) => {
          const Icon = section.icon;
          return (
            <Card
              key={section.id}
              className={`group cursor-pointer overflow-hidden border-2 border-purple-300/40 hover:border-purple-400/70 transition-all duration-500 hover:scale-[1.03] bg-white/95 backdrop-blur-sm animate-fade-in-scale ${section.glowColor}`}
              style={{ animationDelay: `${0.2 + index * 0.05}s` }}
              onClick={() => setCurrentSubsection(section.id)}
            >
              <CardContent className="p-0">
                <div className={`relative bg-gradient-to-br ${section.gradient} p-8 md:p-10 min-h-[180px]`}>
                  {/* Animated glow effect on hover */}
                  <div className="absolute inset-0 bg-gradient-to-br from-white/0 via-white/5 to-white/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  
                  <div className="relative z-10 space-y-4">
                    <div className="flex items-center gap-3">
                      <div className="p-3 rounded-xl bg-purple-500/25 border-2 border-purple-400/40 group-hover:bg-purple-500/35 group-hover:border-purple-400/60 transition-all duration-500 flex-shrink-0 shadow-lg group-hover:shadow-glow animate-gentle-bounce">
                        <Icon className="h-7 w-7 text-purple-600 group-hover:scale-110 transition-transform duration-500" />
                      </div>
                      <h3 className="text-xl md:text-2xl font-bold text-gray-800 group-hover:text-gray-900 transition-colors">
                        {section.title}
                      </h3>
                    </div>
                    
                    <p className="text-gray-700 text-base leading-relaxed group-hover:text-gray-800 transition-colors">
                      {section.description}
                    </p>
                    
                    <div className="flex items-center gap-2 text-purple-600 font-semibold group-hover:gap-3 transition-all pt-2">
                      <span>Keşfet</span>
                      <span className="text-lg group-hover:translate-x-2 transition-transform duration-500">→</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Decorative Elements */}
      <div className="text-center py-6 space-y-4 animate-fade-in-scale" style={{ animationDelay: '0.6s' }}>
        <div className="flex items-center justify-center gap-3 text-muted-foreground">
          <div className="h-px w-20 bg-gradient-to-r from-transparent via-purple-400/40 to-purple-500/60"></div>
          <span className="text-base font-medium flex items-center gap-2">
            <span className="animate-sparkle-1">✨</span>
            <span>Ruhsal yolculuğunuz başlasın</span>
            <span className="animate-sparkle-2">✨</span>
          </span>
          <div className="h-px w-20 bg-gradient-to-l from-transparent via-purple-400/40 to-purple-500/60"></div>
        </div>
      </div>
    </div>
  );
}
