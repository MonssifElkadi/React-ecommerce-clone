import { useState } from 'react';
import { useCart } from '../hooks/useCart';
import { formatCurrency } from '../utils/formatters';

export function ProductCard({ product }) {
  const { addItemToCart } = useCart();
  const [quantity, setQuantity] = useState('1');
  const [showAdded, setShowAdded] = useState(false);

  const handleAddToCart = () => {
    addItemToCart(product.id, quantity);
    setShowAdded(true);
    setTimeout(() => setShowAdded(false), 1000);
  };

  return (
    <div className="product-container">
      <div className="product-image-container">
        <img className="product-image" src={product.image} alt={product.name} />
      </div>

      <div className="product-name limit-text-to-2-lines">{product.name}</div>

      <div className="product-rating-container">
        <img
          className="product-rating-stars"
          src={`/images/ratings/rating-${Math.round(product.rating.stars * 10)}.png`}
          alt={`${product.rating.stars} stars`}
        />
        <div className="product-rating-count link-primary">
          {product.rating.count}
        </div>
      </div>

      <div className="product-price">${formatCurrency(product.priceCents)}</div>

      <div className="product-quantity-container">
        <select
          className="number-product"
          value={quantity}
          onChange={(e) => setQuantity(e.target.value)}
        >
          {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => (
            <option key={num} value={num}>
              {num}
            </option>
          ))}
        </select>
      </div>

      <div className="product-spacer"></div>

      <div className="added-to-cart" style={{ opacity: showAdded ? 1 : 0 }}>
        <img src="/images/icons/checkmark.png" alt="Checkmark" />
        Added
      </div>

      <button
        className="add-to-cart-button button-primary"
        onClick={handleAddToCart}
      >
        Add to Cart
      </button>
    </div>
  );
}
