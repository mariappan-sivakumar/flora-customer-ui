import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { GarlandResponse, PagedResult, ResponseDto } from '../models/api.models';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class GarlandService {
  constructor(private http: HttpClient) {}

  getGarlands(
    search: string = '',
    productCode: string | null = null,
    category: string | null = null,
    flower: string[] = [],
    minPrice?: number | null,
    maxPrice?: number | null,
    page: number = 0,
    size: number = 10,
    sortBy: string = 'name',
    sortDirection: string = 'asc'
  ): Observable<PagedResult<GarlandResponse>> {
    let params = new HttpParams()
      .set('page', page)
      .set('size', size)
      .set('sortBy', sortBy)
      .set('sortDirection', sortDirection);

    if (search) params = params.set('search', search);
    if (productCode) params = params.set('productCode', productCode);
    if (category) params = params.set('category', category);
    
    if (flower && flower.length > 0) {
      flower.forEach(f => {
        params = params.append('flower', f);
      });
    }

    if (minPrice !== undefined && minPrice !== null) params = params.set('minPrice', minPrice);
    if (maxPrice !== undefined && maxPrice !== null) params = params.set('maxPrice', maxPrice);

    return this.http.get<ResponseDto<PagedResult<GarlandResponse>>>(`${environment.apiBaseUrl}/api/garland`, { params })
      .pipe(map(res => res.data));
  }

  getGarlandByProductCode(productCode: string): Observable<GarlandResponse> {
    return this.http.get<ResponseDto<GarlandResponse>>(`${environment.apiBaseUrl}/api/garland/${encodeURIComponent(productCode)}`)
      .pipe(map(res => res.data));
  }
}
