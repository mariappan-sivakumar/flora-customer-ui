// CHANGED: Injected EnquiryModalService to handle garland card enquiry modal triggers
import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, ActivatedRoute } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { GarlandService } from '../../core/services/garland.service';
import { FlowerService } from '../../core/services/flower.service';
import { CategoryService } from '../../core/services/category.service';
import { EnquiryModalService } from '../../core/services/enquiry-modal.service';
import { GarlandResponse, CategoryResponse, PagedResult } from '../../core/models/api.models';
import { Subject, takeUntil, debounceTime } from 'rxjs';

import { RevealDirective } from '../../shared/directives/reveal.directive';
import { SkeletonComponent } from '../../shared/components/skeleton/skeleton.component';

@Component({
  selector: 'app-garlands-list',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule, RevealDirective, SkeletonComponent],
  templateUrl: './garlands-list.component.html',
  styleUrl: './garlands-list.component.css'
})
export class GarlandsListComponent implements OnInit, OnDestroy {
  garlandsPage: PagedResult<GarlandResponse> | null = null;
  flowersList: string[] = [];
  categoriesList: CategoryResponse[] = [];
  
  loading = true;
  error = '';
  
  // Filters
  searchTerm = '';
  productCode = '';
  selectedCategory = ''; // single select category name
  selectedFlowers: Set<string> = new Set(); // multi-select checkboxes
  onlyAvailable = false;
  minPrice: number | undefined;
  maxPrice: number | undefined;
  
  // Sorting
  sortBy = 'name'; // Allowed: name, price, createdAt
  sortDirection = 'asc';
  
  currentPage = 0;
  pageSize = 9; // 3 columns x 3 rows = 9 items per page
  
  private filterSubject = new Subject<void>();
  private destroy$ = new Subject<void>();

  constructor(
    private garlandService: GarlandService,
    private flowerService: FlowerService,
    private categoryService: CategoryService,
    private route: ActivatedRoute,
    private enquiryModal: EnquiryModalService
  ) {}

  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      /* Commented out category filter from query params
      if (params['category']) {
        this.selectedCategory = params['category'];
      }
      */
      if (params['search']) {
        this.searchTerm = params['search'];
      }
    });

    /* Commented out flower & category list API calls for filters section
    this.flowerService.getFlowersList().subscribe({
      next: (flowers) => this.flowersList = flowers,
      error: () => this.flowersList = ['roses', 'jasmine', 'lotus', 'tuberose', 'marigold', 'chrysanthemum']
    });

    this.categoryService.getCategories('', 0, 50).subscribe({
      next: (res) => this.categoriesList = res.content,
      error: () => this.categoriesList = []
    });
    */

    this.loadGarlands();

    this.filterSubject.pipe(
      debounceTime(400),
      takeUntil(this.destroy$)
    ).subscribe(() => {
      this.currentPage = 0;
      this.loadGarlands();
    });
  }

  onFilterChange(): void {
    this.filterSubject.next();
  }

  onSortChange(event: Event): void {
    const val = (event.target as HTMLSelectElement).value;
    if (val === 'price-asc') {
      this.sortBy = 'price';
      this.sortDirection = 'asc';
    } else if (val === 'price-desc') {
      this.sortBy = 'price';
      this.sortDirection = 'desc';
    } else if (val === 'harvest' || val === 'createdAt') {
      this.sortBy = 'createdAt';
      this.sortDirection = 'desc';
    } else {
      this.sortBy = 'name';
      this.sortDirection = 'asc';
    }
    this.onFilterChange();
  }

  get currentSortValue(): string {
    if (this.sortBy === 'price' && this.sortDirection === 'asc') return 'price-asc';
    if (this.sortBy === 'price' && this.sortDirection === 'desc') return 'price-desc';
    if (this.sortBy === 'createdAt') return 'harvest';
    return 'featured';
  }

  toggleFlower(flower: string): void {
    if (this.selectedFlowers.has(flower)) {
      this.selectedFlowers.delete(flower);
    } else {
      this.selectedFlowers.add(flower);
    }
    this.onFilterChange();
  }

  isFlowerSelected(flower: string): boolean {
    return this.selectedFlowers.has(flower);
  }

  removeCategoryFilter(): void {
    this.selectedCategory = '';
    this.onFilterChange();
  }

  removeFlowerFilter(flower: string): void {
    this.selectedFlowers.delete(flower);
    this.onFilterChange();
  }

  removeSearchFilter(): void {
    this.searchTerm = '';
    this.productCode = '';
    this.onFilterChange();
  }

  removeAvailabilityFilter(): void {
    this.onlyAvailable = false;
    this.onFilterChange();
  }

  loadGarlands(): void {
    this.loading = true;
    this.error = '';
    
    /* Commented out filter values (uncomment to re-enable filter section)
    const flowersArr = Array.from(this.selectedFlowers);
    this.garlandService.getGarlands(
      this.searchTerm,
      this.productCode,
      this.selectedCategory,
      flowersArr,
      this.minPrice,
      this.maxPrice,
      this.currentPage,
      this.pageSize,
      this.sortBy,
      this.sortDirection
    )
    */

    // Pass null for filter values (only search filter active)
    this.garlandService.getGarlands(
      this.searchTerm,
      null, // productCode
      null, // category
      [],   // flower array
      null, // minPrice
      null, // maxPrice
      this.currentPage,
      this.pageSize,
      this.sortBy,
      this.sortDirection
    ).subscribe({
      next: (page) => {
        /* Commented out availability filter check
        if (this.onlyAvailable && page && page.content) {
          page.content = page.content.filter(g => g.isAvailable);
        }
        */
        this.garlandsPage = page;
        this.loading = false;
      },
      error: () => {
        this.error = 'Failed to load garlands. Please try again.';
        this.loading = false;
      }
    });
  }

  goToPage(page: number): void {
    if (page >= 0 && (!this.garlandsPage || page < this.garlandsPage.page.totalPages)) {
      this.currentPage = page;
      this.loadGarlands();
    }
  }

  get pagesArray(): number[] {
    if (!this.garlandsPage) return [];
    return Array.from({ length: this.garlandsPage.page.totalPages }, (_, i) => i);
  }
  
  resetFilters(): void {
    this.searchTerm = '';
    this.productCode = '';
    this.selectedCategory = '';
    this.selectedFlowers.clear();
    this.onlyAvailable = false;
    this.minPrice = undefined;
    this.maxPrice = undefined;
    this.sortBy = 'name';
    this.sortDirection = 'asc';
    this.onFilterChange();
  }

  openGarlandEnquiry(garland: GarlandResponse): void {
    this.enquiryModal.open({
      garlandName: garland.name,
      productCode: garland.productCode
    });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}


