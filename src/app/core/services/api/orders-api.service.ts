import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { OrderDTO } from '../../../shared/models/order.model';
import { OrderAuditDTO } from '../../../shared/models/order-audit.model';

@Injectable({ providedIn: 'root' })
export class OrdersApiService {
  private readonly baseUrl = 'http://localhost:8080/api/cart';

  constructor(private http: HttpClient) {}

  getOrder(orderId: number): Observable<OrderDTO> {
    return this.http.get<OrderDTO>(`${this.baseUrl}/orders/${orderId}`);
  }

  getOrderAudit(orderId: number): Observable<OrderAuditDTO> {
    return this.http.get<OrderAuditDTO>(
      `${this.baseUrl}/orders/${orderId}/audit`
    );
  }

  cancelOrder(orderId: number, userId: number = 1): Observable<any> {
    return this.http.post(
      `${this.baseUrl}/orders/${orderId}/cancel`,
      {},
      {
        headers: new HttpHeaders({
          'X-User-Id': String(userId),
        }),
      }
    );
  }

  refundOrder(
    orderId: number,
    userId: number = 1,
    reason = 'REQUESTED_BY_CUSTOMER'
  ): Observable<OrderDTO> {
    return this.http.post<OrderDTO>(
      `${this.baseUrl}/orders/${orderId}/refund`,
      { reason },
      {
        headers: new HttpHeaders({
          'X-User-Id': String(userId),
        }),
      }
    );
  }
}
