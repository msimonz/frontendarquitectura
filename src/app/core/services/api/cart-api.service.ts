import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Cart } from '../../../shared/models/cart.model';

@Injectable({ providedIn: 'root' })
export class CartApiService {
  private readonly baseUrl = 'http://localhost:8080/api/cart';

  constructor(private http: HttpClient) {}

  getCart(userId: number): Observable<Cart> {
    const params = new HttpParams().set('userId', userId.toString());
    return this.http.get<Cart>(this.baseUrl, { params });
  }

  addItem(userId: number, productId: number, quantity: number): Observable<Cart> {
    return this.http.post<Cart>(`${this.baseUrl}/items`, {
      userId,
      productId,
      quantity,
    });
  }

  // Método genérico
  updateItem(userId: number, productId: number, quantity: number): Observable<Cart> {
    return this.http.put<Cart>(`${this.baseUrl}/items/${productId}`, {
      userId,
      quantity,
    });
  }

  // Alias para que el viejo viewmodel no reviente
  updateItemQuantity(userId: number, productId: number, quantity: number): Observable<Cart> {
    return this.updateItem(userId, productId, quantity);
  }

  removeItem(userId: number, productId: number): Observable<Cart> {
    const params = new HttpParams().set('userId', userId.toString());
    return this.http.delete<Cart>(`${this.baseUrl}/items/${productId}`, { params });
  }

  clearCart(userId: number): Observable<void> {
    const params = new HttpParams().set('userId', userId.toString());
    return this.http.delete<void>(this.baseUrl, { params });
  }

  checkout(userId: number, idempotencyKey: string): Observable<any> {
    const params = new HttpParams()
      .set('userId', userId.toString())
      .set('idempotencyKey', idempotencyKey);

    // body vacío, porque tu backend recibe todo por query params
    return this.http.post<any>('http://localhost:8080/api/cart/checkout', {}, { params });
  }

}
