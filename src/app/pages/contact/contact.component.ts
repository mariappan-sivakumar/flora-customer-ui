// CHANGED: Injected EnquiryModalService to handle contact page WhatsApp CTAs
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CompanyService } from '../../core/services/company.service';
import { EnquiryModalService } from '../../core/services/enquiry-modal.service';
import { CompanyResponse } from '../../core/models/api.models';
import { Observable } from 'rxjs';

import { RevealDirective } from '../../shared/directives/reveal.directive';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, RevealDirective],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.css'
})
export class ContactComponent implements OnInit {
  company$: Observable<CompanyResponse> | undefined;

  constructor(
    private companyService: CompanyService,
    private enquiryModal: EnquiryModalService
  ) {}

  ngOnInit(): void {
    this.company$ = this.companyService.getCompany();
  }

  openEnquiry(event?: Event): void {
    if (event) {
      event.preventDefault();
    }
    this.enquiryModal.open();
  }
}


