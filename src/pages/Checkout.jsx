import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useOrders } from '../context/OrderContext';
import './Checkout.css';

const Checkout = () => {
    const { cart, cartTotal, clearCart } = useCart();
    const { placeOrder } = useOrders();
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        name: '',
        address: '',
        card: '',
        expiry: '',
        cvv: ''
    });

    const [loading, setLoading] = useState(false);

    const totalAmount = cartTotal + 5; // + $5 delivery

    const handleInputChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        // Simulate payment processing
        setTimeout(() => {
            const orderDetails = {
                items: cart,
                total: totalAmount,
                customer: {
                    name: formData.name,
                    address: formData.address
                }
            };

            placeOrder(orderDetails);
            clearCart();
            setLoading(false);
            navigate('/orders');
        }, 2000);
    };

    if (cart.length === 0) {
        return <div className="container" style={{ padding: '5rem' }}><h2>Your cart is empty! Redirecting...</h2></div>;
    }

    return (
        <div className="container checkout-container">
            <div className="checkout-grid">
                {/* Form Section */}
                <div className="form-section">
                    <h2 className="section-title">Checkout</h2>
                    <form onSubmit={handleSubmit}>
                        <h3>Shipping Details</h3>
                        <div className="form-group">
                            <label>Full Name</label>
                            <input
                                type="text" name="name" required
                                placeholder="John Doe"
                                value={formData.name} onChange={handleInputChange}
                            />
                        </div>
                        <div className="form-group">
                            <label>Delivery Address</label>
                            <input
                                type="text" name="address" required
                                placeholder="123 Food Street, Yum City"
                                value={formData.address} onChange={handleInputChange}
                            />
                        </div>

                        <h3 style={{ marginTop: '2rem' }}>Payment Details 💳</h3>
                        <div className="form-group">
                            <label>Card Number</label>
                            <input
                                type="text" name="card" required
                                placeholder="XXXX-XXXX-XXXX-XXXX"
                                maxLength={19}
                                value={formData.card} onChange={handleInputChange}
                            />
                        </div>
                        <div className="form-row">
                            <div className="form-group">
                                <label>Expiry Date</label>
                                <input
                                    type="text" name="expiry" required
                                    placeholder="MM/YY"
                                    maxLength={5}
                                    value={formData.expiry} onChange={handleInputChange}
                                />
                            </div>
                            <div className="form-group">
                                <label>CVV</label>
                                <input
                                    type="text" name="cvv" required
                                    placeholder="123"
                                    maxLength={3}
                                    value={formData.cvv} onChange={handleInputChange}
                                />
                            </div>
                        </div>

                        <button type="submit" className="btn btn-primary pay-btn" disabled={loading}>
                            {loading ? 'Processing Payment...' : `Pay $${totalAmount.toFixed(2)}`}
                        </button>
                    </form>
                </div>

                {/* Summary Section */}
                <div className="summary-section">
                    <h3>Order Summary</h3>
                    <div className="summary-items">
                        {cart.map(item => (
                            <div key={item.id} className="summary-item">
                                <span>{item.quantity}x {item.name}</span>
                                <span>${(item.price * item.quantity).toFixed(2)}</span>
                            </div>
                        ))}
                    </div>
                    <div className="divider"></div>
                    <div className="summary-row">
                        <span>Subtotal</span>
                        <span>${cartTotal.toFixed(2)}</span>
                    </div>
                    <div className="summary-row">
                        <span>Delivery</span>
                        <span>$5.00</span>
                    </div>
                    <div className="summary-row total">
                        <span>Total</span>
                        <span>${totalAmount.toFixed(2)}</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Checkout;
