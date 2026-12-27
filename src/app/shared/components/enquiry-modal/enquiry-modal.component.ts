// NEW: Enquiry Modal component with Reactive Forms and accessible dialog behavior
import {
  Component,
  ElementRef,
  HostListener,
  OnDestroy,
  OnInit,
  ViewChild,
  effect
} from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  AbstractControl,
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  ValidationErrors,
  ValidatorFn,
  Validators
} from '@angular/forms';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { CompanyService } from '../../../core/services/company.service';
import { EnquiryModalService } from '../../../core/services/enquiry-modal.service';
import {
  EnquiryContext,
  EnquiryFormData,
  buildEnquiryMessage,
  buildWhatsappUrl,
  cleanCompanyNumber
} from '../../../core/services/whatsapp-message.service';

/** Returns today's date formatted as YYYY-MM-DD in local time */
export function getLocalTodayDateString(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function minTodayValidator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const val = control.value;
    if (!val) return null;
    const today = getLocalTodayDateString();
    if (val < today) {
      return { pastDate: true };
    }
    return null;
  };
}

export function eventNameValidator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const val = control.value;
    if (val == null || val === '') return null;
    const trimmed = String(val).trim();
    if (trimmed.length < 2) {
      return { minlength: { requiredLength: 2, actualLength: trimmed.length } };
    }
    if (trimmed.length > 100) {
      return { maxlength: { requiredLength: 100, actualLength: trimmed.length } };
    }
    return null;
  };
}

export function cityValidator(): ValidatorFn {
  const regex = /^[A-Za-z][A-Za-z\s.\-]{1,59}$/;
  return (control: AbstractControl): ValidationErrors | null => {
    const val = control.value;
    if (val == null || val === '') return null;
    const trimmed = String(val).trim();
    if (trimmed.length < 2) {
      return { minlength: { requiredLength: 2, actualLength: trimmed.length } };
    }
    if (trimmed.length > 60) {
      return { maxlength: { requiredLength: 60, actualLength: trimmed.length } };
    }
    if (!regex.test(trimmed)) {
      return { invalidCity: true };
    }
    return null;
  };
}

export function phoneValidator(): ValidatorFn {
  const regex = /^\+?[0-9]{10,15}$/;
  return (control: AbstractControl): ValidationErrors | null => {
    const val = control.value;
    if (val == null || val === '') return null;
    const stripped = String(val).replace(/[\s\-()]/g, '');
    if (!regex.test(stripped)) {
      return { invalidPhone: true };
    }
    return null;
  };
}

@Component({
  selector: 'app-enquiry-modal',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './enquiry-modal.component.html',
  styleUrl: './enquiry-modal.component.css'
})
export class EnquiryModalComponent implements OnInit, OnDestroy {
  @ViewChild('modalCard') modalCard?: ElementRef<HTMLElement>;
  @ViewChild('eventNameInput') eventNameInput?: ElementRef<HTMLInputElement>;

  form: FormGroup;
  submitted = false;
  minDate = getLocalTodayDateString();
  companyWhatsapp = '';
  hasCompanyNumber = false;

  constructor(
    public modalService: EnquiryModalService,
    private fb: FormBuilder,
    private companyService: CompanyService
  ) {
    this.form = this.fb.group({
      eventName: ['', [Validators.required, eventNameValidator()]],
      eventDate: ['', [Validators.required, minTodayValidator()]],
      city: ['', [Validators.required, cityValidator()]],
      phone: ['', [Validators.required, phoneValidator()]]
    });

    // Reactive effect to watch modal open/close transitions
    effect(() => {
      const isOpen = this.modalService.state().isOpen;
      if (isOpen) {
        this.onModalOpened();
      } else {
        this.onModalClosed();
      }
    });

    // Re-use cached company API data
    this.companyService
      .getCompany()
      .pipe(takeUntilDestroyed())
      .subscribe({
        next: (company) => {
          if (company) {
            this.companyWhatsapp = company.whatsapp || '';
            const digits = cleanCompanyNumber(this.companyWhatsapp);
            this.hasCompanyNumber = digits.length > 0;
          }
        },
        error: () => {
          this.hasCompanyNumber = false;
        }
      });
  }

