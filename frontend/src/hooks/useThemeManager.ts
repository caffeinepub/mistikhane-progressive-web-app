import { useState, useEffect } from 'react';
import { getThemeManager, type ThemeMode } from '@/lib/themeManager';

export function useThemeManager() {
  const themeManager = getThemeManager();
  const [currentTheme, setCurrentTheme] = useState<ThemeMode>(themeManager.getTheme());
  const [effectiveTheme, setEffectiveTheme] = useState<'light' | 'dark'>(
    themeManager.getCurrentEffectiveTheme()
  );
  const [isManualOverride, setIsManualOverride] = useState(themeManager.isManualOverride());
  const [timeRemaining, setTimeRemaining] = useState<number | null>(
    themeManager.getManualOverrideTimeRemaining()
  );

  useEffect(() => {
    // Update state every minute
    const interval = setInterval(() => {
      setCurrentTheme(themeManager.getTheme());
      setEffectiveTheme(themeManager.getCurrentEffectiveTheme());
      setIsManualOverride(themeManager.isManualOverride());
      setTimeRemaining(themeManager.getManualOverrideTimeRemaining());
    }, 60000);

    return () => clearInterval(interval);
  }, [themeManager]);

  const setTheme = (mode: ThemeMode) => {
    themeManager.setTheme(mode);
    setCurrentTheme(mode);
    setEffectiveTheme(themeManager.getCurrentEffectiveTheme());
    setIsManualOverride(themeManager.isManualOverride());
    setTimeRemaining(themeManager.getManualOverrideTimeRemaining());
  };

  return {
    currentTheme,
    effectiveTheme,
    isManualOverride,
    timeRemaining,
    setTheme,
  };
}
