const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL ||
  (import.meta.env.DEV ? 'http://localhost:8000' : '');

export async function initiateMpesaPayment({ amount, phoneNumber, reference }) {
  const response = await fetch(
    `${API_BASE_URL}/api/v1/payments/daraja/stk-push/`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        amount,
        phone_number: phoneNumber,
        reference,
      }),
    }
  );
  let data;
  try {
    data = await response.json();
  } catch {
    throw new Error('The payment API returned an invalid response.');
  }

  if (!response.ok) {
    throw new Error(data.detail || 'Could not start the M-Pesa payment.');
  }
  return data;
}
