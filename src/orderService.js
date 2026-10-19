const COUPONS = {
  SAVE10: 0.10,
};

function normalizeCoupon(code) {
  if (code == null) return null;
  const normalized = String(code).trim().toUpperCase();
  return normalized || null;
}

export function createOrder({ customerId, items, couponCode }) {
  if (!customerId) {
    throw new Error('customerId is required');
  }

  if (!Array.isArray(items) || items.length === 0) {
    throw new Error('items are required');
  }

  const subtotal = items.reduce((sum, item) => {
    if (!Number.isFinite(item.price) || !Number.isInteger(item.quantity) || item.quantity <= 0) {
      throw new Error('invalid item');
    }
    return sum + item.price * item.quantity;
  }, 0);

  const normalizedCoupon = normalizeCoupon(couponCode);
  const discountRate = COUPONS[normalizedCoupon] ?? 0;
  const discount = Number((subtotal * discountRate).toFixed(2));
  const total = Number((subtotal - discount).toFixed(2));

  return {
    id: `ord_${Date.now()}`,
    customerId,
    subtotal,
    discount,
    total,
    couponCode: normalizedCoupon || null,
    status: 'created',
  };
}
