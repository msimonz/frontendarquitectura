export interface AuditEventDTO {
  timestamp: string;             // LocalDateTime -> ISO
  event: string;
  details: string;
}

export interface OrderAuditDTO {
  orderId: number;
  sagaId: string;
  currentStatus: string;
  fulfillmentStatus: string;
  timeline: AuditEventDTO[];
  reservationId: string | null;
  errorMessage: string | null;
  stripePaymentIntentId: string | null;
  stripeRefundId: string | null;
}
