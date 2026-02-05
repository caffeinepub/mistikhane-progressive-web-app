import { useState } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { Homepage } from './pages/Homepage';
import { HoroscopeSection } from './pages/HoroscopeSection';
import { PalmReadingSection } from './pages/PalmReadingSection';
import { CoffeeReadingSection } from './pages/CoffeeReadingSection';
import { NameAnalysisSection } from './pages/NameAnalysisSection';
import { TarotReadingSection } from './pages/TarotReadingSection';
import { InteractiveTarotReadingSection } from './pages/InteractiveTarotReadingSection';
import { StarChartSection } from './pages/StarChartSection';
import { DreamInterpretationSection } from './pages/DreamInterpretationSection';
import { FrekansHaneSection } from './pages/FrekansHaneSection';
import MiniGamesSection from './pages/MiniGamesSection';
import { RuhaniRehberlikSection } from './pages/RuhaniRehberlikSection';
import { RuhHaritamSection } from './pages/RuhHaritamSection';
import { PersonalAstrologyTimelineSection } from './pages/PersonalAstrologyTimelineSection';
import { OfflineIndicator } from './components/OfflineIndicator';
import { useOfflineSync } from './hooks/useOfflineSync';
import { Toaster } from '@/components/ui/sonner';
import { useEffect } from 'react';
import { initializeThemeManager } from './lib/themeManager';
import { I18nProvider } from './i18n/I18nProvider';

type Section = 'home' | 'horoscope' | 'palm' | 'coffee' | 'analizler' | 'tarot' | 'starchart' | 'dream' | 'frequency' | 'minigames' | 'ruhani-rehberlik' | 'ruh-haritam' | 'personal-astrology-timeline';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5,
      retry: 1,
      refetchOnWindowFocus: false,
      networkMode: 'offlineFirst',
    },
    mutations: {
      networkMode: 'offlineFirst',
    },
  },
});

function App() {
  const [currentSection, setCurrentSection] = useState<Section>('home');

  // Initialize offline sync
  useOfflineSync();

  // Initialize theme manager on mount
  useEffect(() => {
    initializeThemeManager();
  }, []);

  const handleBackToHome = () => {
    setCurrentSection('home');
  };

  const renderSection = () => {
    switch (currentSection) {
      case 'home':
        return <Homepage onSectionChange={setCurrentSection} />;
      case 'horoscope':
        return <HoroscopeSection onBackToHome={handleBackToHome} />;
      case 'palm':
        return <PalmReadingSection onBackToHome={handleBackToHome} />;
      case 'coffee':
        return <CoffeeReadingSection onBackToHome={handleBackToHome} />;
      case 'analizler':
        return <NameAnalysisSection onBackToHome={handleBackToHome} />;
      case 'tarot':
        return <TarotReadingSection onBackToHome={handleBackToHome} />;
      case 'starchart':
        return <StarChartSection onBackToHome={handleBackToHome} />;
      case 'dream':
        return <DreamInterpretationSection onBackToHome={handleBackToHome} />;
      case 'frequency':
        return <FrekansHaneSection onBackToHome={handleBackToHome} />;
      case 'minigames':
        return <MiniGamesSection onBack={handleBackToHome} />;
      case 'ruhani-rehberlik':
        return <RuhaniRehberlikSection onBackToHome={handleBackToHome} />;
      case 'ruh-haritam':
        return <RuhHaritamSection onSectionChange={setCurrentSection} />;
      case 'personal-astrology-timeline':
        return <PersonalAstrologyTimelineSection onBackToHome={handleBackToHome} />;
      default:
        return <Homepage onSectionChange={setCurrentSection} />;
    }
  };

  return (
    <QueryClientProvider client={queryClient}>
      <I18nProvider>
        <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50">
          <Header currentSection={currentSection} onSectionChange={setCurrentSection} />
          <OfflineIndicator />
          <main className="container mx-auto px-4 py-8">
            {renderSection()}
          </main>
          <Footer />
          <Toaster />
        </div>
      </I18nProvider>
    </QueryClientProvider>
  );
}

export default App;
