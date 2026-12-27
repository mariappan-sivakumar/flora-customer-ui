// CHANGED: Injected EnquiryModalService to handle footer WhatsApp CTA
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { CompanyService } from '../../../core/services/company.service';
import { EnquiryModalService } from '../../../core/services/enquiry-modal.service';
import { CompanyResponse } from '../../../core/models/api.models';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.css'
})
export class FooterComponent implements OnInit {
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

