import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { CategoryResponse, PagedResult, ResponseDto } from '../models/api.models';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class CategoryService {
  constructor(private http: HttpClient) {}

  getCategories(search: string = '', page: number = 0, size: number = 10): Observable<PagedResult<CategoryResponse>> {
    let params = new HttpParams()
      .set('page', page)
      .set('size', size);
      
    if (search) {
      params = params.set('search', search);
    }

    return this.http.get<ResponseDto<PagedResult<CategoryResponse>>>(`${environment.apiBaseUrl}/api/category`, { params })
      .pipe(map(res => res.data));
  }

  getCategoryByName(name: string): Observable<CategoryResponse> {
    return this.http.get<ResponseDto<CategoryResponse>>(`${environment.apiBaseUrl}/api/category/${encodeURIComponent(name)}`)
      .pipe(map(res => res.data));
  }
}
