import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { OrderDTO } from '../shared/models/order.model';
import { OrderAuditDTO } from '../shared/models/order-audit.model';

export interface OrderState {
  loading: boolean;
  order: OrderDTO | null;
  audit: OrderAuditDTO | null;
  error: string | null;
}

@Injectable({ providedIn: 'root' })
export class OrderStoreService {
  private readonly _state = new BehaviorSubject<OrderState>({
    loading: false,
    order: null,
    audit: null,
    error: null,
  });

  readonly state$: Observable<OrderState> = this._state.asObservable();

  private get snapshot(): OrderState {
    return this._state.value;
  }

  private patchState(partial: Partial<OrderState>): void {
    this._state.next({ ...this.snapshot, ...partial });
  }

  setLoading(loading: boolean): void {
    this.patchState({ loading });
  }

  setOrder(order: OrderDTO | null): void {
    this.patchState({ order });
  }

  setAudit(audit: OrderAuditDTO | null): void {
    this.patchState({ audit });
  }

  setError(error: string | null): void {
    this.patchState({ error });
  }

  clear(): void {
    this._state.next({
      loading: false,
      order: null,
      audit: null,
      error: null,
    });
  }
}
