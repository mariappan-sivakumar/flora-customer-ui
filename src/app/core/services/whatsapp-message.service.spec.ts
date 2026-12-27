import { TestBed } from '@angular/core/testing';
import {
  WhatsappMessageService,
  buildEnquiryMessage,
  buildWhatsappUrl,
  cleanCompanyNumber,
  formatContactPhone,
  formatEventDate
} from './whatsapp-message.service';

describe('WhatsappMessageService and pure functions', () => {
  let service: WhatsappMessageService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(WhatsappMessageService);
  });

  describe('formatEventDate', () => {
    it('should format YYYY-MM-DD into "dd MMM yyyy"', () => {
      expect(formatEventDate('2026-11-14')).toBe('14 Nov 2026');
      expect(formatEventDate('2026-05-04')).toBe('04 May 2026');
      expect(formatEventDate('2026-01-01')).toBe('01 Jan 2026');
    });

    it('should handle empty date', () => {
      expect(formatEventDate('')).toBe('');
    });
  });

  describe('formatContactPhone', () => {
    it('should prefix +91 for 10-digit Indian numbers', () => {
      expect(formatContactPhone('9876543210')).toBe('+919876543210');
      expect(formatContactPhone('98765 43210')).toBe('+919876543210');
      expect(formatContactPhone('(987) 654-3210')).toBe('+919876543210');
    });

    it('should retain leading + for international numbers', () => {
      expect(formatContactPhone('+919876543210')).toBe('+919876543210');
      expect(formatContactPhone('+44 7123 456789')).toBe('+447123456789');
    });

    it('should prefix + for numbers > 10 digits without +', () => {
      expect(formatContactPhone('919876543210')).toBe('+919876543210');
    });
  });

  describe('cleanCompanyNumber', () => {
    it('should remove non-digits', () => {
      expect(cleanCompanyNumber('+91 94421 88200')).toBe('919442188200');
      expect(cleanCompanyNumber('+91-9876543210')).toBe('919876543210');
    });
  });

  describe('buildEnquiryMessage', () => {
    it('should build message with garland context', () => {
      const form = {
        eventName: '  Priya   &  Arjun Wedding  ',
        eventDate: '2026-11-14',
        city: '  Chennai  ',
        phone: '9876543210'
      };
      const context = {
        garlandName: 'Lotus & Jasmine Vow Garland',
        productCode: 'IF-0104'
      };

      const expected = [
        'Hello Imai Flora 🌸',
        '',
        'I would like to enquire about the following garland:',
        '*Product:* Lotus & Jasmine Vow Garland (IF-0104)',
        '',
        '*Event Details*',
        '*Event Name:* Priya & Arjun Wedding',
        '*Event Date:* 14 Nov 2026',
        '*Event Location:* Chennai',
        '*Contact Number:* +919876543210',
        '',
        'Please share availability, pricing and delivery details. Thank you.'
      ].join('\n');

      expect(buildEnquiryMessage(form, context)).toBe(expected);
      expect(service.buildEnquiryMessage(form, context)).toBe(expected);
    });

    it('should build message without garland context', () => {
      const form = {
        eventName: 'Wedding Reception',
        eventDate: '2026-12-05',
        city: 'Bengaluru',
        phone: '+919442188200'
      };

      const expected = [
        'Hello Imai Flora 🌸',
        '',
        'I would like to enquire about your garlands for an upcoming event.',
        '',
        '*Event Details*',
        '*Event Name:* Wedding Reception',
        '*Event Date:* 05 Dec 2026',
        '*Event Location:* Bengaluru',
        '*Contact Number:* +919442188200',
        '',
        'Please share availability, pricing and delivery details. Thank you.'
      ].join('\n');

      expect(buildEnquiryMessage(form)).toBe(expected);
      expect(service.buildEnquiryMessage(form)).toBe(expected);
    });
  });

  describe('buildWhatsappUrl', () => {
    it('should format URL with digits only and URI encoded message', () => {
      const message = 'Hello Imai Flora 🌸\n*Product:* Lotus (IF-01)';
      const url = buildWhatsappUrl('+91 94421-88200', message);
      expect(url).toBe(`https://wa.me/919442188200?text=${encodeURIComponent(message)}`);
      expect(url).toContain('https://wa.me/919442188200?text=');
      expect(url).toContain(encodeURIComponent('🌸'));
    });
  });
});
