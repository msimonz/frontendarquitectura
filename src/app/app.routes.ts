import { Routes } from '@angular/router';
import { CatalogComponent } from './features/catalog/catalog.component';
import { CartComponent } from './features/cart/cart.component';
import { CheckoutComponent } from './features/checkout/checkout.component';
import { OrderStatusComponent } from './features/order-status/order-status.component';

export const routes: Routes = [
  // Redirect desde raíz a /catalog
  { path: '', redirectTo: 'catalog', pathMatch: 'full' },

  // Catálogo
  { path: 'catalog', component: CatalogComponent },

  // Carrito
  { path: 'cart', component: CartComponent },

  // Checkout
  { path: 'checkout', component: CheckoutComponent },

  // Detalle de orden
  { path: 'orders/:id', component: OrderStatusComponent },

  // Cualquier otra cosa -> catálogo
  { path: '**', redirectTo: 'catalog' }
];
