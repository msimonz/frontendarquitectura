import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { finalize } from 'rxjs/operators';
import { CartStoreService, CartState } from '../../store/cart-store.service';
import { CartApiService } from '../../core/services/api/cart-api.service';

@Injectable({ providedIn: 'root' })
export class CheckoutViewModel {
  cartState$!: Observable<CartState>;

  constructor(
    private cartStore: CartStoreService,
    private cartApi: CartApiService
  ) {
    this.cartState$ = this.cartStore.cartState$;
  }

  init(): void {
    this.cartStore.loadCart();
  }

  checkout(): void {
    const userId = 1; // user fijo por ahora
    const idempotencyKey = this.buildIdempotencyKey(userId);

    // prender loading
    this.cartStore.setLoading(true);
    this.cartStore.setError(null);

    this.cartApi
      .checkout(userId, idempotencyKey)
      .pipe(finalize(() => this.cartStore.setLoading(false)))
      .subscribe({
        next: (order: any) => {
          console.log('Orden creada en backend:', order);
          alert(
            `Orden #${order.orderId} creada.\n` +
            `Estado: ${order.status}\n` +
            `Total: ${order.totalAmount}`
          );
        },
        error: (err) => {
          console.error('Error en checkout', err);
          this.cartStore.setError('No se pudo completar el checkout');
          alert('Error al procesar el checkout');
        },
      });
  }

  private buildIdempotencyKey(userId: number): string {
    return `checkout-${userId}-${Date.now()}-${Math.random()
      .toString(36)
      .slice(2, 8)}`;
  }
}
