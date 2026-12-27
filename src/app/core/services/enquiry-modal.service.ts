// NEW: Enquiry modal singleton state service
import { Injectable, signal } from '@angular/core';
import { EnquiryContext } from './whatsapp-message.service';

export interface EnquiryModalState {
  isOpen: boolean;
  context?: EnquiryContext;
}

@Injectable({
  providedIn: 'root'
})
export class EnquiryModalService {
  private readonly _state = signal<EnquiryModalState>({
    isOpen: false,
    context: undefined
  });

  private triggerElement: HTMLElement | null = null;

  readonly state = this._state.asReadonly();

  get isOpen(): boolean {
    return this._state().isOpen;
  }

  get context(): EnquiryContext | undefined {
    return this._state().context;
  }

  /**
   * Opens the enquiry modal with optional garland context.
   * Stores the currently active element to return focus when closed.
   */
  open(context?: EnquiryContext): void {
    if (typeof document !== 'undefined') {
      this.triggerElement = document.activeElement as HTMLElement | null;
    }

    this._state.set({
      isOpen: true,
      context
    });
  }

  /**
   * Closes the enquiry modal and returns focus to the triggering element.
   */
  close(): void {
    this._state.set({
      isOpen: false,
      context: undefined
    });

    if (this.triggerElement && typeof this.triggerElement.focus === 'function') {
      const elementToFocus = this.triggerElement;
      setTimeout(() => {
        try {
          elementToFocus.focus();
        } catch {
          // Ignore if element is detached
        }
      }, 0);
    }
    this.triggerElement = null;
  }
}
