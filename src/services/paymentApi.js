import { apiRequest } from './api.js';

export function initiateMpesaPayment(bookingId) {
  return apiRequest('/api/v1/payments/daraja/stk-push/', {
    method: 'POST',
    body: { booking_id: bookingId },
  });
}
