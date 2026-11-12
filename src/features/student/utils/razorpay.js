// Loads Razorpay Checkout once and opens it for an order created by POST /bookings/:id/pay.
let loading = null;

export const loadRazorpay = () => {
  if (typeof window === 'undefined') return Promise.resolve(false);
  if (window.Razorpay) return Promise.resolve(true);
  if (!loading) {
    loading = new Promise(resolve => {
      const script = document.createElement('script');
      script.src = 'https://checkout.razorpay.com/v1/checkout.js';
      script.onload = () => resolve(true);
      script.onerror = () => {
        loading = null;
        resolve(false);
      };
      document.body.appendChild(script);
    });
  }
  return loading;
};

/**
 * Opens checkout. Resolves { status: 'paid', response } | { status: 'dismissed' } | { status: 'failed', error }.
 * `order` is what POST /bookings/:id/pay returns: { paymentId, orderId, amount, currency, keyId }.
 */
export const openCheckout = async ({ order, description, prefill }) => {
  const ok = await loadRazorpay();
  if (!ok) return { status: 'failed', error: 'Could not load the payment window. Check your connection.' };
  return new Promise(resolve => {
    const rzp = new window.Razorpay({
      key: order.keyId,
      amount: order.amount,
      currency: order.currency,
      order_id: order.orderId,
      name: 'MentorSir',
      description,
      prefill,
      theme: { color: '#8257F5' },
      handler: response => resolve({ status: 'paid', response }),
      modal: { ondismiss: () => resolve({ status: 'dismissed' }) }
    });
    rzp.on('payment.failed', e => resolve({ status: 'failed', error: e?.error?.description || 'Payment failed.' }));
    rzp.open();
  });
};
