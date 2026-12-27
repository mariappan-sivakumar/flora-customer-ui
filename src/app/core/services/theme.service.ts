import { Injectable, signal, computed, inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

export type Theme = 'light' | 'dark';

@Injectable({
  providedIn: 'root'
})
export class ThemeService {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly storageKey = 'imai-flora-theme';

  private readonly _theme = signal<Theme>('light');
  readonly theme = this._theme.asReadonly();
  readonly currentTheme = this._theme.asReadonly();
  readonly isDark = computed(() => this._theme() === 'dark');

  constructor() {
    if (isPlatformBrowser(this.platformId)) {
      // Read the DOM attribute set by the inline script as the primary source of truth
      const domTheme = document.documentElement.dataset['theme'] as Theme;
      if (domTheme === 'dark' || domTheme === 'light') {
        this._theme.set(domTheme);
      } else {
        try {
          const stored = localStorage.getItem(this.storageKey);
          if (stored === 'dark') {
            this._theme.set('dark');
          } else {
            this._theme.set('light');
          }
        } catch {
          this._theme.set('light');
        }
      }

      this.applyThemeToDom(this._theme());
    }
  }

  toggle(): void {
    const nextTheme: Theme = this._theme() === 'dark' ? 'light' : 'dark';
    this.set(nextTheme);
  }

  set(theme: Theme): void {
    this._theme.set(theme);

    if (isPlatformBrowser(this.platformId)) {
      this.applyThemeToDom(theme);
      try {
        localStorage.setItem(this.storageKey, theme);
      } catch {
        // Storage might be unavailable (e.g. private browsing or disabled cookies)
      }
    }
  }

  private applyThemeToDom(theme: Theme): void {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    document.documentElement.dataset['theme'] = theme;

    const metaThemeColor = document.querySelector('meta[name="theme-color"]');
    if (metaThemeColor) {
      metaThemeColor.setAttribute('content', theme === 'dark' ? '#211F1D' : '#FAF8F5');
    }
  }
}
