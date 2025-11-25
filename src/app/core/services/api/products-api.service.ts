import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Product } from '../../../shared/models/product.model';

@Injectable({ providedIn: 'root' })
export class ProductsApiService {
  private readonly baseUrl = 'http://localhost:8080/api/products';

  constructor(private http: HttpClient) {}

  /**
   * Trae productos del backend.
   * Si se pasa providerId, filtra por proveedor.
   */
  getProducts(providerId?: string): Observable<Product[]> {
    let params = new HttpParams();

    if (providerId) {
      params = params.set('providerId', providerId);
    }

    // 👈 IMPORTANTE: devolver el Observable
    return this.http.get<Product[]>(this.baseUrl, { params });
  }
}
