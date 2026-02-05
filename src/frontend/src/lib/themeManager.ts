// Time-based automatic theme manager for MistikHane
// Switches between bright (daytime) and dark (nighttime) themes

export type ThemeMode = 'light' | 'dark' | 'auto';

interface ThemeState {
  mode: ThemeMode;
  manualOverride: boolean;
  manualOverrideTimestamp: number | null;
}

const STORAGE_KEY = 'mistikhane-theme-state';
const MANUAL_OVERRIDE_DURATION = 24 * 60 * 60 * 1000; // 24 hours in milliseconds
const DAYTIME_START_HOUR = 6; // 06:00
const NIGHTTIME_START_HOUR = 18; // 18:00

class ThemeManager {
  private state: ThemeState;
  private checkInterval: number | null = null;

  constructor() {
    this.state = this.loadState();
    this.initialize();
  }

  private loadState(): ThemeState {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored) as ThemeState;
        
        // Check if manual override has expired
        if (parsed.manualOverride && parsed.manualOverrideTimestamp) {
          const elapsed = Date.now() - parsed.manualOverrideTimestamp;
          if (elapsed >= MANUAL_OVERRIDE_DURATION) {
            // Override expired, revert to auto mode
            return {
              mode: 'auto',
              manualOverride: false,
              manualOverrideTimestamp: null,
            };
          }
        }
        
        return parsed;
      }
    } catch (error) {
      console.error('Failed to load theme state:', error);
    }

    // Default state
    return {
      mode: 'auto',
      manualOverride: false,
      manualOverrideTimestamp: null,
    };
  }

  private saveState(): void {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.state));
    } catch (error) {
      console.error('Failed to save theme state:', error);
    }
  }

  private getCurrentTimeBasedTheme(): 'light' | 'dark' {
    const now = new Date();
    const hour = now.getHours();

    // Daytime: 06:00 - 18:00 (light theme)
    // Nighttime: 18:00 - 06:00 (dark theme)
    if (hour >= DAYTIME_START_HOUR && hour < NIGHTTIME_START_HOUR) {
      return 'light';
    } else {
      return 'dark';
    }
  }

  private applyTheme(theme: 'light' | 'dark'): void {
    const root = document.documentElement;
    
    // Add transition class for smooth theme changes
    root.style.transition = 'background-color 0.5s ease, color 0.5s ease';
    
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }

    // Remove transition after animation completes
    setTimeout(() => {
      root.style.transition = '';
    }, 500);
  }

  private updateTheme(): void {
    let effectiveTheme: 'light' | 'dark';

    if (this.state.manualOverride) {
      // Use manually set theme
      effectiveTheme = this.state.mode === 'auto' ? this.getCurrentTimeBasedTheme() : this.state.mode;
    } else {
      // Use automatic time-based theme
      effectiveTheme = this.getCurrentTimeBasedTheme();
    }

    this.applyTheme(effectiveTheme);
  }

  private startAutoCheck(): void {
    // Check every minute for time-based theme changes
    this.checkInterval = window.setInterval(() => {
      if (!this.state.manualOverride) {
        this.updateTheme();
      } else {
        // Check if manual override has expired
        if (this.state.manualOverrideTimestamp) {
          const elapsed = Date.now() - this.state.manualOverrideTimestamp;
          if (elapsed >= MANUAL_OVERRIDE_DURATION) {
            // Override expired, revert to auto mode
            this.state.manualOverride = false;
            this.state.manualOverrideTimestamp = null;
            this.state.mode = 'auto';
            this.saveState();
            this.updateTheme();
          }
        }
      }
    }, 60000); // Check every minute
  }

  private stopAutoCheck(): void {
    if (this.checkInterval !== null) {
      clearInterval(this.checkInterval);
      this.checkInterval = null;
    }
  }

  public initialize(): void {
    // Apply initial theme
    this.updateTheme();
    
    // Start automatic checking
    this.startAutoCheck();

    // Listen for visibility changes to update theme when tab becomes visible
    document.addEventListener('visibilitychange', () => {
      if (!document.hidden) {
        this.updateTheme();
      }
    });
  }

  public setTheme(mode: ThemeMode): void {
    this.state.mode = mode;
    
    if (mode === 'auto') {
      // Revert to automatic mode
      this.state.manualOverride = false;
      this.state.manualOverrideTimestamp = null;
    } else {
      // Set manual override
      this.state.manualOverride = true;
      this.state.manualOverrideTimestamp = Date.now();
    }

    this.saveState();
    this.updateTheme();
  }

  public getTheme(): ThemeMode {
    return this.state.mode;
  }

  public getCurrentEffectiveTheme(): 'light' | 'dark' {
    if (this.state.manualOverride && this.state.mode !== 'auto') {
      return this.state.mode;
    }
    return this.getCurrentTimeBasedTheme();
  }

  public isManualOverride(): boolean {
    return this.state.manualOverride;
  }

  public getManualOverrideTimeRemaining(): number | null {
    if (!this.state.manualOverride || !this.state.manualOverrideTimestamp) {
      return null;
    }

    const elapsed = Date.now() - this.state.manualOverrideTimestamp;
    const remaining = MANUAL_OVERRIDE_DURATION - elapsed;
    
    return remaining > 0 ? remaining : 0;
  }

  public destroy(): void {
    this.stopAutoCheck();
  }
}

// Singleton instance
let themeManagerInstance: ThemeManager | null = null;

export function getThemeManager(): ThemeManager {
  if (!themeManagerInstance) {
    themeManagerInstance = new ThemeManager();
  }
  return themeManagerInstance;
}

export function initializeThemeManager(): void {
  getThemeManager();
}
