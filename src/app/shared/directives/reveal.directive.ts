import {
  Directive,
  ElementRef,
  Inject,
  Input,
  OnDestroy,
  OnInit,
  PLATFORM_ID,
  Renderer2
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

export type RevealAnimationType = 'fade-up' | 'fade-in' | 'slide-left' | 'slide-right' | 'scale-in';

interface RevealRegistration {
  element: HTMLElement;
  callback: () => void;
}

@Directive({
  selector: '[appReveal]',
  standalone: true
})
export class RevealDirective implements OnInit, OnDestroy {
  @Input() revealType: RevealAnimationType = 'fade-up';
  @Input() revealDelay = 0;

  private static sharedObserver: IntersectionObserver | null = null;
  private static registeredElements = new Map<Element, () => void>();

  constructor(
    private el: ElementRef<HTMLElement>,
    private renderer: Renderer2,
    @Inject(PLATFORM_ID) private platformId: object
  ) {}

  ngOnInit(): void {
    const element = this.el.nativeElement;

    // Guard for SSR or environments without IntersectionObserver
    if (!isPlatformBrowser(this.platformId) || typeof IntersectionObserver === 'undefined') {
      this.renderer.addClass(element, 'is-revealed');
      return;
    }

    // Check for prefers-reduced-motion
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      this.renderer.addClass(element, 'is-revealed');
      return;
    }

    // Add base classes and delay
    this.renderer.addClass(element, 'reveal-item');
    this.renderer.addClass(element, `reveal-${this.revealType || 'fade-up'}`);

    if (this.revealDelay > 0) {
      this.renderer.setStyle(element, 'transition-delay', `${this.revealDelay}ms`);
    }

    this.registerObserver(element);
  }

  private registerObserver(element: HTMLElement): void {
    if (!RevealDirective.sharedObserver) {
      RevealDirective.sharedObserver = new IntersectionObserver(
        (entries, observer) => {
          entries.forEach(entry => {
            if (entry.isIntersecting) {
              const target = entry.target;
              const callback = RevealDirective.registeredElements.get(target);
              if (callback) {
                callback();
                RevealDirective.registeredElements.delete(target);
              }
              observer.unobserve(target);
            }
          });
        },
        {
          threshold: 0.15,
          rootMargin: '0px 0px -8% 0px'
        }
      );
    }

    RevealDirective.registeredElements.set(element, () => {
      this.renderer.addClass(element, 'is-revealed');
    });

    RevealDirective.sharedObserver.observe(element);
  }

  ngOnDestroy(): void {
    const element = this.el.nativeElement;
    if (RevealDirective.sharedObserver) {
      RevealDirective.sharedObserver.unobserve(element);
      RevealDirective.registeredElements.delete(element);
    }
  }
}
