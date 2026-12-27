import {
  Directive,
  ElementRef,
  Inject,
  Input,
  OnChanges,
  OnDestroy,
  OnInit,
  PLATFORM_ID,
  Renderer2,
  SimpleChanges
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

@Directive({
  selector: '[appCountUp]',
  standalone: true
})
export class CountUpDirective implements OnInit, OnChanges, OnDestroy {
  @Input() appCountUp: string | number | undefined;
  @Input() countDuration = 1600;

  private observer: IntersectionObserver | null = null;
  private animId: number | null = null;
  private hasAnimated = false;

  constructor(
    private el: ElementRef<HTMLElement>,
    private renderer: Renderer2,
    @Inject(PLATFORM_ID) private platformId: object
  ) {}

  ngOnInit(): void {
    this.renderer.setStyle(this.el.nativeElement, 'font-variant-numeric', 'tabular-nums');
    this.setupTrigger();
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['appCountUp'] && !changes['appCountUp'].firstChange) {
      if (this.hasAnimated) {
        this.el.nativeElement.textContent = String(this.appCountUp ?? '');
      } else {
        this.setupTrigger();
      }
    }
  }

  private setupTrigger(): void {
    const rawVal = String(this.appCountUp ?? '');
    if (!rawVal) return;

    if (!isPlatformBrowser(this.platformId) || typeof IntersectionObserver === 'undefined') {
      this.el.nativeElement.textContent = rawVal;
      return;
    }

    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      this.el.nativeElement.textContent = rawVal;
      return;
    }

    const match = rawVal.match(/^([^\d]*)(\d+(?:\.\d+)?)(.*)$/);
    if (!match) {
      // Non-numeric (e.g., "Daily"): set text immediately, smooth fade
      this.el.nativeElement.textContent = rawVal;
      this.renderer.addClass(this.el.nativeElement, 'num-fade-in');
      return;
    }

    // Set initial 0 with prefix and suffix
    const prefix = match[1];
    const suffix = match[3];
    this.el.nativeElement.textContent = `${prefix}0${suffix}`;

    this.observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !this.hasAnimated) {
          this.hasAnimated = true;
          this.startCountAnimation();
          this.observer?.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    this.observer.observe(this.el.nativeElement);
  }

  private startCountAnimation(): void {
    const rawVal = String(this.appCountUp ?? '');
    const match = rawVal.match(/^([^\d]*)(\d+(?:\.\d+)?)(.*)$/);
    if (!match) {
      this.el.nativeElement.textContent = rawVal;
      return;
    }

    const prefix = match[1];
    const targetNum = parseFloat(match[2]);
    const suffix = match[3];
    const isDecimal = match[2].includes('.');
    const decimalPlaces = isDecimal ? match[2].split('.')[1].length : 0;

    const startTime = performance.now();
    const duration = this.countDuration;

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Cubic-bezier(0.22, 0.61, 0.36, 1) approximation / ease-out-cubic
      const ease = 1 - Math.pow(1 - progress, 3);
      const current = ease * targetNum;

      if (progress < 1) {
        const formatted = isDecimal ? current.toFixed(decimalPlaces) : Math.floor(current).toString();
        this.el.nativeElement.textContent = `${prefix}${formatted}${suffix}`;
        this.animId = requestAnimationFrame(tick);
      } else {
        // Guarantee final displayed value exactly equals original string
        this.el.nativeElement.textContent = rawVal;
      }
    };

    this.animId = requestAnimationFrame(tick);
  }

  ngOnDestroy(): void {
    if (this.animId) {
      cancelAnimationFrame(this.animId);
    }
    if (this.observer) {
      this.observer.disconnect();
    }
  }
}