  ngOnInit(): void {
    this.minDate = getLocalTodayDateString();
  }

  ngOnDestroy(): void {
    this.unlockBodyScroll();
  }

  get context(): EnquiryContext | undefined {
    return this.modalService.context;
  }

  get isOpen(): boolean {
    return this.modalService.isOpen;
  }

  private onModalOpened(): void {
    this.submitted = false;
    this.form.reset();
    this.minDate = getLocalTodayDateString();
    this.lockBodyScroll();

    setTimeout(() => {
      if (this.eventNameInput) {
        this.eventNameInput.nativeElement.focus();
      }
    }, 50);
  }

  private onModalClosed(): void {
    this.unlockBodyScroll();
  }

  private lockBodyScroll(): void {
    if (typeof document !== 'undefined') {
      document.body.style.overflow = 'hidden';
    }
  }

  private unlockBodyScroll(): void {
    if (typeof document !== 'undefined') {
      document.body.style.overflow = '';
    }
  }

  close(): void {
    this.modalService.close();
  }

  onBackdropClick(event: MouseEvent): void {
    if (event.target === event.currentTarget) {
      this.close();
    }
  }

  @HostListener('window:keydown', ['$event'])
  onKeydown(event: KeyboardEvent): void {
    if (!this.isOpen) return;

    if (event.key === 'Escape') {
      event.preventDefault();
      this.close();
      return;
    }

    if (event.key === 'Tab') {
      this.trapFocus(event);
    }
  }

  private trapFocus(event: KeyboardEvent): void {
    if (!this.modalCard) return;

    const focusableSelectors =
      'button:not([disabled]), input:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';
    const focusable = Array.from(
      this.modalCard.nativeElement.querySelectorAll<HTMLElement>(focusableSelectors)
    ).filter((el) => el.offsetParent !== null);

    if (focusable.length === 0) return;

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

  shouldShowError(fieldName: string): boolean {
    const control = this.form.get(fieldName);
    return !!(control && control.invalid && (control.touched || this.submitted));
  }

  getErrorMessage(fieldName: string): string {
    const control = this.form.get(fieldName);
    if (!control || !control.errors) return '';

    if (control.errors['required']) {
      switch (fieldName) {
        case 'eventName':
          return 'Event name is required.';
        case 'eventDate':
          return 'Event date is required.';
        case 'city':
          return 'Event location is required.';
        case 'phone':
          return 'Phone number is required.';
      }
    }

    if (fieldName === 'eventName') {
      if (control.errors['minlength']) {
        return 'Event name must be at least 2 characters.';
      }
      if (control.errors['maxlength']) {
        return 'Event name cannot exceed 100 characters.';
      }
    }

    if (fieldName === 'eventDate') {
      if (control.errors['pastDate']) {
        return 'Event date must be today or a future date.';
      }
    }

    if (fieldName === 'city') {
      if (control.errors['minlength']) {
        return 'City must be at least 2 characters.';
      }
      if (control.errors['maxlength']) {
        return 'City cannot exceed 60 characters.';
      }
      if (control.errors['invalidCity']) {
        return 'Please enter a valid city name (letters, spaces, dots, hyphens only).';
      }
    }

    if (fieldName === 'phone') {
      if (control.errors['invalidPhone']) {
        return 'Please enter a valid phone number (10 to 15 digits).';
      }
    }

    return 'Please enter a valid value.';
  }

  onSubmit(): void {
    this.submitted = true;

    if (this.form.invalid || !this.hasCompanyNumber) {
      this.form.markAllAsTouched();
      return;
    }

    const formValues: EnquiryFormData = {
      eventName: this.form.value.eventName || '',
      eventDate: this.form.value.eventDate || '',
      city: this.form.value.city || '',
      phone: this.form.value.phone || ''
    };

    const message = buildEnquiryMessage(formValues, this.context);
    const url = buildWhatsappUrl(this.companyWhatsapp, message);

    // Call window.open synchronously to prevent popup blocker interception
    window.open(url, '_blank', 'noopener,noreferrer');

    this.close();
  }
}
