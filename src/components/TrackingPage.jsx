import { useSearchParams, Link } from 'react-router-dom';
import { useCart } from '../hooks/useCart';
import { products } from '../data/products';
import { deliveryOpt } from '../data/deliveryOptients';
import { getOrderStatus, getProgressPercentage, calculateDeliveryDate } from '../utils/formatters';
import '../styles/shared/general.css';
import '../styles/shared/amazon-header.css';
import '../styles/pages/tracking.css';

export function TrackingPage() {
  const [searchParams] = useSearchParams();
  const { orders } = useCart();

  const orderId = searchParams.get('orderId');
  const productId = searchParams.get('productId');

  // Find the order
  const order = orders.find((o) => o.id === orderId);

  // Find the product in the order
  const orderItem = order?.items.find((item) => item.productId === productId);
  const product = products.find((p) => p.id === productId);
  const deliveryOption = deliveryOpt.find((opt) => opt.id === orderItem?.deliveryOptionId);

  if (!order || !orderItem || !product || !deliveryOption) {
    return (
      <div className="main">
        <div style={{ padding: '20px' }}>Order not found</div>
      </div>
    );
  }

  const status = getOrderStatus(order.orderTime, deliveryOption);
  const progressPercentage = getProgressPercentage(status);
  const deliveryDate = calculateDeliveryDate(order.orderTime, deliveryOption);

  return (
    <div className="main">
      <div className="order-tracking">
        <Link to="/orders" className="back-to-orders-link link-primary">
          View all orders
        </Link>

        <div className="delivery-date">
          Arriving on {deliveryDate}
        </div>

        <div className="product-info">
          {product.name}
        </div>

        <div className="product-info">
          Quantity: {orderItem.quantity}
        </div>

        <img className="product-image" src={product.image} alt={product.name} />

        <div className="progress-labels-container">
          <div className={`progress-label ${status === 'preparing' ? 'current-status' : ''}`}>
            Preparing
          </div>
          <div className={`progress-label ${status === 'shipped' ? 'current-status' : ''}`}>
            Shipped
          </div>
          <div className={`progress-label ${status === 'delivered' ? 'current-status' : ''}`}>
            Delivered
          </div>
        </div>

        <div className="progress-bar-container">
          <div
            className="progress-bar"
            style={{ width: `${progressPercentage}%` }}
          ></div>
        </div>
      </div>
    </div>
  );
}
