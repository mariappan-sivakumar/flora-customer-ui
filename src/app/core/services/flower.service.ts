import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, shareReplay, map } from 'rxjs';
import { ResponseDto } from '../models/api.models';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class FlowerService {
  private flowers$?: Observable<string[]>;

  constructor(private http: HttpClient) {}

  getFlowersList(): Observable<string[]> {
    if (!this.flowers$) {
      this.flowers$ = this.http.get<ResponseDto<string[]>>(`${environment.apiBaseUrl}/api/garland/flowers_list`).pipe(
        map(res => res.data),
        shareReplay(1)
      );
    }
    return this.flowers$;
  }
}
