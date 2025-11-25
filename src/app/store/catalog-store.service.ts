import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Product } from '../shared/models/product.model';

export interface CatalogState {
  products: Product[];
  loading: boolean;
  error: string | null;
}

const initialState: CatalogState = {
  products: [],
  loading: false,
  error: null,
};

@Injectable({ providedIn: 'root' })
export class CatalogStoreService {
  private readonly state$ = new BehaviorSubject<CatalogState>(initialState);
  readonly catalogState$ = this.state$.asObservable();

  setLoading(loading: boolean) {
    this.patch({ loading, error: null });
  }

  setProducts(products: Product[]) {
    this.patch({ products, loading: false, error: null });
  }

  setError(message: string) {
    this.patch({ error: message, loading: false });
  }

  private patch(partial: Partial<CatalogState>) {
    this.state$.next({ ...this.state$.value, ...partial });
  }
}
