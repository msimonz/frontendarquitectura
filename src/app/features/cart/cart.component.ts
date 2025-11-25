import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Observable } from 'rxjs';
import { CartViewModel } from './cart.viewmodel';
import { CartState } from '../../store/cart-store.service';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './cart.component.html',
  styleUrls: ['./cart.component.scss'],
})
export class CartComponent implements OnInit {
  cartState$!: Observable<CartState>;

  constructor(public vm: CartViewModel) {}

  ngOnInit(): void {
    this.cartState$ = this.vm.cartState$;
    this.vm.loadCart();
  }

  onRemoveItem(productId: number): void {
    this.vm.removeItem(productId);
  }

  onClear(): void {
    this.vm.clearCart();
  }

  onIncrease(productId: number, currentQty: number): void {
    this.vm.updateItemQuantity(productId, currentQty + 1);
  }

  onDecrease(productId: number, currentQty: number): void {
    if (currentQty > 1) {
      this.vm.updateItemQuantity(productId, currentQty - 1);
    }
  }
}
