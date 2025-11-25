export type OrderStatus =
  | 'PENDING'
  | 'PENDING_PAYMENT'
  | 'PAID'
  | 'FAILED'
  | 'CANCELLED'
  | 'REFUNDED'
  | string;

export interface OrderItemDTO {
  orderItemId: number;
  productId: number;
  externalId: string;
  providerId: string;
  name: string;
  price: number;
  quantity: number;
  subtotal: number;
}

export interface OrderDTO {
  orderId: number;
  userId: number;
  totalAmount: number;
  status: OrderStatus;
  paymentMethod: string;
  stripePaymentIntentId: string | null;
  stripeRefundId: string | null;
  errorMessage: string | null;
  sagaId: string | null;
  idempotencyKey: string;
  reservationId: string | null;
  fulfillmentStatus: string | null;
  createdAt: string;
  updatedAt: string | null;
  items: OrderItemDTO[];
}
