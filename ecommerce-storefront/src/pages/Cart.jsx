import { Link } from 'react-router-dom';
import { ArrowLeft, Minus, Plus, Trash2, ShoppingBag } from 'lucide-react';
import { useStore } from '../store/StoreContext';

export default function Cart() {
  const { cart, cartTotal, changeQuantity, removeFromCart } = useStore();
  return <main className="cart-page">
    <div className="cart-heading"><div><span className="eyebrow">YOUR SELECTION</span><h1>Shopping <em>bag.</em></h1></div><span>{cart.length} different items</span></div>
    {!cart.length ? <div className="empty-cart"><div className="empty-bag"><ShoppingBag size={30}/></div><h2>Your bag is taking a little break.</h2><p>Looks like you haven't added anything yet. Let's find something lovely.</p><Link to="/" className="primary-button">Continue shopping <ArrowLeft size={16}/></Link></div> :
    <div className="cart-layout"><div className="cart-items">{cart.map(item => <article className="cart-item" key={item.id}>
      <Link to={`/product/${item.id}`} className="cart-item-image"><img src={item.image} alt={item.title}/></Link>
      <div className="cart-item-info"><span className="product-category">{item.category}</span><Link to={`/product/${item.id}`} className="cart-item-title">{item.title}</Link><strong>${item.price.toFixed(2)}</strong>
        <div className="quantity-control"><button onClick={() => changeQuantity(item.id,-1)} aria-label="Decrease quantity"><Minus size={14}/></button><span>{item.quantity}</span><button onClick={() => changeQuantity(item.id,1)} aria-label="Increase quantity"><Plus size={14}/></button></div>
      </div><div className="cart-item-end"><strong>${(item.price*item.quantity).toFixed(2)}</strong><button className="remove-button" onClick={() => removeFromCart(item.id)} aria-label="Remove item"><Trash2 size={17}/></button></div>
    </article>)}</div>
    <aside className="order-summary"><span className="eyebrow">THE TOTAL</span><h2>Order summary</h2><div><span>Subtotal</span><strong>${cartTotal.toFixed(2)}</strong></div><div><span>Shipping</span><strong className="free-text">Free</strong></div><div className="summary-total"><span>Total</span><strong>${cartTotal.toFixed(2)}</strong></div><button className="primary-button checkout-button" onClick={() => alert('This is a frontend demo. Checkout is not connected to a payment gateway.')}>Continue to checkout <ShoppingBag size={17}/></button><p className="summary-note">Checkout is a demo. No payment will be collected.</p><Link to="/" className="continue-link"><ArrowLeft size={15}/> Continue shopping</Link></aside></div>}
  </main>;
}
