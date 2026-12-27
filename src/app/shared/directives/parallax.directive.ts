import {
  Directive,
  ElementRef,
  Inject,
  OnDestroy,
  OnInit,
  PLATFORM_ID
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

@Directive({
  selector: '[appParallax]',
  standalone: true
})
export class ParallaxDirective implements OnInit, OnDestroy {
  private observer: IntersectionObserver | null = null;
  private isVisible = false;
  private ticking = false;
  private scrollListener: (() => void) | null = null;
  private resizeListener: (() => void) | null = null;

  constructor(
    private el: ElementRef<HTMLElement>,
    @Inject(PLATFORM_ID) private platformId: object
  ) {}

  ngOnInit(): void {
    if (!isPlatformBrowser(this.platformId) || typeof window === 'undefined') {
      return;
    }

    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    this.setupParallax();
  }

  private setupParallax(): void {
    const container = this.el.nativeElement;
    const imgA = container.querySelector<HTMLElement>('.img-a');
    const imgB = container.querySelector<HTMLElement>('.img-b');

    if (!imgA && !imgB) return;

    const updatePosition = () => {
      this.ticking = false;
      if (!this.isVisible || window.innerWidth <= 900) {
        if (imgA) imgA.style.transform = 'translate3d(0, 0, 0)';
        if (imgB) imgB.style.transform = 'translate3d(0, 0, 0)';
        return;
      }

      const rect = container.getBoundingClientRect();
      const viewportHeight = window.innerHeight;
      const containerCenter = rect.top + rect.height / 2;
      const viewportCenter = viewportHeight / 2;
      const delta = containerCenter - viewportCenter;

      const factorA = 0.04;
      const factorB = 0.09;

      const translateY_A = delta * factorA;
      const translateY_B = delta * factorB;

      if (imgA) {
        imgA.style.transform = `translate3d(0, ${translateY_A.toFixed(2)}px, 0)`;
      }
      if (imgB) {
        imgB.style.transform = `translate3d(0, ${translateY_B.toFixed(2)}px, 0)`;
      }
    };

    const requestTick = () => {
      if (!this.ticking && this.isVisible && window.innerWidth > 900) {
        this.ticking = true;
        requestAnimationFrame(updatePosition);
      }
    };

    this.scrollListener = requestTick;
    window.addEventListener('scroll', this.scrollListener, { passive: true });

    this.resizeListener = () => {
      if (window.innerWidth <= 900) {
        if (imgA) imgA.style.transform = 'translate3d(0, 0, 0)';
        if (imgB) imgB.style.transform = 'translate3d(0, 0, 0)';
      } else {
        requestTick();
      }
    };
    window.addEventListener('resize', this.resizeListener, { passive: true });

    if (typeof IntersectionObserver !== 'undefined') {
      this.observer = new IntersectionObserver(
        (entries) => {
          this.isVisible = entries[0].isIntersecting;
          if (this.isVisible) {
            requestTick();
          }
        },
        { threshold: 0.05 }
      );
      this.observer.observe(container);
    } else {
      this.isVisible = true;
    }
  }

  ngOnDestroy(): void {
    if (this.scrollListener && typeof window !== 'undefined') {
      window.removeEventListener('scroll', this.scrollListener);
    }
    if (this.resizeListener && typeof window !== 'undefined') {
      window.removeEventListener('resize', this.resizeListener);
    }
    if (this.observer) {
      this.observer.disconnect();
    }
  }
}
