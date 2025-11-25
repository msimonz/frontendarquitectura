import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

const BASE_URL = 'http://localhost:8080';

@Injectable({ providedIn: 'root' })
export class HttpClientService {
  private http = inject(HttpClient);

  get<T>(path: string, params?: Record<string, string | number>): Observable<T> {
    let httpParams = new HttpParams();
    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        httpParams = httpParams.set(key, String(value));
      });
    }
    return this.http.get<T>(`${BASE_URL}${path}`, { params: httpParams });
  }

  post<T>(path: string, body?: any, options: { params?: Record<string, string | number>; headers?: Record<string, string> } = {}): Observable<T> {
    let httpParams = new HttpParams();
    if (options.params) {
      Object.entries(options.params).forEach(([key, value]) => {
        httpParams = httpParams.set(key, String(value));
      });
    }
    return this.http.post<T>(`${BASE_URL}${path}`, body ?? {}, {
      params: httpParams,
      headers: options.headers,
    });
  }

  put<T>(path: string, body?: any): Observable<T> {
    return this.http.put<T>(`${BASE_URL}${path}`, body ?? {});
  }

  delete<T>(path: string, params?: Record<string, string | number>): Observable<T> {
    let httpParams = new HttpParams();
    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        httpParams = httpParams.set(key, String(value));
      });
    }
    return this.http.delete<T>(`${BASE_URL}${path}`, { params: httpParams });
  }
}
