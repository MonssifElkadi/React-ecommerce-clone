import { products } from '../data/products.js';
import { deliveryOpt } from '../data/deliveryOptients.js';
import { cart } from '../data/cart.js';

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

function getOrdersFromStorage() {
  return JSON.parse(localStorage.getItem('orders')) || [];
}

function setStatus(status) {
  const preparing = document.querySelector('.js-status-preparing');
  const shipped = document.querySelector('.js-status-shipped');
  const delivered = document.querySelector('.js-status-delivered');
  const progressBar = document.querySelector('.js-progress-bar');

  [preparing, shipped, delivered].forEach((el) => {
    if (el) {
      el.classList.remove('current-status');
    }
  });

  let progress = 10;
  if (status === 'preparing') {
    if (preparing) preparing.classList.add('current-status');
    progress = 15;
  } else if (status === 'shipped') {
    if (shipped) shipped.classList.add('current-status');
    progress = 55;
  } else {
    if (delivered) delivered.classList.add('current-status');
    progress = 100;
  }

  if (progressBar) {
    progressBar.style.width = `${progress}%`;
  }
}

function showNotFound() {
  const container = document.querySelector('.order-tracking');
  if (!container) return;
  container.innerHTML = `
    <a class="back-to-orders-link link-primary" href="orders.html">View all orders</a>
    <div class="delivery-date">We couldn’t find this tracking item.</div>
  `;
}

function renderTracking() {
  const params = new URLSearchParams(window.location.search);
  const orderId = params.get('orderId');
  const productId = params.get('productId');

  if (!orderId || !productId) {
    showNotFound();
    return;
  }

  const orders = getOrdersFromStorage();
  const order = orders.find((o) => o.id === orderId);
  if (!order) {
    showNotFound();
    return;
  }

  const item = order.items.find((i) => i.productId === productId);
  if (!item) {
    showNotFound();
    return;
  }

  const product = products.find((p) => p.id === productId);
  if (!product) {
    showNotFound();
    return;
  }

  const deliveryOption = deliveryOpt.find((opt) => opt.id === item.deliveryOptionId);
  const baseDate = dayjs(order.orderTime);
  const deliveryDate = deliveryOption
    ? baseDate.add(deliveryOption.deliveryDays, 'days')
    : baseDate;

  const deliveryDateEl = document.querySelector('.js-delivery-date');
  if (deliveryDateEl) {
    deliveryDateEl.innerHTML = `Arriving on ${deliveryDate.format('dddd, MMMM D')}`;
  }

  const productNameEl = document.querySelector('.js-product-name');
  if (productNameEl) {
    productNameEl.innerHTML = product.name;
  }

  const productQtyEl = document.querySelector('.js-product-quantity');
  if (productQtyEl) {
    productQtyEl.innerHTML = `Quantity: ${item.quantity}`;
  }

  const productImageEl = document.querySelector('.js-product-image');
  if (productImageEl) {
    productImageEl.src = product.image;
    productImageEl.alt = product.name;
  }

  const daysUntilDelivery = deliveryOption ? deliveryOption.deliveryDays : 0;
  const daysSinceOrder = Math.max(0, dayjs().diff(baseDate, 'day'));

  if (daysSinceOrder === 0) {
    setStatus('preparing');
  } else if (daysSinceOrder < daysUntilDelivery) {
    setStatus('shipped');
  } else {
    setStatus('delivered');
  }
}

updateCartQuantity();
renderTracking();
