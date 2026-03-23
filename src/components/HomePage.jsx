import { products } from '../data/products';
import { ProductCard } from './ProductCard';
import '../styles/shared/general.css';
import '../styles/pages/amazon.css';

export function HomePage() {
  return (
    <div className="main">
      <div className="products-grid">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
