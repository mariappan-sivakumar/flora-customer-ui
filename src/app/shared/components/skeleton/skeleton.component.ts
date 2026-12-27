import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-skeleton',
  standalone: true,
  imports: [CommonModule],
  template: `
    <!-- Garland Card Skeleton -->
    <div *ngIf="type === 'garland-card'" class="skeleton-craft-card">
      <div class="skeleton-img"></div>
      <div class="skeleton-body">
        <div class="skeleton-line skeleton-eyebrow"></div>
        <div class="skeleton-line skeleton-title"></div>
        <div class="skeleton-line skeleton-text"></div>
        <div class="skeleton-line skeleton-text short"></div>
        <div class="skeleton-footer">
          <div class="skeleton-line skeleton-btn"></div>
          <div class="skeleton-circle"></div>
        </div>
      </div>
    </div>

    <!-- Collection Card Skeleton -->
    <div *ngIf="type === 'collection-card'" class="skeleton-craft-card">
      <div class="skeleton-img"></div>
      <div class="skeleton-body">
        <div class="skeleton-line skeleton-eyebrow"></div>
        <div class="skeleton-line skeleton-title"></div>
        <div class="skeleton-line skeleton-text"></div>
        <div class="skeleton-footer">
          <div class="skeleton-line skeleton-link"></div>
        </div>
      </div>
    </div>

    <!-- Hero Skeleton -->
    <div *ngIf="type === 'hero'" class="skeleton-hero">
      <div class="skeleton-hero-copy">
        <div class="skeleton-line skeleton-eyebrow"></div>
        <div class="skeleton-line skeleton-h1"></div>
        <div class="skeleton-line skeleton-h1 short"></div>
        <div class="skeleton-line skeleton-text"></div>
        <div class="skeleton-line skeleton-text"></div>
        <div class="skeleton-hero-actions">
          <div class="skeleton-btn-large"></div>
          <div class="skeleton-btn-large"></div>
        </div>
      </div>
      <div class="skeleton-hero-img"></div>
    </div>

    <!-- Stats Skeleton -->
    <div *ngIf="type === 'stats'" class="skeleton-stats-band">
      <div class="skeleton-stat" *ngFor="let i of [1,2,3,4]">
        <div class="skeleton-num"></div>
        <div class="skeleton-label"></div>
      </div>
    </div>

    <!-- Garland Detail Skeleton -->
    <div *ngIf="type === 'garland-detail'" class="skeleton-detail">
      <div class="skeleton-detail-img"></div>
      <div class="skeleton-detail-info">
        <div class="skeleton-line skeleton-eyebrow"></div>
        <div class="skeleton-line skeleton-h1"></div>
        <div class="skeleton-line skeleton-badge"></div>
        <div class="skeleton-line skeleton-text"></div>
        <div class="skeleton-line skeleton-text"></div>
        <div class="skeleton-box-materials"></div>
        <div class="skeleton-hero-actions">
          <div class="skeleton-btn-large"></div>
          <div class="skeleton-btn-large"></div>
        </div>
      </div>
    </div>

    <!-- Collection Detail Skeleton -->
    <div *ngIf="type === 'collection-detail'" class="skeleton-col-detail">
      <div class="skeleton-hero">
        <div class="skeleton-hero-copy">
          <div class="skeleton-line skeleton-eyebrow"></div>
          <div class="skeleton-line skeleton-h1"></div>
          <div class="skeleton-line skeleton-text"></div>
        </div>
        <div class="skeleton-hero-img"></div>
      </div>
      <div class="skeleton-grid">
        <div class="skeleton-craft-card" *ngFor="let i of [1,2,3]">
          <div class="skeleton-img"></div>
          <div class="skeleton-body">
            <div class="skeleton-line skeleton-title"></div>
            <div class="skeleton-line skeleton-text"></div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    :host {
      display: block;
      width: 100%;
    }

    .skeleton-craft-card {
      background: var(--surface, var(--panel));
      border: 1px solid var(--rule);
      border-radius: 0.5rem;
      overflow: hidden;
      display: flex;
      flex-direction: column;
    }

    .skeleton-img {
      aspect-ratio: 4/5;
      width: 100%;
      background: var(--panel-2, var(--surface-alt));
      position: relative;
      overflow: hidden;
    }

    .skeleton-body {
      padding: 22px;
      display: flex;
      flex-direction: column;
      gap: 12px;
    }

    .skeleton-line {
      height: 14px;
      border-radius: 2px;
      background: var(--panel-2, var(--surface-alt));
      position: relative;
      overflow: hidden;
    }

    .skeleton-eyebrow { width: 35%; height: 12px; }
    .skeleton-title { width: 70%; height: 20px; }
    .skeleton-text { width: 100%; height: 14px; }
    .skeleton-text.short { width: 60%; }
    .skeleton-link { width: 45%; height: 16px; margin-top: 8px; }
    .skeleton-btn { width: 80px; height: 18px; }
    .skeleton-circle { width: 36px; height: 36px; border-radius: 50%; background: var(--panel-2, var(--surface-alt)); position: relative; overflow: hidden; }

    .skeleton-footer {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-top: 12px;
      padding-top: 12px;
      border-top: 1px solid var(--rule);
    }

    /* Hero */
    .skeleton-hero {
      display: grid;
      grid-template-columns: 1fr 1fr;
      min-height: 460px;
      border-bottom: 1px solid var(--rule);
      background: var(--bg);
    }
    .skeleton-hero-copy {
      padding: 84px 64px;
      display: flex;
      flex-direction: column;
      gap: 20px;
      justify-content: center;
    }
    .skeleton-hero-copy .skeleton-h1 {
      height: 48px;
      width: 85%;
    }
    .skeleton-hero-copy .skeleton-h1.short {
      width: 55%;
    }
    .skeleton-hero-actions {
      display: flex;
      gap: 16px;
      margin-top: 12px;
    }
    .skeleton-btn-large {
      width: 160px;
      height: 46px;
      border-radius: 2px;
      background: var(--panel-2, var(--surface-alt));
      position: relative;
      overflow: hidden;
    }
    .skeleton-hero-img {
      background: var(--panel-2, var(--surface-alt));
      position: relative;
      overflow: hidden;
      min-height: 460px;
    }

    /* Stats */
    .skeleton-stats-band {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      background: var(--bg-band);
      border-top: 1px solid var(--rule);
      border-bottom: 1px solid var(--rule);
    }
    .skeleton-stat {
      padding: 42px 20px;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 12px;
      border-right: 1px solid var(--rule);
    }
    .skeleton-stat:last-child {
      border-right: none;
    }
    .skeleton-num {
      width: 70px;
      height: 38px;
      border-radius: 2px;
      background: var(--panel-2, var(--surface-alt));
      position: relative;
      overflow: hidden;
    }
    .skeleton-label {
      width: 120px;
      height: 14px;
      border-radius: 2px;
      background: var(--panel-2, var(--surface-alt));
      position: relative;
      overflow: hidden;
    }

    /* Detail */
    .skeleton-detail {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 56px;
      padding: 60px 0;
      max-width: var(--maxw);
      margin: 0 auto;
    }
    .skeleton-detail-img {
      aspect-ratio: 4/5;
      background: var(--panel-2, var(--surface-alt));
      border-radius: 0.5rem;
      border: 1px solid var(--rule);
      position: relative;
      overflow: hidden;
    }
    .skeleton-detail-info {
      display: flex;
      flex-direction: column;
      gap: 18px;
    }
    .skeleton-box-materials {
      height: 120px;
      border-radius: 0.5rem;
      background: var(--panel-2, var(--surface-alt));
      position: relative;
      overflow: hidden;
    }

    .skeleton-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 22px;
      max-width: var(--maxw);
      margin: 40px auto;
    }

    /* Responsive */
    @media (max-width: 900px) {
      .skeleton-hero {
        grid-template-columns: 1fr;
      }
      .skeleton-hero-copy {
        padding: 56px 24px;
      }
      .skeleton-detail {
        grid-template-columns: 1fr;
        padding: 40px 20px;
      }
    }
    @media (max-width: 700px) {
      .skeleton-stats-band {
        grid-template-columns: repeat(2, 1fr);
      }
      .skeleton-grid {
        grid-template-columns: 1fr;
      }
    }

    /* Shimmer Effect on every skeleton element */
    .skeleton-img::after,
    .skeleton-line::after,
    .skeleton-circle::after,
    .skeleton-btn-large::after,
    .skeleton-hero-img::after,
    .skeleton-num::after,
    .skeleton-label::after,
    .skeleton-detail-img::after,
    .skeleton-box-materials::after {
      content: "";
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      transform: translateX(-100%);
      background: linear-gradient(
        90deg,
        transparent 0%,
        rgba(228, 211, 181, 0.08) 50%,
        transparent 100%
      );
      animation: shimmerSweep 1.4s linear infinite;
    }

    @keyframes shimmerSweep {
      100% {
        transform: translateX(100%);
      }
    }

    @media (prefers-reduced-motion: reduce) {
      .skeleton-img::after,
      .skeleton-line::after,
      .skeleton-circle::after,
      .skeleton-btn-large::after,
      .skeleton-hero-img::after,
      .skeleton-num::after,
      .skeleton-label::after,
      .skeleton-detail-img::after,
      .skeleton-box-materials::after {
        animation: none !important;
      }
    }
  `]
})
export class SkeletonComponent {
  @Input() type: 'garland-card' | 'collection-card' | 'hero' | 'stats' | 'garland-detail' | 'collection-detail' = 'garland-card';
}
