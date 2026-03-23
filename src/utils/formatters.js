import dayjs from 'dayjs';

export function formatCurrency(cents) {
  return (cents / 100).toFixed(2);
}

export function calculateDeliveryDate(orderTime, deliveryOption) {
  const baseDate = dayjs(orderTime);
  return baseDate.add(deliveryOption.deliveryDays, 'day').format('dddd, MMMM D');
}

export function generateOrderId() {
  return crypto.randomUUID
    ? crypto.randomUUID()
    : `${Date.now()}-${Math.random()}`;
}

export function getOrderStatus(orderTime, deliveryOption) {
  const baseDate = dayjs(orderTime);
  const daysUntilDelivery = deliveryOption.deliveryDays;
  const daysSinceOrder = Math.max(0, dayjs().diff(baseDate, 'day'));

  if (daysSinceOrder === 0) {
    return 'preparing';
  } else if (daysSinceOrder < daysUntilDelivery) {
    return 'shipped';
  } else {
    return 'delivered';
  }
}

export function getProgressPercentage(status) {
  switch (status) {
    case 'preparing':
      return 15;
    case 'shipped':
      return 55;
    case 'delivered':
      return 100;
    default:
      return 0;
  }
}

export function calculateOrderTotals(cart, products, deliveryOptions) {
  let itemsTotalCents = 0;
  let shippingTotalCents = 0;

  cart.forEach((cartItem) => {
    const product = products.find((p) => p.id === cartItem.productId);
    if (product) {
      itemsTotalCents += product.priceCents * cartItem.quantity;
    }

    const deliveryOption = deliveryOptions.find(
      (opt) => opt.id === cartItem.deliveryOptionId
    );
    if (deliveryOption) {
      shippingTotalCents += deliveryOption.priceCent;
    }
  });

  const totalBeforeTax = itemsTotalCents + shippingTotalCents;
  const taxCents = Math.round(totalBeforeTax * 0.1);
  const orderTotalCents = totalBeforeTax + taxCents;

  return {
    itemsTotalCents,
    shippingTotalCents,
    taxCents,
    orderTotalCents,
    totalBeforeTax,
  };
}
