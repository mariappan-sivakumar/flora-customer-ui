import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CategoryService } from '../../core/services/category.service';
import { CategoryResponse, PagedResult } from '../../core/models/api.models';
import { Subject, takeUntil, debounceTime, distinctUntilChanged } from 'rxjs';

import { RevealDirective } from '../../shared/directives/reveal.directive';
import { SkeletonComponent } from '../../shared/components/skeleton/skeleton.component';

@Component({
  selector: 'app-collections-list',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule, RevealDirective, SkeletonComponent],
  templateUrl: './collections-list.component.html',
  styleUrl: './collections-list.component.css'
})
export class CollectionsListComponent implements OnInit, OnDestroy {
  categoriesPage: PagedResult<CategoryResponse> | null = null;
  loading = true;
  error = '';
  searchTerm = '';
  currentPage = 0;
  
  private searchSubject = new Subject<string>();
  private destroy$ = new Subject<void>();

  constructor(private categoryService: CategoryService) {}

  ngOnInit(): void {
    this.loadCategories();

    this.searchSubject.pipe(
      debounceTime(300),
      distinctUntilChanged(),
      takeUntil(this.destroy$)
    ).subscribe(term => {
      this.searchTerm = term;
      this.currentPage = 0;
      this.loadCategories();
    });
  }

  onSearch(event: Event): void {
    const target = event.target as HTMLInputElement;
    this.searchSubject.next(target.value);
  }

  loadCategories(): void {
    this.loading = true;
    this.error = '';
    this.categoryService.getCategories(this.searchTerm, this.currentPage, 10).subscribe({
      next: (page) => {
        this.categoriesPage = page;
        this.loading = false;
      },
      error: (err) => {
        this.error = 'Failed to load collections. Please try again.';
        this.loading = false;
      }
    });
  }

  goToPage(page: number): void {
    if (page >= 0 && (!this.categoriesPage || page < this.categoriesPage.page.totalPages)) {
      this.currentPage = page;
      this.loadCategories();
    }
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
