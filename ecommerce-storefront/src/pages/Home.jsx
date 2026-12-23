import { useMemo, useState } from 'react';
import { Search, ArrowDownUp, ArrowRight, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useProducts } from '../hooks/useProducts';
import ProductCard from '../components/ProductCard';
import Loader from '../components/Loader';

export default function Home() {
  const { products, categories, loading, error } = useProducts();
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('all');
  const [sort, setSort] = useState('featured');

  const visible = useMemo(() => {
    let result = products.filter(p => p.title.toLowerCase().includes(search.toLowerCase()));
    if (category !== 'all') result = result.filter(p => p.category === category);
    if (sort === 'low') result = [...result].sort((a,b) => a.price-b.price);
    if (sort === 'high') result = [...result].sort((a,b) => b.price-a.price);
    if (sort === 'rating') result = [...result].sort((a,b) => b.rating.rate-a.rating.rate);
    return result;
  }, [products, search, category, sort]);

  return <main>
    <section className="hero">
      <div className="hero-copy">
        <span className="eyebrow"><span className="eyebrow-line"></span> THE EVERYDAY EDIT</span>
        <h1>Good things.<br/><em>Great finds.</em></h1>
        <p>Discover pieces you'll love, picked for the way you live. A little inspiration for your next favourite thing.</p>
        <a href="#shop" className="primary-button">Explore collection <ArrowRight size={17}/></a>
        <div className="hero-note"><span className="note-dot"></span> Fresh finds, all in one place</div>
      </div>
      <div className="hero-art">
        <div className="hero-circle"></div>
        <div className="hero-photo"><img src="https://images.unsplash.com/photo-1490312278390-ab64016e0aa9?auto=format&fit=crop&w=1100&q=85" alt="Minimal lifestyle collection"/></div>
        <div className="floating-card"><span>CURATED FOR YOU</span><strong>Make room<br/>for lovely.</strong><i>✳</i></div>
        <div className="hero-stamp">N<br/>O<br/>V<br/>A</div>
      </div>
    </section>

    <section className="shop-section" id="shop">
      <div className="section-heading"><div><span className="eyebrow">THE COLLECTION</span><h2>Find your <em>favourite.</em></h2></div><p>Browse the little things that make<br/>everyday feel a bit more special.</p></div>
      <div className="toolbar">
        <label className="search-box"><Search size={18}/><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search products..."/>{search && <button onClick={() => setSearch('')} aria-label="Clear search"><X size={16}/></button>}</label>
        <div className="filter-controls">
          <select value={category} onChange={e => setCategory(e.target.value)} aria-label="Filter category"><option value="all">All categories</option>{categories.map(c => <option key={c} value={c}>{c}</option>)}</select>
          <label className="sort-select"><ArrowDownUp size={16}/><select value={sort} onChange={e => setSort(e.target.value)} aria-label="Sort products"><option value="featured">Featured</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option><option value="rating">Top rated</option></select></label>
        </div>
      </div>
      {loading ? <Loader/> : error ? <div className="message-panel"><h3>We couldn't load the collection.</h3><p>{error}</p><button className="primary-button" onClick={() => window.location.reload()}>Try again</button></div> :
        <><div className="results-line"><span>{visible.length} pieces to explore</span><span>01 — {String(visible.length).padStart(2,'0')}</span></div>
        {visible.length ? <div className="product-grid">{visible.map(product => <ProductCard key={product.id} product={product}/>)}</div> : <div className="empty-state"><h3>No matches just yet.</h3><p>Try another search or category.</p><button className="text-button" onClick={() => {setSearch('');setCategory('all');}}>Clear filters</button></div>}</>}
    </section>
    <section className="bottom-banner"><div><span className="eyebrow">A GOOD PLACE TO START</span><h2>Something lovely<br/>is waiting.</h2></div><Link to="/wishlist" className="light-button">See your wishlist <ArrowRight size={16}/></Link></section>
  </main>;
}
