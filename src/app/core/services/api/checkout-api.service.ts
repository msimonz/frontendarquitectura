import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { HttpClientService } from './http-client.service';
import { OrderDTO } from '../../../shared/models/order.model';

@Injectable({ providedIn: 'root' })
export class CheckoutApiService {
  private http = inject(HttpClientService);

  checkout(userId: number, idempotencyKey: string): Observable<OrderDTO> {
    return this.http.post<OrderDTO>(
      '/api/cart/checkout',
      null,
      { params: { userId, idempotencyKey } }
    );
  }

  getOrder(orderId: number): Observable<OrderDTO> {
    return this.http.get<OrderDTO>(`/api/cart/orders/${orderId}`);
  }
}
