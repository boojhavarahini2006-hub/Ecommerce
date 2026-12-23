import { Link, NavLink } from 'react-router-dom';
import { ShoppingBag, Heart, Sun, Moon, Sparkles } from 'lucide-react';
import { useStore } from '../store/StoreContext';

export default function Navbar() {
  const { cartCount, wishlist, dark, setDark } = useStore();
  return (
    <header className="site-header">
      <div className="nav-wrap">
        <Link className="brand" to="/"><span className="brand-mark"><Sparkles size={18}/></span> nova<span className="brand-dot">.</span></Link>
        <nav className="nav-links">
          <NavLink to="/" end>Discover</NavLink>
          <NavLink to="/wishlist">Wishlist <span className="nav-count">{wishlist.length}</span></NavLink>
        </nav>
        <div className="nav-actions">
          <button className="icon-button theme-toggle" onClick={() => setDark(!dark)} aria-label="Toggle theme">{dark ? <Sun size={19}/> : <Moon size={19}/>}</button>
          <Link className="cart-link" to="/cart" aria-label="Shopping cart"><ShoppingBag size={19}/><span>Bag</span><b>{cartCount}</b></Link>
        </div>
      </div>
    </header>
  );
}
