import { TestBed } from '@angular/core/testing';
import { EnquiryModalService } from './enquiry-modal.service';

describe('EnquiryModalService', () => {
  let service: EnquiryModalService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(EnquiryModalService);
  });

  it('should initialize with modal closed', () => {
    expect(service.isOpen).toBeFalse();
    expect(service.context).toBeUndefined();
  });

  it('should open modal with garland context', () => {
    service.open({ garlandName: 'Bridal Lotus', productCode: 'IF-999' });
    expect(service.isOpen).toBeTrue();
    expect(service.context?.garlandName).toBe('Bridal Lotus');
    expect(service.context?.productCode).toBe('IF-999');
  });

  it('should close modal and reset context', () => {
    service.open({ garlandName: 'Bridal Lotus', productCode: 'IF-999' });
    service.close();
    expect(service.isOpen).toBeFalse();
    expect(service.context).toBeUndefined();
  });
});
