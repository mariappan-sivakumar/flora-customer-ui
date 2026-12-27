import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ThemeService } from '../../../core/services/theme.service';

@Component({
  selector: 'app-theme-toggle',
  standalone: true,
  imports: [CommonModule],
  template: `
    <button
      type="button"
      class="theme-toggle-btn"
      (click)="themeService.toggle()"
      [attr.aria-label]="themeService.isDark() ? 'Switch to light theme' : 'Switch to dark theme'"
      [attr.aria-pressed]="themeService.isDark()"
      [title]="themeService.isDark() ? 'Switch to light theme' : 'Switch to dark theme'">
      
      <!-- Sun Icon (Shown in dark mode -> Clicking switches to light mode) -->
      <svg
        *ngIf="themeService.isDark()"
        class="toggle-icon"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
        aria-hidden="true">
        <circle cx="12" cy="12" r="5"></circle>
        <line x1="12" y1="1" x2="12" y2="3"></line>
        <line x1="12" y1="21" x2="12" y2="23"></line>
        <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
        <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
        <line x1="1" y1="12" x2="3" y2="12"></line>
        <line x1="21" y1="12" x2="23" y2="12"></line>
        <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
        <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
      </svg>

      <!-- Moon Icon (Shown in light mode -> Clicking switches to dark mode) -->
      <svg
        *ngIf="!themeService.isDark()"
        class="toggle-icon"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
        aria-hidden="true">
        <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
      </svg>
    </button>
  `,
  styles: [`
    :host {
      display: inline-flex;
      align-items: center;
      justify-content: center;
    }

    .theme-toggle-btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 38px;
      height: 38px;
      padding: 0;
      background: transparent;
      border: 1px solid var(--rule-strong);
      border-radius: 0.25rem;
      color: var(--text-strong);
      cursor: pointer;
      box-sizing: border-box;
      position: relative;
    }

    .theme-toggle-btn:hover {
      background: var(--bg-band);
      color: var(--gold-text);
      border-color: var(--gold);
    }

    .theme-toggle-btn:focus-visible {
      outline: 2px solid var(--gold);
      outline-offset: 2px;
    }

    .toggle-icon {
      width: 18px;
      height: 18px;
      display: block;
      stroke: currentColor;
      fill: none;
    }

    /* 44px minimum touch target on mobile */
    @media (max-width: 640px) {
      .theme-toggle-btn {
        min-width: 44px;
        min-height: 44px;
      }
      .toggle-icon {
        width: 20px;
        height: 20px;
      }
    }
  `]
})
export class ThemeToggleComponent {
  readonly themeService = inject(ThemeService);
}
