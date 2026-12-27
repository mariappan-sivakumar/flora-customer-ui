// NEW: WhatsApp Message service and formatting utilities
import { Injectable } from '@angular/core';

export interface EnquiryFormData {
  eventName: string;
  eventDate: string; // YYYY-MM-DD
  city: string;
  phone: string;
}

export interface EnquiryContext {
  garlandName?: string;
  productCode?: string;
}

const MONTH_NAMES = [
  'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
  'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'
];

/**
 * Formats a YYYY-MM-DD date string into "dd MMM yyyy" (e.g. "14 Nov 2026").
 * Uses direct string parsing to avoid UTC vs local timezone skew.
 */
export function formatEventDate(dateStr: string): string {
  if (!dateStr) return '';
  const parts = dateStr.split('-');
  if (parts.length !== 3) return dateStr;
  const year = parts[0];
  const monthIdx = parseInt(parts[1], 10) - 1;
  const day = parts[2].padStart(2, '0');
  const monthName = MONTH_NAMES[monthIdx] || parts[1];
  return `${day} ${monthName} ${year}`;
}

/**
 * Normalizes contact phone:
 * Strips spaces, dashes, parentheses.
 * If 10 digits, assumes Indian number and prefixes '+91'.
 * Otherwise, ensures leading '+' if valid.
 */
export function formatContactPhone(phone: string): string {
  if (!phone) return '';
  const cleaned = phone.replace(/[\s\-()]/g, '');
  if (/^\d{10}$/.test(cleaned)) {
    return `+91${cleaned}`;
  }
  if (cleaned.startsWith('+')) {
    return cleaned;
  }
  return `+${cleaned}`;
}

/**
 * Extracts digits only for wa.me URL.
 */
export function cleanCompanyNumber(companyNumber: string): string {
  if (!companyNumber) return '';
  return companyNumber.replace(/\D/g, '');
}

/**
 * Builds the plain text WhatsApp enquiry message according to template specifications.
 */
export function buildEnquiryMessage(form: EnquiryFormData, context?: EnquiryContext): string {
  const eventName = (form.eventName || '').trim().replace(/\s+/g, ' ');
  const city = (form.city || '').trim().replace(/\s+/g, ' ');
  const formattedDate = formatEventDate(form.eventDate);
  const formattedPhone = formatContactPhone(form.phone);

  const hasGarland = !!(context && context.garlandName && context.productCode);

  if (hasGarland) {
    return [
      'Hello Imai Flora 🌸',
      '',
      'I would like to enquire about the following garland:',
      `*Product:* ${context.garlandName} (${context.productCode})`,
      '',
      '*Event Details*',
      `*Event Name:* ${eventName}`,
      `*Event Date:* ${formattedDate}`,
      `*Event Location:* ${city}`,
      `*Contact Number:* ${formattedPhone}`,
      '',
      'Please share availability, pricing and delivery details. Thank you.'
    ].join('\n');
  }

  return [
    'Hello Imai Flora 🌸',
    '',
    'I would like to enquire about your garlands for an upcoming event.',
    '',
    '*Event Details*',
    `*Event Name:* ${eventName}`,
    `*Event Date:* ${formattedDate}`,
    `*Event Location:* ${city}`,
    `*Contact Number:* ${formattedPhone}`,
    '',
    'Please share availability, pricing and delivery details. Thank you.'
  ].join('\n');
}

/**
 * Constructs the wa.me deep link URL with digits-only company phone number
 * and URI-encoded message.
 */
export function buildWhatsappUrl(companyNumber: string, message: string): string {
  const digits = cleanCompanyNumber(companyNumber);
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${digits}?text=${encoded}`;
}

@Injectable({
  providedIn: 'root'
})
export class WhatsappMessageService {
  buildEnquiryMessage(form: EnquiryFormData, context?: EnquiryContext): string {
    return buildEnquiryMessage(form, context);
  }

  buildWhatsappUrl(companyNumber: string, message: string): string {
    return buildWhatsappUrl(companyNumber, message);
  }
}
