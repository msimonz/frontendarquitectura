import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { PaymentViewModel } from './payment.viewmodel';
import { Observable } from 'rxjs';
import { CartState } from '../../store/cart-store.service';
import { PaymentState } from './payment.viewmodel';

@Component({
  selector: 'app-payment',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './payment.component.html',
  styleUrls: ['./payment.component.scss'],
})
export class PaymentComponent implements OnInit {
  cartState$!: Observable<CartState>;
  paymentState$!: Observable<PaymentState>;
  form!: FormGroup;

  constructor(private vm: PaymentViewModel, private fb: FormBuilder) {}

  ngOnInit(): void {
    this.cartState$ = this.vm.cartState$;
    this.paymentState$ = this.vm.state$;
    this.vm.init();

    this.form = this.fb.group({
      cardName: ['', [Validators.required]],
      cardNumber: ['', [Validators.required, Validators.minLength(12)]],
      expMonth: ['', [Validators.required]],
      expYear: ['', [Validators.required]],
      cvv: ['', [Validators.required, Validators.minLength(3)]],
    });
  }

  onCancel(): void {
    this.vm.cancel();
  }

  onPay(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    // Aquí no mandamos datos reales al backend, solo simulamos 🙂
    this.vm.pay();
  }
}
