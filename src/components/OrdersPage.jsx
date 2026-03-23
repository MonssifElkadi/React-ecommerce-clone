import { Link } from 'react-router-dom';
import { useCart } from '../hooks/useCart';
import { products } from '../data/products';
import { deliveryOpt } from '../data/deliveryOptients';
import { formatCurrency, calculateDeliveryDate } from '../utils/formatters';
import '../styles/shared/general.css';
import '../styles/shared/amazon-header.css';
import '../styles/pages/orders.css';

export function OrdersPage() {
  const { orders, addItemToCart } = useCart();

  const handleBuyAgain = (productId) => {
    addItemToCart(productId, 1);
  };

  return (
    <div className="main">
      <div className="page-title">Your Orders</div>

      <div className="orders-grid">
        {orders.length === 0 ? (
          <div style={{ padding: '20px' }}>You have not placed any orders yet.</div>
        ) : (
          orders.map((order) => (
            <div key={order.id}>
              <div className="order-header">
                <div className="order-header-left-section">
                  <div className="order-date">
                    <div className="order-header-label">Order Placed:</div>
                    <div>{new Date(order.orderTime).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</div>
                  </div>
                  <div className="order-total">
                    <div className="order-header-label">Total:</div>
                    <div>${formatCurrency(order.orderTotalCents)}</div>
                  </div>
                </div>

                <div className="order-header-right-section">
                  <div className="order-header-label">Order ID:</div>
                  <div>{order.id}</div>
                </div>
              </div>

              <div className="order-details-grid">
                {order.items.map((orderItem) => {
                  const product = products.find((p) => p.id === orderItem.productId);
                  const deliveryOption = deliveryOpt.find((opt) => opt.id === orderItem.deliveryOptionId);

                  if (!product) return null;

                  return [
                    <div key={`img-${orderItem.productId}`} className="product-image-container">
                      <img src={product.image} alt={product.name} />
                    </div>,
                    <div key={`details-${orderItem.productId}`} className="product-details">
                      <div className="product-name">{product.name}</div>
                      <div className="product-delivery-date">
                        Arriving on: {deliveryOption ? calculateDeliveryDate(order.orderTime, deliveryOption) : 'N/A'}
                      </div>
                      <div className="product-quantity">Quantity: {orderItem.quantity}</div>
                      <button
                        className="buy-again-button button-primary"
                        onClick={() => handleBuyAgain(product.id)}
                      >
                        <img className="buy-again-icon" src="/images/icons/buy-again.png" alt="Buy again" />
                        <span className="buy-again-message">Buy it again</span>
                      </button>
                    </div>,
                    <div key={`actions-${orderItem.productId}`} className="product-actions">
                      <Link
                        to={`/tracking?orderId=${order.id}&productId=${product.id}`}
                        style={{ textDecoration: 'none' }}
                      >
                        <button className="track-package-button button-secondary">Track package</button>
                      </Link>
                    </div>
                  ];
                })}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
