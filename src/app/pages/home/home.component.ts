import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { CompanyService } from '../../core/services/company.service';
import { GarlandService } from '../../core/services/garland.service';
import { CategoryService } from '../../core/services/category.service';
import { CompanyResponse, GarlandResponse, CategoryResponse } from '../../core/models/api.models';
import { Observable, map } from 'rxjs';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent implements OnInit {
  company$: Observable<CompanyResponse> | undefined;
  featuredGarlands$: Observable<GarlandResponse[]> | undefined;
  signatureCollections$: Observable<CategoryResponse[]> | undefined;

  constructor(
    private companyService: CompanyService,
    private garlandService: GarlandService,
    private categoryService: CategoryService
  ) { }

  ngOnInit(): void {
    this.company$ = this.companyService.getCompany();

    // TODO: replace with a real featured/bestseller flag once the backend adds one
    this.featuredGarlands$ = this.garlandService.getGarlands('', '', '', [], undefined, undefined, 0, 4, 'order_by', 'asc')
      .pipe(map(page => page.content));

    this.signatureCollections$ = this.categoryService.getCategories('', 0, 3)
      .pipe(map(page => page.content));
  }
}
