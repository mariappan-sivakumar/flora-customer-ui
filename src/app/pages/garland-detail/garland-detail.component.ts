import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, ActivatedRoute } from '@angular/router';
import { GarlandService } from '../../core/services/garland.service';
import { CompanyService } from '../../core/services/company.service';
import { EnquiryModalService } from '../../core/services/enquiry-modal.service';
import { GarlandResponse, CompanyResponse } from '../../core/models/api.models';
import { Observable } from 'rxjs';

import { RevealDirective } from '../../shared/directives/reveal.directive';
import { SkeletonComponent } from '../../shared/components/skeleton/skeleton.component';

@Component({
  selector: 'app-garland-detail',
  standalone: true,
  imports: [CommonModule, RouterModule, RevealDirective, SkeletonComponent],
  templateUrl: './garland-detail.component.html',
  styleUrl: './garland-detail.component.css'
})
export class GarlandDetailComponent implements OnInit {
  garland: GarlandResponse | null = null;
  company$: Observable<CompanyResponse> | undefined;
  loading = true;
  error = false;
  productCode = '';

  constructor(
    private route: ActivatedRoute,
    private garlandService: GarlandService,
    private companyService: CompanyService,
    private enquiryModal: EnquiryModalService
  ) {}

  ngOnInit(): void {
    this.company$ = this.companyService.getCompany();
    
    this.route.paramMap.subscribe(params => {
      this.productCode = params.get('productCode') || '';
      if (this.productCode) {
        this.loadGarland();
      } else {
        this.error = true;
        this.loading = false;
      }
    });
  }

  loadGarland(): void {
    this.loading = true;
    this.error = false;
    this.garlandService.getGarlandByProductCode(this.productCode).subscribe({
      next: (g) => {
        this.garland = g;
        this.loading = false;
      },
      error: () => {
        this.error = true;
        this.loading = false;
      }
    });
  }

  openEnquiry(): void {
    if (this.garland) {
      this.enquiryModal.open({
        garlandName: this.garland.name,
        productCode: this.garland.productCode
      });
    } else {
      this.enquiryModal.open();
    }
  }
}
