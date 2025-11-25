// src/app/features/payment/payment.viewmodel.ts
import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { CartStoreService, CartState } from '../../store/cart-store.service';
import { CheckoutApiService } from '../../core/services/api/checkout-api.service';
import { Router } from '@angular/router';
import { OrderDTO } from '../../shared/models/order.model';

export interface PaymentState {
  paying: boolean;
  error: string | null;
}

@Injectable({ providedIn: 'root' })
export class PaymentViewModel {
  // 👇 ya NO se inicializa aquí (para no usar cartStore antes del constructor)
  cartState$!: Observable<CartState>;

  private stateSubject = new BehaviorSubject<PaymentState>({
    paying: false,
    error: null,
  });

  state$ = this.stateSubject.asObservable();

  private readonly USER_ID = 1; // mismo user quemado

  constructor(
    private cartStore: CartStoreService,
    private checkoutApi: CheckoutApiService,
    private router: Router
  ) {
    // 👇 ahora sí, ya existe cartStore
    this.cartState$ = this.cartStore.cartState$;
  }

  init(): void {
    this.cartStore.loadCart();
  }

  cancel(): void {
    this.router.navigate(['/checkout']);
  }

  pay(): void {
    const current = this.stateSubject.value;

    if (current.paying) {
      return;
    }

    const idempotencyKey = `frontend-${Date.now()}-${Math.random()
      .toString(36)
      .substring(2, 9)}`;

    this.stateSubject.next({ paying: true, error: null });

    this.checkoutApi.checkout(this.USER_ID, idempotencyKey).subscribe({
      next: (order: OrderDTO) => {
        this.stateSubject.next({ paying: false, error: null });

        // 👇 aquí limpiamos el carrito en el store
        this.cartStore.clear();

        // y mandamos a la pantalla de estado de orden
        this.router.navigate(['/orders', order.orderId]);
      },
      error: (err) => {
        console.error('Error en pago/checkout', err);
        this.stateSubject.next({
          paying: false,
          error:
            'No se pudo procesar el pago. Intenta nuevamente en unos minutos.',
        });
      },
    });
  }
}
