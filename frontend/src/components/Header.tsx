import { Button } from '@/components/ui/button';

type Section = 'home' | 'horoscope' | 'palm' | 'coffee' | 'analizler' | 'tarot' | 'starchart' | 'dream' | 'frequency' | 'minigames' | 'ruhani-rehberlik' | 'ruh-haritam' | 'personal-astrology-timeline';

interface HeaderProps {
  currentSection: Section;
  onSectionChange: (section: Section) => void;
}

export function Header({ currentSection, onSectionChange }: HeaderProps) {
  const sections = [
    { id: 'ruhani-rehberlik' as Section, label: 'Ruhani Rehberlik', emoji: '💖' },
    { id: 'ruh-haritam' as Section, label: 'Ruh Haritam', emoji: '🗺️' },
    { id: 'personal-astrology-timeline' as Section, label: 'Kişisel Astroloji Zaman Çizelgesi', emoji: '📈' },
    { id: 'frequency' as Section, label: 'Frekans Hane', emoji: '📻' },
    { id: 'horoscope' as Section, label: 'Burç Yorumları', emoji: '♈' },
    { id: 'analizler' as Section, label: 'Analizler', emoji: '✨' },
    { id: 'tarot' as Section, label: 'Tarot Falı', emoji: '🎴' },
    { id: 'starchart' as Section, label: 'Yıldızname', emoji: '⭐' },
    { id: 'dream' as Section, label: 'Rüya Tabiri', emoji: '🌙' },
    { id: 'minigames' as Section, label: 'Mini Oyunlar', emoji: '🎮' },
    { id: 'coffee' as Section, label: 'Kahve Falı', emoji: '☕' },
    { id: 'palm' as Section, label: 'El Falı', emoji: '✋' },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b-2 border-primary/30 bg-gradient-to-r from-purple-100/95 via-pink-100/95 to-lavender-100/95 backdrop-blur-md shadow-lg">
      <div className="container mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          <button
            onClick={() => onSectionChange('home')}
            className="flex items-center gap-3 hover:opacity-80 transition-opacity"
          >
            <img
              src="/assets/generated/mistik-hane-logo-transparent.dim_300x100.png"
              alt="MistikHane"
              className="h-12 w-auto object-contain drop-shadow-lg"
            />
          </button>

          <nav className="hidden md:flex items-center gap-2">
            {sections.map((section) => (
              <Button
                key={section.id}
                variant={currentSection === section.id ? 'default' : 'ghost'}
                onClick={() => onSectionChange(section.id)}
                className={`text-sm ${
                  currentSection === section.id
                    ? 'shadow-lg'
                    : 'text-gray-700 hover:text-gray-900 hover:bg-white/50'
                }`}
              >
                <span className="mr-1">{section.emoji}</span>
                {section.label}
              </Button>
            ))}
          </nav>
        </div>

        {/* Mobile navigation */}
        <div className="md:hidden mt-3">
          <nav className="flex items-center gap-2 overflow-x-auto pb-2">
            {sections.map((section) => (
              <Button
                key={section.id}
                variant={currentSection === section.id ? 'default' : 'outline'}
                onClick={() => onSectionChange(section.id)}
                size="sm"
                className={`text-xs whitespace-nowrap ${
                  currentSection === section.id
                    ? 'shadow-lg'
                    : 'bg-white/70 border-primary/30 text-gray-700 hover:bg-white'
                }`}
              >
                <span className="mr-1">{section.emoji}</span>
                {section.label}
              </Button>
            ))}
          </nav>
        </div>
      </div>
    </header>
  );
}
