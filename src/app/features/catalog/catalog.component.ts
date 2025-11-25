import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductsApiService } from '../../core/services/api/products-api.service';
import { Product } from '../../shared/models/product.model';
import { CartStoreService } from '../../store/cart-store.service';

@Component({
  selector: 'app-catalog',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './catalog.component.html',
  styleUrls: ['./catalog.component.scss'],
})
export class CatalogComponent implements OnInit {
  products: Product[] = [];
  loading = false;
  error: string | null = null;

  constructor(
    private productsApi: ProductsApiService,
    private cartStore: CartStoreService
  ) {}

  ngOnInit(): void {
    this.loadProducts();
  }

  private loadProducts(): void {
    this.loading = true;
    this.error = null;
    this.products = [];

    this.productsApi.getProducts().subscribe({
      next: (products) => {
        console.log('Productos cargados desde backend:', products);
        this.products = products;
        this.loading = false;           // 👈 apagamos el loading aquí
      },
      error: (err) => {
        console.error('Error cargando productos', err);
        this.error = 'No se pudieron cargar los productos.';
        this.products = [];
        this.loading = false;           // 👈 y también en error
      },
    });
  }

  onAddToCart(product: Product): void {
    // userId = 1 “quemado” dentro del store
    this.cartStore.addProduct(product.id, 1);
  }
}
