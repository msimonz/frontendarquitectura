import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Observable } from 'rxjs';
import { OrderStatusViewModel } from './order-status.viewmodel';
import { OrderState } from '../../store/order-store.service';

@Component({
  selector: 'app-order-status',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './order-status.component.html',
  styleUrls: ['./order-status.component.scss'],
})
export class OrderStatusComponent implements OnInit {
  // 👇 solo declaramos
  orderState$!: Observable<OrderState>;
  private orderId!: number;

  constructor(
    public vm: OrderStatusViewModel,   // public para poder usarlo en template si quieres
    private route: ActivatedRoute
  ) {
    // 👇 inicializamos aquí
    this.orderState$ = this.vm.orderState$;
  }

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      const idParam = params.get('id');
      if (idParam) {
        this.orderId = +idParam;
        this.vm.loadOrder(this.orderId);
      }
    });
  }

  onCancelOrder(): void {
    if (this.orderId) {
      this.vm.cancelOrder(this.orderId);
    }
  }

  onRefundOrder(): void {
    if (this.orderId) {
      this.vm.refundOrder(this.orderId);
    }
  }
}
