import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CheckoutViewModel } from './checkout.viewmodel';
import { Observable } from 'rxjs';
import { CartState } from '../../store/cart-store.service';

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './checkout.component.html',
  styleUrls: ['./checkout.component.scss'],
})
export class CheckoutComponent implements OnInit {
  cartState$!: Observable<CartState>;

  constructor(private vm: CheckoutViewModel) {}

  ngOnInit(): void {
    this.cartState$ = this.vm.cartState$;
    this.vm.init();
  }

  onGoToPayment(): void {
    this.vm.goToPayment();
  }
}
