import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CompanyService } from '../../core/services/company.service';
import { CompanyResponse } from '../../core/models/api.models';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.css'
})
export class ContactComponent implements OnInit {
  company$: Observable<CompanyResponse> | undefined;

  constructor(private companyService: CompanyService) {}

  ngOnInit(): void {
    this.company$ = this.companyService.getCompany();
  }
}
