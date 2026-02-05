import { Moon, Hand, Coffee, Sparkles, FileText, CloudMoon, Stars, Radio, Gamepad2, Heart, Map } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { NiyetTavsani } from '@/components/NiyetTavsani';
import { useEffect, useRef, useState } from 'react';
import { useI18n } from '@/hooks/useI18n';

type Section = 'home' | 'horoscope' | 'palm' | 'coffee' | 'analizler' | 'tarot' | 'starchart' | 'dream' | 'frequency' | 'minigames' | 'ruhani-rehberlik' | 'ruh-haritam';

interface HomepageProps {
  onSectionChange: (section: Section) => void;
}

export function Homepage({ onSectionChange }: HomepageProps) {
  const { t } = useI18n();
  const adContainerRef = useRef<HTMLDivElement>(null);
  const [isAdLoaded, setIsAdLoaded] = useState(false);

  useEffect(() => {
    // Initialize native ad after component mount
    if (adContainerRef.current) {
      // Set up MutationObserver to detect when ad content is loaded
      const observer = new MutationObserver((mutations) => {
        mutations.forEach((mutation) => {
          if (mutation.type === 'childList' && mutation.addedNodes.length > 0) {
            // Check if actual ad content was added (not just placeholder)
            const hasAdContent = Array.from(mutation.addedNodes).some(node => {
              if (node.nodeType === Node.ELEMENT_NODE) {
                const element = node as Element;
                // Check for common ad container classes or non-empty content
                return element.classList.length > 0 || 
                       (element.textContent && element.textContent.trim().length > 0 && 
                        !element.textContent.includes('Empty'));
              }
              return false;
            });
            
            if (hasAdContent) {
              setIsAdLoaded(true);
              // Fade in the ad container
              setTimeout(() => {
                if (adContainerRef.current) {
                  adContainerRef.current.style.opacity = '1';
                }
              }, 100);
            }
          }
        });
      });

      // Observe the ad container for changes
      observer.observe(adContainerRef.current, {
        childList: true,
        subtree: true,
      });

      // Auto-refresh ad every 2-3 minutes (150 seconds)
      const refreshInterval = setInterval(() => {
        if (adContainerRef.current && isAdLoaded) {
          // Fade out
          adContainerRef.current.style.opacity = '0';
          
          // Trigger refresh after fade out
          setTimeout(() => {
            // Signal to Android WebView to refresh ad
            if (window.Android?.refreshNativeAd) {
              window.Android.refreshNativeAd('homepage-native-ad');
            }
            
            // Fade back in
            if (adContainerRef.current) {
              adContainerRef.current.style.opacity = '1';
            }
          }, 500);
        }
      }, 150000); // 2.5 minutes

      return () => {
        observer.disconnect();
        clearInterval(refreshInterval);
      };
    }
  }, [isAdLoaded]);

  const mainSections = [
    {
      id: 'ruhani-rehberlik' as Section,
      titleKey: 'homepage.sections.ruhaniRehberlik.title',
      descriptionKey: 'homepage.sections.ruhaniRehberlik.description',
      icon: Heart,
      image: '/assets/generated/mystical-bird-transparent.dim_200x200.png',
      gradient: 'from-pink-100/90 via-purple-50/70 to-fuchsia-50/70',
      glowColor: 'group-hover:shadow-[0_10px_50px_rgba(236,72,153,0.3)]',
    },
    {
      id: 'ruh-haritam' as Section,
      titleKey: 'homepage.sections.ruhHaritam.title',
      descriptionKey: 'homepage.sections.ruhHaritam.description',
      icon: Map,
      image: '/assets/generated/mystical-bird-transparent.dim_200x200.png',
      gradient: 'from-cyan-100/90 via-blue-50/70 to-indigo-50/70',
      glowColor: 'group-hover:shadow-[0_10px_50px_rgba(6,182,212,0.3)]',
    },
    {
      id: 'frequency' as Section,
      titleKey: 'homepage.sections.frequency.title',
      descriptionKey: 'homepage.sections.frequency.description',
      icon: Radio,
      image: '/assets/generated/frekanshane-icon-transparent.dim_200x200.png',
      gradient: 'from-emerald-100/90 via-teal-50/70 to-cyan-50/70',
      glowColor: 'group-hover:shadow-[0_10px_50px_rgba(16,185,129,0.3)]',
    },
    {
      id: 'horoscope' as Section,
      titleKey: 'homepage.sections.horoscope.title',
      descriptionKey: 'homepage.sections.horoscope.description',
      icon: Moon,
      image: '/assets/generated/zodiac-wheel.dim_400x400.png',
      gradient: 'from-purple-100/90 via-purple-50/70 to-blue-50/70',
      glowColor: 'group-hover:shadow-[0_10px_50px_rgba(168,85,247,0.3)]',
    },
    {
      id: 'analizler' as Section,
      titleKey: 'homepage.sections.analizler.title',
      descriptionKey: 'homepage.sections.analizler.description',
      icon: Sparkles,
      image: '/assets/generated/name-analysis-icon.dim_200x200.png',
      gradient: 'from-amber-100/90 via-yellow-50/70 to-orange-50/70',
      glowColor: 'group-hover:shadow-[0_10px_50px_rgba(251,191,36,0.3)]',
    },
    {
      id: 'tarot' as Section,
      titleKey: 'homepage.sections.tarot.title',
      descriptionKey: 'homepage.sections.tarot.description',
      icon: FileText,
      image: '/assets/generated/tarot-reading-icon-transparent.dim_200x200.png',
      gradient: 'from-indigo-100/90 via-violet-50/70 to-purple-50/70',
      glowColor: 'group-hover:shadow-[0_10px_50px_rgba(99,102,241,0.3)]',
    },
    {
      id: 'starchart' as Section,
      titleKey: 'homepage.sections.starchart.title',
      descriptionKey: 'homepage.sections.starchart.description',
      icon: Stars,
      image: '/assets/generated/yildizname-icon-transparent.dim_200x200.png',
      gradient: 'from-violet-100/90 via-indigo-50/70 to-blue-50/70',
      glowColor: 'group-hover:shadow-[0_10px_50px_rgba(139,92,246,0.3)]',
    },
    {
      id: 'dream' as Section,
      titleKey: 'homepage.sections.dream.title',
      descriptionKey: 'homepage.sections.dream.description',
      icon: CloudMoon,
      image: '/assets/generated/dream-interpretation-icon-transparent.dim_200x200.png',
      gradient: 'from-blue-100/90 via-indigo-50/70 to-purple-50/70',
      glowColor: 'group-hover:shadow-[0_10px_50px_rgba(59,130,246,0.3)]',
    },
    {
      id: 'minigames' as Section,
      titleKey: 'homepage.sections.minigames.title',
      descriptionKey: 'homepage.sections.minigames.description',
      icon: Gamepad2,
      image: '/assets/generated/mini-games-icon-transparent.dim_200x200.png',
      gradient: 'from-rose-100/90 via-pink-50/70 to-purple-50/70',
      glowColor: 'group-hover:shadow-[0_10px_50px_rgba(236,72,153,0.3)]',
    },
    {
      id: 'coffee' as Section,
      titleKey: 'homepage.sections.coffee.title',
      descriptionKey: 'homepage.sections.coffee.description',
      icon: Coffee,
      image: '/assets/generated/coffee-cup-icon.dim_200x200.png',
      gradient: 'from-amber-100/90 via-orange-50/70 to-yellow-50/70',
      glowColor: 'group-hover:shadow-[0_10px_50px_rgba(251,146,60,0.3)]',
    },
    {
      id: 'palm' as Section,
      titleKey: 'homepage.sections.palm.title',
      descriptionKey: 'homepage.sections.palm.description',
      icon: Hand,
      image: '/assets/generated/palm-reading-icon-transparent.dim_200x200.png',
      gradient: 'from-pink-100/90 via-purple-50/70 to-fuchsia-50/70',
      glowColor: 'group-hover:shadow-[0_10px_50px_rgba(236,72,153,0.3)]',
    },
  ];

  return (
    <div className="space-y-10 max-w-6xl mx-auto">
      {/* Enhanced Hero Section with Background */}
      <div className="relative rounded-3xl overflow-hidden shadow-2xl animate-fade-in-scale">
        {/* Background Image with Enhanced Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src="/assets/generated/hero-background.dim_1200x800.png" 
            alt="Hero Background" 
            className="w-full h-full object-cover"
          />
          {/* Enhanced gradient overlay with warmer tones */}
          <div className="absolute inset-0 bg-gradient-to-b from-purple-900/50 via-pink-800/45 to-indigo-900/55"></div>
          {/* Additional glow layer */}
          <div className="absolute inset-0 bg-gradient-radial from-pink-500/10 via-transparent to-transparent"></div>
        </div>

        {/* Hero Content with Enhanced Animations */}
        <div className="relative z-10 text-center space-y-6 py-14 md:py-20 px-4">
          <img 
            src="/assets/generated/mistik-hane-logo-transparent.dim_300x100.png" 
            alt="MistikHane" 
            className="h-16 md:h-20 lg:h-24 w-auto mx-auto mb-8 object-contain drop-shadow-[0_0_20px_rgba(255,255,255,0.6)] animate-gentle-bounce"
          />
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold bg-gradient-to-r from-white via-purple-100 to-pink-100 bg-clip-text text-transparent animate-gentle-wave text-shadow-glow">
            {t('homepage.welcome')}
          </h1>
          <p className="text-lg md:text-xl text-white/95 max-w-2xl mx-auto leading-relaxed text-shadow-warm">
            {t('homepage.description')}
          </p>
          
          {/* Decorative sparkles */}
          <div className="flex justify-center gap-4 pt-4">
            <span className="text-2xl animate-sparkle-1">✨</span>
            <span className="text-3xl animate-sparkle-2">⭐</span>
            <span className="text-2xl animate-sparkle-3">✨</span>
          </div>
        </div>
      </div>

      {/* Enhanced Niyet Tavşanı Component */}
      <div className="relative animate-fade-in-scale" style={{ animationDelay: '0.1s' }}>
        <div className="absolute inset-0 bg-gradient-to-br from-purple-200/40 via-pink-100/30 to-blue-200/40 rounded-3xl blur-3xl animate-light-pulse"></div>
        <div className="relative bg-white/90 backdrop-blur-md rounded-3xl border-2 border-purple-200/60 shadow-mystical hover:shadow-glow-lg transition-all duration-500">
          <NiyetTavsani />
        </div>
      </div>

      {/* Native Advanced Ad Container - Only visible when ad is loaded */}
      {isAdLoaded && (
        <div 
          ref={adContainerRef}
          id="homepage-native-ad"
          className="native-ad-container mystical-ad-wrapper"
          style={{
            opacity: 0,
            transition: 'opacity 0.5s ease-in-out',
            margin: '2rem auto',
            maxWidth: '100%',
          }}
        >
          {/* Ad will be injected here by Android WebView */}
        </div>
      )}

      {/* Hidden ad container for initial load detection */}
      {!isAdLoaded && (
        <div 
          ref={adContainerRef}
          id="homepage-native-ad"
          style={{
            height: 0,
            overflow: 'hidden',
            margin: 0,
            padding: 0,
          }}
        >
          {/* Ad will be injected here by Android WebView */}
        </div>
      )}

      {/* Enhanced Navigation Cards - Main Sections */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {mainSections.map((section, index) => {
          const Icon = section.icon;
          return (
            <Card
              key={section.id}
              className={`group cursor-pointer overflow-hidden border-2 border-primary/40 hover:border-primary/70 transition-all duration-500 hover:scale-[1.03] bg-white/95 backdrop-blur-sm animate-fade-in-scale ${section.glowColor}`}
              style={{ animationDelay: `${0.2 + index * 0.05}s` }}
              onClick={() => onSectionChange(section.id)}
            >
              <CardContent className="p-0">
                <div className={`relative bg-gradient-to-br ${section.gradient} p-10 md:p-12 min-h-[220px]`}>
                  {/* Enhanced Background Icon with glow effect */}
                  <div className="absolute top-4 right-4 opacity-25 group-hover:opacity-40 transition-all duration-500 group-hover:scale-110">
                    <div className="w-28 h-28 md:w-36 md:h-36 flex items-center justify-center">
                      <img 
                        src={section.image} 
                        alt={t(section.titleKey)}
                        className="max-w-full max-h-full object-contain drop-shadow-2xl filter group-hover:brightness-110"
                      />
                    </div>
                  </div>
                  
                  {/* Animated glow effect on hover */}
                  <div className="absolute inset-0 bg-gradient-to-br from-white/0 via-white/5 to-white/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  
                  <div className="relative z-10 space-y-5">
                    <div className="flex items-center gap-4">
                      <div className="p-4 rounded-2xl bg-primary/25 border-2 border-primary/40 group-hover:bg-primary/35 group-hover:border-primary/60 transition-all duration-500 flex-shrink-0 shadow-lg group-hover:shadow-glow animate-gentle-bounce">
                        <Icon className="h-9 w-9 text-primary group-hover:scale-110 transition-transform duration-500" />
                      </div>
                      <h2 className="text-2xl md:text-3xl font-bold text-gray-800 group-hover:text-gray-900 transition-colors">
                        {t(section.titleKey)}
                      </h2>
                    </div>
                    
                    <p className="text-gray-700 text-base md:text-lg leading-relaxed group-hover:text-gray-800 transition-colors">
                      {t(section.descriptionKey)}
                    </p>
                    
                    <div className="flex items-center gap-3 text-primary font-semibold group-hover:gap-4 transition-all pt-3">
                      <span className="text-lg">{t('homepage.explore')}</span>
                      <span className="text-xl group-hover:translate-x-2 transition-transform duration-500">→</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Enhanced Decorative Elements */}
      <div className="text-center py-10 space-y-6 animate-fade-in-scale" style={{ animationDelay: '1.2s' }}>
        <div className="flex items-center justify-center gap-3 text-muted-foreground">
          <div className="h-px w-20 bg-gradient-to-r from-transparent via-primary/40 to-primary/60"></div>
          <span className="text-base font-medium flex items-center gap-2">
            <span className="animate-sparkle-1">✨</span>
            <span>{t('homepage.journey')}</span>
            <span className="animate-sparkle-2">✨</span>
          </span>
          <div className="h-px w-20 bg-gradient-to-l from-transparent via-primary/40 to-primary/60"></div>
        </div>
        
        {/* Additional decorative elements */}
        <div className="flex justify-center gap-6 text-3xl opacity-60">
          <span className="animate-float" style={{ animationDelay: '0s' }}>🌙</span>
          <span className="animate-float" style={{ animationDelay: '0.5s' }}>⭐</span>
          <span className="animate-float" style={{ animationDelay: '1s' }}>✨</span>
          <span className="animate-float" style={{ animationDelay: '1.5s' }}>🔮</span>
        </div>
      </div>
    </div>
  );
}

// Extend Window interface for Android WebView bridge
declare global {
  interface Window {
    Android?: {
      refreshNativeAd: (containerId: string) => void;
    };
  }
}
