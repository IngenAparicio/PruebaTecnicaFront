import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { environment } from '../../../environments/environment';
import { ApiParams } from '../models/api-params.model';
import { ApiResponse, NormalizedApiResponse } from '../models/api-response.model';
import { ApiResponseError } from '../models/api-response-error.model';

@Injectable({ providedIn: 'root' })
export class ApiService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = environment.apiBaseUrl.replace(/\/$/, '');

  get<T>(controller: string, action: string, params?: ApiParams): Observable<T> {
    return this.http
      .get<ApiResponse<T>>(this.buildUrl(controller, action), {
        params: this.buildParams(params)
      })
      .pipe(map((response) => this.unwrapResponse(response)));
  }

  post<TResponse, TBody>(controller: string, action: string, body: TBody): Observable<TResponse> {
    return this.http
      .post<ApiResponse<TResponse>>(this.buildUrl(controller, action), body)
      .pipe(map((response) => this.unwrapResponse(response)));
  }

  put<TResponse, TBody>(controller: string, action: string, body: TBody): Observable<TResponse> {
    return this.http
      .put<ApiResponse<TResponse>>(this.buildUrl(controller, action), body)
      .pipe(map((response) => this.unwrapResponse(response)));
  }

  delete<T>(controller: string, action: string, params?: ApiParams): Observable<T> {
    return this.http
      .delete<ApiResponse<T>>(this.buildUrl(controller, action), {
        params: this.buildParams(params)
      })
      .pipe(map((response) => this.unwrapResponse(response)));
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

    private unwrapResponse<T>(response: ApiResponse<T>): T {
    const normalizedResponse = this.normalizeResponse(response);

    if (!normalizedResponse.successProcess || !normalizedResponse.successData) {
      throw new ApiResponseError(
        normalizedResponse.message || 'No fue posible completar la operación.',
        normalizedResponse.statusCode,
        normalizedResponse.successProcess,
        normalizedResponse.successData
      );
    }

    return normalizedResponse.data;
  }

  private normalizeResponse<T>(response: ApiResponse<T>): NormalizedApiResponse<T> {
    return {
      successProcess: response.SuccessProcess ?? response.successProcess ?? false,
      successData: response.SuccessData ?? response.successData ?? false,
      data: (response.Data ?? response.data) as T,
      message: response.Message ?? response.message ?? '',
      statusCode: response.StatusCode ?? response.statusCode ?? 0
    };
  }

}
