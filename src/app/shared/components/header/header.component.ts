import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { CompanyService } from '../../../core/services/company.service';
import { CompanyResponse } from '../../../core/models/api.models';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css'
})
export class HeaderComponent implements OnInit {
  company$: Observable<CompanyResponse> | undefined;

  constructor(private companyService: CompanyService) {}

  ngOnInit(): void {
    this.company$ = this.companyService.getCompany();
  }
}
