import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { useI18n } from '@/hooks/useI18n';
import { Languages, Check } from 'lucide-react';

type Section = 'home' | 'horoscope' | 'palm' | 'coffee' | 'analizler' | 'tarot' | 'starchart' | 'dream' | 'frequency' | 'minigames' | 'ruhani-rehberlik' | 'ruh-haritam' | 'personal-astrology-timeline';

interface HeaderProps {
  currentSection: Section;
  onSectionChange: (section: Section) => void;
}

export function Header({ currentSection, onSectionChange }: HeaderProps) {
  const { t, language, setLanguage } = useI18n();

  const sections = [
    { id: 'ruhani-rehberlik' as Section, labelKey: 'header.sections.ruhaniRehberlik', emoji: '💖' },
    { id: 'ruh-haritam' as Section, labelKey: 'header.sections.ruhHaritam', emoji: '🗺️' },
    { id: 'personal-astrology-timeline' as Section, labelKey: 'header.sections.personalAstrologyTimeline', emoji: '📈' },
    { id: 'frequency' as Section, labelKey: 'header.sections.frequency', emoji: '📻' },
    { id: 'horoscope' as Section, labelKey: 'header.sections.horoscope', emoji: '♈' },
    { id: 'analizler' as Section, labelKey: 'header.sections.analizler', emoji: '✨' },
    { id: 'tarot' as Section, labelKey: 'header.sections.tarot', emoji: '🎴' },
    { id: 'starchart' as Section, labelKey: 'header.sections.starchart', emoji: '⭐' },
    { id: 'dream' as Section, labelKey: 'header.sections.dream', emoji: '🌙' },
    { id: 'minigames' as Section, labelKey: 'header.sections.minigames', emoji: '🎮' },
    { id: 'coffee' as Section, labelKey: 'header.sections.coffee', emoji: '☕' },
    { id: 'palm' as Section, labelKey: 'header.sections.palm', emoji: '✋' },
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

          <div className="flex items-center gap-2">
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
                  {t(section.labelKey)}
                </Button>
              ))}
            </nav>

            {/* Language Dropdown */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="outline"
                  size="sm"
                  className="ml-2 bg-white/70 border-primary/30 text-gray-800 hover:bg-white hover:border-primary/50 transition-all"
                  aria-label={t('header.languageSelector')}
                >
                  <Languages className="h-4 w-4 mr-1" />
                  <span className="font-semibold">{language.toUpperCase()}</span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="min-w-[120px]">
                <DropdownMenuItem
                  onClick={() => setLanguage('tr')}
                  className="cursor-pointer flex items-center justify-between"
                >
                  <span>Türkçe</span>
                  {language === 'tr' && <Check className="h-4 w-4 ml-2" />}
                </DropdownMenuItem>
                <DropdownMenuItem
                  onClick={() => setLanguage('en')}
                  className="cursor-pointer flex items-center justify-between"
                >
                  <span>English</span>
                  {language === 'en' && <Check className="h-4 w-4 ml-2" />}
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>

        {/* Mobile navigation */}
        <div className="md:hidden flex items-center justify-between mt-3">
          <nav className="flex items-center gap-2 overflow-x-auto pb-2 flex-1">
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
                {t(section.labelKey)}
              </Button>
            ))}
          </nav>

          {/* Mobile Language Dropdown */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="outline"
                size="sm"
                className="ml-2 bg-white/70 border-primary/30 text-gray-800 hover:bg-white flex-shrink-0"
                aria-label={t('header.languageSelector')}
              >
                <Languages className="h-4 w-4 mr-1" />
                <span className="font-semibold text-xs">{language.toUpperCase()}</span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="min-w-[120px]">
              <DropdownMenuItem
                onClick={() => setLanguage('tr')}
                className="cursor-pointer flex items-center justify-between"
              >
                <span>Türkçe</span>
                {language === 'tr' && <Check className="h-4 w-4 ml-2" />}
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() => setLanguage('en')}
                className="cursor-pointer flex items-center justify-between"
              >
                <span>English</span>
                {language === 'en' && <Check className="h-4 w-4 ml-2" />}
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  );
}
