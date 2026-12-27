import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { Observable, catchError, map, of } from 'rxjs';

import { CompanyService } from '../../core/services/company.service';
import { GarlandService } from '../../core/services/garland.service';
import { CategoryService } from '../../core/services/category.service';
import { EnquiryModalService } from '../../core/services/enquiry-modal.service';
import { CompanyResponse, GarlandResponse, CategoryResponse } from '../../core/models/api.models';

import { RevealDirective } from '../../shared/directives/reveal.directive';
import { CountUpDirective } from '../../shared/directives/count-up.directive';
import { ParallaxDirective } from '../../shared/directives/parallax.directive';
import { SkeletonComponent } from '../../shared/components/skeleton/skeleton.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    RevealDirective,
    CountUpDirective,
    ParallaxDirective,
    SkeletonComponent
  ],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent implements OnInit {
  company$: Observable<CompanyResponse | null> | undefined;
  featuredGarlands$: Observable<GarlandResponse[] | null> | undefined;
  signatureCollections$: Observable<CategoryResponse[] | null> | undefined;

  featuredError = false;
  signatureError = false;

  constructor(
    private companyService: CompanyService,
    private garlandService: GarlandService,
    private categoryService: CategoryService,
    private enquiryModal: EnquiryModalService
  ) {}

  ngOnInit(): void {
    this.company$ = this.companyService.getCompany().pipe(
      catchError(() => of(null))
    );

    this.featuredGarlands$ = this.garlandService
      .getGarlands('', '', '', [], undefined, undefined, 0, 4, 'order_by', 'asc')
      .pipe(
        map(page => page.content),
        catchError(() => {
          this.featuredError = true;
          return of([]);
        })
      );

    this.signatureCollections$ = this.categoryService
      .getCategories('', 0, 3)
      .pipe(
        map(page => page.content),
        catchError(() => {
          this.signatureError = true;
          return of([]);
        })
      );
  }

  openGeneralEnquiry(): void {
    this.enquiryModal.open();
  }

  openGarlandEnquiry(garland: GarlandResponse): void {
    this.enquiryModal.open({
      garlandName: garland.name,
      productCode: garland.productCode
    });
  }
}
