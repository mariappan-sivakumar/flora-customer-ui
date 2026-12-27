import {
  Component,
  ElementRef,
  Inject,
  OnDestroy,
  OnInit,
  PLATFORM_ID,
  Renderer2,
  ViewChild
} from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { NavigationEnd, Router, RouterModule } from '@angular/router';
import { Observable, Subscription, filter } from 'rxjs';

import { CompanyService } from '../../../core/services/company.service';
import { EnquiryModalService } from '../../../core/services/enquiry-modal.service';
import { CompanyResponse } from '../../../core/models/api.models';
import { ThemeToggleComponent } from '../theme-toggle/theme-toggle.component';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterModule, ThemeToggleComponent],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css'
})
export class HeaderComponent implements OnInit, OnDestroy {
  @ViewChild('hamburgerBtn') hamburgerBtn!: ElementRef<HTMLButtonElement>;
  @ViewChild('drawerEl') drawerEl!: ElementRef<HTMLElement>;

  company$: Observable<CompanyResponse> | undefined;
  isDrawerOpen = false;
  isScrolled = false;

  private routerSub: Subscription | null = null;
  private scrollListener: (() => void) | null = null;
  private resizeListener: (() => void) | null = null;
  private keydownListener: ((e: KeyboardEvent) => void) | null = null;
  private lastFocusedElement: HTMLElement | null = null;
  private ticking = false;

  constructor(
    private companyService: CompanyService,
    private enquiryModal: EnquiryModalService,
    private router: Router,
    private renderer: Renderer2,
    @Inject(PLATFORM_ID) private platformId: object
  ) {}

  ngOnInit(): void {
    this.company$ = this.companyService.getCompany();

    if (!isPlatformBrowser(this.platformId)) return;

    // Close drawer on route change
    this.routerSub = this.router.events
      .pipe(filter(event => event instanceof NavigationEnd))
      .subscribe(() => {
        if (this.isDrawerOpen) {
          this.closeDrawer();
        }
      });

    // Scroll listener for header shrink
    const onScroll = () => {
      if (!this.ticking) {
        this.ticking = true;
        requestAnimationFrame(() => {
          this.isScrolled = window.scrollY > 24;
          this.ticking = false;
        });
      }
    };
    this.scrollListener = onScroll;
    window.addEventListener('scroll', onScroll, { passive: true });
    // Check initial scroll
    this.isScrolled = window.scrollY > 24;

    // Resize listener: close drawer if window grows above 900px
    this.resizeListener = () => {
      if (window.innerWidth > 900 && this.isDrawerOpen) {
        this.closeDrawer();
      }
    };
    window.addEventListener('resize', this.resizeListener, { passive: true });

    // Escape key listener & focus trapping
    this.keydownListener = (event: KeyboardEvent) => {
      if (!this.isDrawerOpen) return;

      if (event.key === 'Escape' || event.key === 'Esc') {
        event.preventDefault();
        this.closeDrawer();
        return;
      }

      if (event.key === 'Tab') {
        this.trapFocus(event);
      }
    };
    window.addEventListener('keydown', this.keydownListener);
  }

  toggleDrawer(): void {
    if (this.isDrawerOpen) {
      this.closeDrawer();
    } else {
      this.openDrawer();
    }
  }

  openDrawer(): void {
    if (this.isDrawerOpen) return;
    this.isDrawerOpen = true;

    if (isPlatformBrowser(this.platformId)) {
      this.lastFocusedElement = document.activeElement as HTMLElement;
      this.renderer.addClass(document.body, 'scroll-locked');

      // Shift focus to close button or drawer content after open animation
      setTimeout(() => {
        if (this.drawerEl) {
          const focusable = this.getFocusableElements(this.drawerEl.nativeElement);
          if (focusable.length) {
            focusable[0].focus();
          }
        }
      }, 50);
    }
  }

  closeDrawer(): void {
    if (!this.isDrawerOpen) return;
    this.isDrawerOpen = false;

    if (isPlatformBrowser(this.platformId)) {
      this.renderer.removeClass(document.body, 'scroll-locked');

      // Return focus to hamburger
      if (this.hamburgerBtn && this.hamburgerBtn.nativeElement) {
        this.hamburgerBtn.nativeElement.focus();
      } else if (this.lastFocusedElement) {
        this.lastFocusedElement.focus();
      }
    }
  }

  openEnquiry(): void {
    if (this.isDrawerOpen) {
      this.closeDrawer();
    }
    this.enquiryModal.open();
  }

  private getFocusableElements(container: HTMLElement): HTMLElement[] {
    const selector = 'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';
    return Array.from(container.querySelectorAll<HTMLElement>(selector)).filter(
      el => el.offsetParent !== null
    );
  }

  private trapFocus(event: KeyboardEvent): void {
    if (!this.drawerEl) return;
    const focusable = this.getFocusableElements(this.drawerEl.nativeElement);
    if (!focusable.length) return;

    const first = focusable[0];
    const last = focusable[focusable.length - 1];

    if (event.shiftKey) {
      if (document.activeElement === first) {
        event.preventDefault();
        last.focus();
      }
    } else {
      if (document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  }

  ngOnDestroy(): void {
    if (this.routerSub) {
      this.routerSub.unsubscribe();
    }
    if (isPlatformBrowser(this.platformId)) {
      this.renderer.removeClass(document.body, 'scroll-locked');
      if (this.scrollListener) {
        window.removeEventListener('scroll', this.scrollListener);
      }
      if (this.resizeListener) {
        window.removeEventListener('resize', this.resizeListener);
      }
      if (this.keydownListener) {
        window.removeEventListener('keydown', this.keydownListener);
      }
    }
  }
}
