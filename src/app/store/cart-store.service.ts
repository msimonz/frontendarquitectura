import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Cart } from '../shared/models/cart.model';
import { CartApiService } from '../core/services/api/cart-api.service';

export interface CartState {
  cart: Cart | null;
  loading: boolean;
  error: string | null;
}

@Injectable({ providedIn: 'root' })
export class CartStoreService {
  // Por ahora usuario fijo (no tienes auth todavía)
  private readonly userId = 1;

  private readonly initialState: CartState = {
    cart: null,
    loading: false,
    error: null,
  };

  private cartStateSubject = new BehaviorSubject<CartState>(this.initialState);
  cartState$ = this.cartStateSubject.asObservable();

  constructor(private cartApi: CartApiService) {}

  // ==== helpers de estado (lo que pedía el antiguo viewmodel) ====

  setLoading(loading: boolean) {
    const current = this.cartStateSubject.value;
    this.cartStateSubject.next({ ...current, loading });
  }

  setCart(cart: Cart) {
    this.cartStateSubject.next({
      cart,
      loading: false,
      error: null,
    });
  }

  setError(error: string | null) {
    const current = this.cartStateSubject.value;
    this.cartStateSubject.next({
      ...current,
      error,
      loading: false,
    });
  }

  // ==== operaciones de alto nivel ====

  loadCart(): void {
    this.setLoading(true);
    this.cartApi.getCart(this.userId).subscribe({
      next: (cart) => this.setCart(cart),
      error: (err) => {
        console.error('Error cargando carrito', err);
        this.setError('Error cargando carrito');
      },
    });
  }

  addProduct(productId: number, quantity: number = 1): void {
    this.setLoading(true);
    this.cartApi.addItem(this.userId, productId, quantity).subscribe({
      next: (cart) => this.setCart(cart),
      error: (err) => {
        console.error('Error agregando producto', err);
        this.setError('No se pudo agregar el producto');
      },
    });
  }

  updateQuantity(productId: number, quantity: number): void {
    this.setLoading(true);
    this.cartApi.updateItemQuantity(this.userId, productId, quantity).subscribe({
      next: (cart) => this.setCart(cart),
      error: (err) => {
        console.error('Error actualizando cantidad', err);
        this.setError('No se pudo actualizar la cantidad');
      },
    });
  }

  removeItem(productId: number): void {
    this.setLoading(true);
    this.cartApi.removeItem(this.userId, productId).subscribe({
      next: (cart) => this.setCart(cart),
      error: (err) => {
        console.error('Error eliminando producto', err);
        this.setError('No se pudo eliminar el producto');
      },
    });
  }

  clearCart(): void {
    this.setLoading(true);
    this.cartApi.clearCart(this.userId).subscribe({
      next: () => {
        const empty: Cart = {
          userId: this.userId,
          items: [],
          total: 0,
          updatedAt: new Date().toISOString(),
        };
        this.setCart(empty);
      },
      error: (err) => {
        console.error('Error limpiando carrito', err);
        this.setError('No se pudo limpiar el carrito');
      },
    });
  }

  clear(): void {
    // Resetea el estado del carrito al estado inicial
    this.cartStateSubject.next(this.initialState);
  }

}
