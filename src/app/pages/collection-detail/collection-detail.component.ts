import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, ActivatedRoute } from '@angular/router';
import { CategoryService } from '../../core/services/category.service';
import { GarlandService } from '../../core/services/garland.service';
import { EnquiryModalService } from '../../core/services/enquiry-modal.service';
import { CategoryResponse, GarlandResponse, PagedResult } from '../../core/models/api.models';

import { RevealDirective } from '../../shared/directives/reveal.directive';
import { SkeletonComponent } from '../../shared/components/skeleton/skeleton.component';

@Component({
  selector: 'app-collection-detail',
  standalone: true,
  imports: [CommonModule, RouterModule, RevealDirective, SkeletonComponent],
  templateUrl: './collection-detail.component.html',
  styleUrl: './collection-detail.component.css'
})
export class CollectionDetailComponent implements OnInit {
  category: CategoryResponse | null = null;
  garlandsPage: PagedResult<GarlandResponse> | null = null;
  loadingCategory = true;
  loadingGarlands = true;
  categoryError = false;
  garlandsError = false;
  currentPage = 0;
  categoryName = '';

  constructor(
    private route: ActivatedRoute,
    private categoryService: CategoryService,
    private garlandService: GarlandService,
    private enquiryModal: EnquiryModalService
  ) {}

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      this.categoryName = params.get('name') || '';
      if (this.categoryName) {
        this.loadCategory();
      } else {
        this.categoryError = true;
        this.loadingCategory = false;
      }
    });
  }

  loadCategory(): void {
    this.loadingCategory = true;
    this.categoryError = false;
    this.categoryService.getCategoryByName(this.categoryName).subscribe({
      next: (cat) => {
        this.category = cat;
        this.loadingCategory = false;
        this.loadGarlands();
      },
      error: (err) => {
        this.categoryError = true;
        this.loadingCategory = false;
      }
    });
  }

  loadGarlands(): void {
    if (!this.category) return;
    this.loadingGarlands = true;
    this.garlandsError = false;
    this.garlandService.getGarlands('', '', this.category.name, [], undefined, undefined, this.currentPage, 10).subscribe({
      next: (page) => {
        this.garlandsPage = page;
        this.loadingGarlands = false;
      },
      error: (err) => {
        this.garlandsError = true;
        this.loadingGarlands = false;
      }
    });
  }

  goToPage(page: number): void {
    if (page >= 0 && (!this.garlandsPage || page < this.garlandsPage.page.totalPages)) {
      this.currentPage = page;
      this.loadGarlands();
    }
  }

  openGarlandEnquiry(garland: GarlandResponse): void {
    this.enquiryModal.open({
      garlandName: garland.name,
      productCode: garland.productCode
    });
  }
}
