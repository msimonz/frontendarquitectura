export interface Product {
  id: number;                    // Long en el back
  externalId: string;            // ID del producto en el proveedor
  providerId: string;            // Ej: "PROVEEDOR_JAKARTA"
  name: string;                  // Nombre del producto
  description?: string;          // Puede venir null
  price: number;                 // BigDecimal -> number en JSON
  stock: number;                 // Integer
  category?: string;             // Puede venir null
  providerStockConfirmed: boolean; // TRUE/FALSE
  createdAt: string;             // LocalDateTime -> ISO string
  updatedAt?: string;            // Puede venir null en algunos casos
}