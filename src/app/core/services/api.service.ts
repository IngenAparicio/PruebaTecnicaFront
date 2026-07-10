import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { ApiParams } from '../models/api-params.model';

@Injectable({ providedIn: 'root' })
export class ApiService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = environment.apiBaseUrl.replace(/\/$/, '');

  get<T>(controller: string, action: string, params?: ApiParams): Observable<T> {
    return this.http.get<T>(this.buildUrl(controller, action), {
      params: this.buildParams(params)
    });
  }

  post<TResponse, TBody>(controller: string, action: string, body: TBody): Observable<TResponse> {
    return this.http.post<TResponse>(this.buildUrl(controller, action), body);
  }

  put<TResponse, TBody>(controller: string, action: string, body: TBody): Observable<TResponse> {
    return this.http.put<TResponse>(this.buildUrl(controller, action), body);
  }

  delete<T>(controller: string, action: string, params?: ApiParams): Observable<T> {
    return this.http.delete<T>(this.buildUrl(controller, action), {
      params: this.buildParams(params)
    });
  }

  private buildUrl(controller: string, action: string): string {
    return `${this.baseUrl}/${this.normalizeSegment(controller)}/${this.normalizeSegment(action)}`;
  }

  private buildParams(params?: ApiParams): HttpParams {
    let httpParams = new HttpParams();

    if (!params) {
      return httpParams;
    }

    Object.entries(params).forEach(([key, value]) => {
      if (value === null || value === undefined) {
        return;
      }

      const normalizedValue = value instanceof Date ? value.toISOString() : String(value);
      httpParams = httpParams.set(key, normalizedValue);
    });

    return httpParams;
  }

  private normalizeSegment(segment: string): string {
    return segment.replace(/^\/+|\/+$/g, '');
  }
}
