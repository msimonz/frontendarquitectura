import { Injectable } from '@angular/core';
import { Observable, forkJoin, of } from 'rxjs';
import { catchError, finalize, tap } from 'rxjs/operators';
import { OrdersApiService } from '../../core/services/api/orders-api.service';
import { OrderStoreService, OrderState } from '../../store/order-store.service';

@Injectable({ providedIn: 'root' })
export class OrderStatusViewModel {
  // 👇 solo la declaramos aquí
  orderState$!: Observable<OrderState>;

  constructor(
    private ordersApi: OrdersApiService,
    private orderStore: OrderStoreService
  ) {
    // 👇 y la inicializamos acá
    this.orderState$ = this.orderStore.state$;
  }

  loadOrder(orderId: number): void {
    this.orderStore.setLoading(true);
    this.orderStore.setError(null);

    forkJoin({
      order: this.ordersApi.getOrder(orderId),
      audit: this.ordersApi.getOrderAudit(orderId).pipe(
        catchError(err => {
          console.warn(
            'No se pudo obtener la auditoría, continúo solo con la orden',
            err
          );
          return of(null);
        })
      ),
    })
      .pipe(
        tap(({ order, audit }) => {
          this.orderStore.setOrder(order);
          this.orderStore.setAudit(audit);
        }),
        catchError(err => {
          console.error('Error cargando orden', err);
          this.orderStore.setError('No se pudo cargar la orden.');
          this.orderStore.setOrder(null);
          this.orderStore.setAudit(null);
          return of(null);
        }),
        finalize(() => this.orderStore.setLoading(false))
      )
      .subscribe();
  }

  cancelOrder(orderId: number): void {
    this.orderStore.setLoading(true);
    this.orderStore.setError(null);

    this.ordersApi
      .cancelOrder(orderId)
      .pipe(
        tap(() => {
          console.log('Orden cancelada, recargando detalle...');
          this.loadOrder(orderId);
        }),
        catchError(err => {
          console.error('Error cancelando orden', err);
          this.orderStore.setError('No se pudo cancelar la orden.');
          return of(null);
        }),
        finalize(() => this.orderStore.setLoading(false))
      )
      .subscribe();
  }

  refundOrder(orderId: number): void {
    this.orderStore.setLoading(true);
    this.orderStore.setError(null);

    this.ordersApi
      .refundOrder(orderId)
      .pipe(
        tap(order => {
          this.orderStore.setOrder(order);
        }),
        catchError(err => {
          console.error('Error solicitando reembolso', err);
          this.orderStore.setError('No se pudo solicitar el reembolso.');
          return of(null);
        }),
        finalize(() => this.orderStore.setLoading(false))
      )
      .subscribe();
  }
}
