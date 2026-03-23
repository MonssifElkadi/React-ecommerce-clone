import { products } from '../data/products.js';
import { cart, addItemToCart } from '../data/cart.js';
import { deliveryOpt } from '../data/deliveryOptients.js';

function formatCurrency(cents) {
  return (cents / 100).toFixed(2);
}

function getOrdersFromStorage() {
  return JSON.parse(localStorage.getItem('orders')) || [];
}

function updateCartQuantity() {
  let itemQuantity = 0;
  cart.forEach((item) => {
    itemQuantity += item.quantity;
  });
  const cartQtyEl = document.querySelector('.js-cart-quantity');
  if (cartQtyEl) {
    cartQtyEl.innerHTML = itemQuantity;
  }
}

function getDeliveryDate(orderTime, deliveryOptionId) {
  const option = deliveryOpt.find((opt) => opt.id === deliveryOptionId);
  const baseDate = dayjs(orderTime);
  if (!option) {
    return baseDate.format('MMMM D');
  }
  return baseDate.add(option.deliveryDays, 'days').format('MMMM D');
}

function renderOrders() {
  const orders = getOrdersFromStorage();
  const ordersGrid = document.querySelector('.orders-grid');
  if (!ordersGrid) return;

  if (orders.length === 0) {
    ordersGrid.innerHTML = '<div>No orders yet.</div>';
    return;
  }

  let ordersHtml = '';

  orders.forEach((order) => {
    const orderDate = dayjs(order.orderTime).format('MMMM D');
    const orderTotal = formatCurrency(order.orderTotalCents || 0);

    let orderItemsHtml = '';
    order.items.forEach((item) => {
      const product = products.find((p) => p.id === item.productId);
      if (!product) {
        return;
      }
      const deliveryDate = getDeliveryDate(order.orderTime, item.deliveryOptionId);
      orderItemsHtml += `
        <div class="product-image-container">
          <img src="${product.image}">
        </div>
        <div class="product-details">
          <div class="product-name">${product.name}</div>
          <div class="product-delivery-date">Arriving on: ${deliveryDate}</div>
          <div class="product-quantity">Quantity: ${item.quantity}</div>
          <button class="buy-again-button button-primary" data-product-id="${product.id}">
            <img class="buy-again-icon" src="images/icons/buy-again.png">
            <span class="buy-again-message">Buy it again</span>
          </button>
        </div>
        <div class="product-actions">
          <a href="tracking.html?orderId=${order.id}&productId=${product.id}">
            <button class="track-package-button button-secondary">Track package</button>
          </a>
        </div>
      `;
    });

    ordersHtml += `
      <div class="order-container">
        <div class="order-header">
          <div class="order-header-left-section">
            <div class="order-date">
              <div class="order-header-label">Order Placed:</div>
              <div>${orderDate}</div>
            </div>
            <div class="order-total">
              <div class="order-header-label">Total:</div>
              <div>$${orderTotal}</div>
            </div>
          </div>
          <div class="order-header-right-section">
            <div class="order-header-label">Order ID:</div>
            <div>${order.id}</div>
          </div>
        </div>
        <div class="order-details-grid">
          ${orderItemsHtml}
        </div>
      </div>
    `;
  });

  ordersGrid.innerHTML = ordersHtml;
}

document.addEventListener('click', (event) => {
  const target = event.target.closest('.buy-again-button');
  if (!target) return;
  const productId = target.dataset.productId;
  addItemToCart(productId, 1);
  updateCartQuantity();
});

updateCartQuantity();
renderOrders();
