import { useCart } from '../context/CartContext';
import { Link } from 'react-router-dom';

const Cart = () => {
    const { cart, removeFromCart, updateQuantity, cartTotal } = useCart();

    if (cart.length === 0) {
        return (
            <div className="container" style={{ textAlign: 'center', padding: '5rem 0' }}>
                <h2>Your Cart is Empty 😔</h2>
                <Link to="/" className="btn btn-primary" style={{ marginTop: '2rem' }}>
                    Start Eating
                </Link>
            </div>
        );
    }

    return (
        <div className="container" style={{ padding: '3rem 20px' }}>
            <h2 className="section-title">Your Order</h2>
            <div style={{ marginTop: '2rem', display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '3rem' }}>
                <div className="cart-items">
                    {cart.map(item => (
                        <div key={item.id} style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem', background: 'white', padding: '1rem', borderRadius: '1rem' }}>
                            <img src={item.image} alt={item.name} style={{ width: '80px', height: '80px', borderRadius: '10px', objectFit: 'cover' }} />
                            <div style={{ flex: 1 }}>
                                <h4>{item.name}</h4>
                                <p className="price">${item.price}</p>

                                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginTop: '10px' }}>
                                    <button onClick={() => updateQuantity(item.id, -1)} style={{ width: '30px', height: '30px', borderRadius: '50%', border: '1px solid #ccc' }}>-</button>
                                    <span>{item.quantity}</span>
                                    <button onClick={() => updateQuantity(item.id, 1)} style={{ width: '30px', height: '30px', borderRadius: '50%', background: 'var(--primary)', color: 'white' }}>+</button>
                                </div>
                            </div>
                            <button onClick={() => removeFromCart(item.id)} style={{ color: 'red', fontSize: '1.2rem' }}>&times;</button>
                        </div>
                    ))}
                </div>

                <div className="checkout-summary" style={{ background: 'white', padding: '2rem', borderRadius: '1rem', height: 'fit-content' }}>
                    <h3>Summary</h3>
                    <div style={{ display: 'flex', justifyContent: 'space-between', margin: '1rem 0' }}>
                        <span>Subtotal</span>
                        <span>${cartTotal.toFixed(2)}</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', margin: '1rem 0' }}>
                        <span>Delivery</span>
                        <span>$5.00</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', margin: '1rem 0', fontSize: '1.2rem', fontWeight: 'bold' }}>
                        <span>Total</span>
                        <span>${(cartTotal + 5).toFixed(2)}</span>
                    </div>
                    <Link to="/checkout" className="btn btn-primary" style={{ width: '100%', textAlign: 'center' }}>
                        Proceed to Checkout
                    </Link>
                </div>
            </div>
        </div>
    );
};
export default Cart;
