import { Injectable, inject } from '@angular/core';
import { catchError, finalize, tap, throwError } from 'rxjs';
import { ProductsApiService } from '../../core/services/api/products-api.service';
import { CatalogStoreService } from '../../store/catalog-store.service';

@Injectable()
export class CatalogViewModel {
  private productsApi = inject(ProductsApiService);
  private catalogStore = inject(CatalogStoreService);

  catalogState$ = this.catalogStore.catalogState$;

  loadProducts(providerId?: string) {
    this.catalogStore.setLoading(true);
    this.productsApi.getProducts(providerId).pipe(
      tap(products => this.catalogStore.setProducts(products)),
      catchError(err => {
        console.error('Error cargando productos', err);
        this.catalogStore.setError('Error cargando productos');
        return throwError(() => err);
      }),
      finalize(() => this.catalogStore.setLoading(false))
    ).subscribe();
  }
}
