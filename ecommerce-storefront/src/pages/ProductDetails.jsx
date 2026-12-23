import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Heart, ShoppingBag, Star } from 'lucide-react';
import { getProduct } from '../hooks/useProducts';
import { useStore } from '../store/StoreContext';
import Loader from '../components/Loader';

export default function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const { addToCart, toggleWishlist, isWishlisted } = useStore();
  useEffect(() => {
    let active = true;
    setLoading(true);
    getProduct(id).then(data => { if (active) setProduct(data); })
      .catch(err => { if (active) setError(err.message); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [id]);
  if (loading) return <Loader/>;
  if (error || !product) return <div className="message-panel"><h2>Product unavailable</h2><p>{error || 'This item could not be found.'}</p><Link to="/" className="primary-button">Back to shop</Link></div>;
  return <main className="detail-page">
    <Link to="/" className="back-link"><ArrowLeft size={16}/> Back to collection</Link>
    <div className="detail-layout">
      <div className="detail-image"><img src={product.image} alt={product.title}/></div>
      <div className="detail-copy"><span className="eyebrow">{product.category}</span><h1>{product.title}</h1>
        <div className="detail-rating"><Star size={17} fill="currentColor"/> {product.rating.rate} <span>({product.rating.count} reviews)</span></div>
        <div className="detail-price">${product.price.toFixed(2)}</div><p className="detail-description">{product.description}</p>
        <div className="detail-actions"><button className="primary-button" onClick={() => addToCart(product)}><ShoppingBag size={18}/> Add to bag</button><button className={`outline-icon ${isWishlisted(product.id) ? 'active' : ''}`} onClick={() => toggleWishlist(product)}><Heart size={19} fill={isWishlisted(product.id) ? 'currentColor' : 'none'}/></button></div>
        <div className="detail-perks"><span>✓ Secure checkout demo</span><span>✓ Easy browsing</span><span>✓ Carefully selected finds</span></div>
      </div>
    </div>
  </main>;
}
