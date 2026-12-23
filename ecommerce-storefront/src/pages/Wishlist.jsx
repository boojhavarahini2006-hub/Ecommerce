import { Link } from 'react-router-dom';
import { Heart } from 'lucide-react';
import { useStore } from '../store/StoreContext';
import ProductCard from '../components/ProductCard';

export default function Wishlist() {
  const { wishlist } = useStore();
  return <main className="shop-section wishlist-page"><div className="section-heading"><div><span className="eyebrow">SAVED FOR LATER</span><h1>Your <em>wishlist.</em></h1></div><p>The things that caught your eye.</p></div>
    {wishlist.length ? <div className="product-grid">{wishlist.map(product => <ProductCard key={product.id} product={product}/>)}</div> : <div className="empty-state"><Heart size={30}/><h3>Your wishlist is waiting.</h3><p>Tap the heart on anything you love to save it here.</p><Link to="/" className="primary-button">Explore collection</Link></div>}
  </main>;
}
