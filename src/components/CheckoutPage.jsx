import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../hooks/useCart';
import { products } from '../data/products';
import { deliveryOpt } from '../data/deliveryOptients';
import { calculateOrderTotals, formatCurrency, calculateDeliveryDate } from '../utils/formatters';
import '../styles/shared/general.css';
import '../styles/pages/checkout/checkout-header.css';
import '../styles/pages/checkout/checkout.css';

export function CheckoutPage() {
  const { cart, deleteFromCart, modifyQuantity, updateDeliveryOption, placeOrder } = useCart();
  const [updateingProductId, setUpdatingProductId] = useState(null);
  const [temporaryQuantity, setTemporaryQuantity] = useState('');
  const navigate = useNavigate();

  const handleDeleteFromCart = (productId) => {
    deleteFromCart(productId);
  };

  const handleUpdateClick = (productId, currentQuantity) => {
    setUpdatingProductId(productId);
    setTemporaryQuantity(String(currentQuantity));
  };

  const handleSaveQuantity = (productId) => {
    const newQuantity = parseInt(temporaryQuantity, 10);
    if (isNaN(newQuantity) || newQuantity < 1) {
      alert('Please enter a valid number greater than 0');
      return;
    }
    modifyQuantity(productId, newQuantity);
    setUpdatingProductId(null);
  };

  const handleDeliveryOptionChange = (productId, deliveryOptionId) => {
    updateDeliveryOption(productId, deliveryOptionId);
  };

  const handlePlaceOrder = () => {
    if (cart.length === 0) {
      alert('Your cart is empty');
      return;
    }

    const totals = calculateOrderTotals(cart, products, deliveryOpt);
    placeOrder(totals);
    navigate('/orders');
  };

  const totals = calculateOrderTotals(cart, products, deliveryOpt);

  return (
    <>
      <div className="checkout-header">
        <div className="header-content">
          <div className="checkout-header-left-section">
            <a href="/" className="return-to-home-link">
              <img className="amazon-logo" src="/images/amazon-logo.png" alt="Amazon" />
              <img className="amazon-mobile-logo" src="/images/amazon-mobile-logo.png" alt="Amazon" />
            </a>
          </div>

          <div className="checkout-header-middle-section">
            Checkout ({cart.reduce((total, item) => total + item.quantity, 0)} items)
          </div>

          <div className="checkout-header-right-section">
            ${formatCurrency(totals.orderTotalCents)}
          </div>
        </div>
      </div>

      <div className="main">
        <div className="page-title">Order Summary</div>

        <div className="checkout-grid">
          <div className="cart-item-container">
            {cart.length === 0 ? (
              <div>Your cart is empty</div>
            ) : (
              cart.map((cartItem) => {
                const product = products.find((p) => p.id === cartItem.productId);
                const deliveryOption = deliveryOpt.find((opt) => opt.id === cartItem.deliveryOptionId);

                if (!product) return null;

                return (
                  <div key={cartItem.productId} className="cart-item-container-detail">
                    <div className="cart-item-details-grid">
                      <div className="product-image-container">
                        <img className="product-image" src={product.image} alt={product.name} />
                      </div>

                      <div className="cart-item-details">
                        <div className="product-name">{product.name}</div>
                        <div className="product-price">
                          ${formatCurrency(product.priceCents)}
                        </div>
                        <div className="product-quantity">
                          Quantity: {cartItem.quantity}
                          {updateingProductId !== cartItem.productId && (
                            <>
                              <button
                                className="update-quantity-link link-primary"
                                onClick={() =>
                                  handleUpdateClick(cartItem.productId, cartItem.quantity)
                                }
                              >
                                Update
                              </button>
                              <button
                                className="delete-quantity-link link-primary"
                                onClick={() => handleDeleteFromCart(cartItem.productId)}
                              >
                                Delete
                              </button>
                            </>
                          )}
                        </div>
                        {updateingProductId === cartItem.productId && (
                          <div className="quantity-update">
                            <input
                              type="number"
                              className="update-input"
                              value={temporaryQuantity}
                              onChange={(e) => setTemporaryQuantity(e.target.value)}
                              min="1"
                            />
                            <button
                              className="save-quantity-button"
                              onClick={() => handleSaveQuantity(cartItem.productId)}
                            >
                              Save
                            </button>
                            <button
                              className="cancel-update-button"
                              onClick={() => setUpdatingProductId(null)}
                            >
                              Cancel
                            </button>
                          </div>
                        )}
                      </div>

                      <div className="delivery-options">
                        <div className="delivery-options-title">Choose a delivery option:</div>
                        {deliveryOpt.map((option) => (
                          <label key={option.id} className="delivery-option">
                            <input
                              type="radio"
                              className="delivery-option-input"
                              name={`delivery-option-${cartItem.productId}`}
                              checked={cartItem.deliveryOptionId === option.id}
                              onChange={() =>
                                handleDeliveryOptionChange(cartItem.productId, option.id)
                              }
                            />
                            <span>
                              <div className="delivery-option-date">
                                {calculateDeliveryDate(new Date().toISOString(), option)}
                              </div>
                              <div className="delivery-option-price">
                                {option.priceCent === 0
                                  ? 'FREE'
                                  : `$${formatCurrency(option.priceCent)}`}
                              </div>
                            </span>
                          </label>
                        ))}
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>

          <div className="payment-summary">
            <div className="payment-summary-title">Order summary</div>

            <div className="payment-summary-row subtotal-row">
              <div>Items (Subtotal):</div>
              <div className="payment-summary-money">
                ${formatCurrency(totals.itemsTotalCents)}
              </div>
            </div>

            <div className="payment-summary-row">
              <div>Shipping & handling:</div>
              <div className="payment-summary-money">
                ${formatCurrency(totals.shippingTotalCents)}
              </div>
            </div>

            <div className="payment-summary-row">
              <div>Total before tax:</div>
              <div className="payment-summary-money">
                ${formatCurrency(totals.totalBeforeTax)}
              </div>
            </div>

            <div className="payment-summary-row">
              <div>Estimated tax (10%):</div>
              <div className="payment-summary-money">
                ${formatCurrency(totals.taxCents)}
              </div>
            </div>

            <div className="payment-summary-row total-row">
              <div>Order total:</div>
              <div className="payment-summary-money">
                ${formatCurrency(totals.orderTotalCents)}
              </div>
            </div>

            <button
              className="place-order-button button-primary"
              onClick={handlePlaceOrder}
            >
              Place your order
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
