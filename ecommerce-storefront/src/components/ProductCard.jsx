import { Link } from 'react-router-dom';
import { Heart, Star, Plus } from 'lucide-react';
import { useStore } from '../store/StoreContext';

export default function ProductCard({ product }) {
  const { addToCart, toggleWishlist, isWishlisted } = useStore();
  return (
    <article className="product-card">
      <div className="product-image-wrap">
        <Link to={`/product/${product.id}`} className="product-image-link">
          <img src={product.image} alt={product.title} loading="lazy"/>
        </Link>
        <button className={`wish-button ${isWishlisted(product.id) ? 'active' : ''}`} onClick={() => toggleWishlist(product)} aria-label="Toggle wishlist">
          <Heart size={17} fill={isWishlisted(product.id) ? 'currentColor' : 'none'}/>
        </button>
      </div>
      <div className="product-info">
        <p className="product-category">{product.category}</p>
        <Link to={`/product/${product.id}`} className="product-title">{product.title}</Link>
        <div className="product-bottom">
          <div><strong>${product.price.toFixed(2)}</strong><span className="rating"><Star size={13} fill="currentColor"/> {product.rating?.rate ?? '—'}</span></div>
          <button className="add-button" onClick={() => addToCart(product)} aria-label="Add to cart"><Plus size={17}/></button>
        </div>
      </div>
    </article>
  );
}
