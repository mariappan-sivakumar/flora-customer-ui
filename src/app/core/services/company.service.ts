import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, shareReplay, map } from 'rxjs';
import { CompanyResponse, ResponseDto } from '../models/api.models';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class CompanyService {
  private company$?: Observable<CompanyResponse>;

  constructor(private http: HttpClient) {}

  getCompany(): Observable<CompanyResponse> {
    if (!this.company$) {
      this.company$ = this.http.get<ResponseDto<CompanyResponse>>(`${environment.apiBaseUrl}/api/company`).pipe(
        map(res => res.data),
        shareReplay(1)
      );
    }
    return this.company$;
  }
}
