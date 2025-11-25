import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { CartStoreService, CartState } from '../../store/cart-store.service';

@Injectable({ providedIn: 'root' })
export class CartViewModel {
  cartState$!: Observable<CartState>;

  constructor(private cartStore: CartStoreService) {
    // aquí ya existe cartStore, ahora sí podemos usarlo
    this.cartState$ = this.cartStore.cartState$;
  }

  loadCart(): void {
    this.cartStore.loadCart();
  }

  updateItemQuantity(productId: number, quantity: number): void {
    this.cartStore.updateQuantity(productId, quantity);
  }

  removeItem(productId: number): void {
    this.cartStore.removeItem(productId);
  }

  clearCart(): void {
    this.cartStore.clearCart();
  }
}
