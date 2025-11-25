import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { CartStoreService, CartState } from '../../store/cart-store.service';
import { Router } from '@angular/router';

@Injectable({ providedIn: 'root' })
export class CheckoutViewModel {
  cartState$: Observable<CartState>;

  constructor(
    private cartStore: CartStoreService,
    private router: Router
  ) {
    this.cartState$ = this.cartStore.cartState$;
  }

  init(): void {
    this.cartStore.loadCart();
  }

  goToPayment(): void {
    this.router.navigate(['/payment']);
  }
}
