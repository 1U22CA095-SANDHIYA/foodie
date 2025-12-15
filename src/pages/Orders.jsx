import { Link } from 'react-router-dom';
import { useOrders } from '../context/OrderContext';
import { FaCheckCircle, FaClock } from 'react-icons/fa';

const Orders = () => {
    const { orders } = useOrders();

    if (orders.length === 0) {
        return (
            <div className="container" style={{ textAlign: 'center', padding: '5rem 0' }}>
                <h2>No orders yet 🥡</h2>
                <p style={{ color: '#666', margin: '1rem 0' }}>Looks like you haven't ordered anything yet.</p>
                <Link to="/" className="btn btn-primary">Start Ordering</Link>
            </div>
        );
    }

    return (
        <div className="container" style={{ padding: '3rem 20px' }}>
            <h2 className="section-title">Your Orders</h2>

            <div className="orders-list">
                {orders.map(order => (
                    <div key={order.id} style={{
                        background: 'white',
                        padding: '1.5rem',
                        borderRadius: '16px',
                        marginBottom: '1.5rem',
                        boxShadow: '0 4px 10px rgba(0,0,0,0.05)',
                        border: '1px solid #eee'
                    }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid #eee', paddingBottom: '1rem', marginBottom: '1rem', flexWrap: 'wrap', gap: '10px' }}>
                            <div>
                                <h3 style={{ margin: 0, color: 'var(--primary)' }}>{order.id}</h3>
                                <span style={{ fontSize: '0.9rem', color: '#888' }}>{order.date}</span>
                            </div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '5px', background: '#e6fffa', color: '#00b894', padding: '5px 12px', borderRadius: '20px', fontSize: '0.9rem', fontWeight: 'bold' }}>
                                <FaCheckCircle /> {order.status}
                            </div>
                        </div>

                        <div style={{ marginBottom: '1rem' }}>
                            {order.items.map((item, idx) => (
                                <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', fontSize: '0.95rem' }}>
                                    <span>{item.quantity} x {item.name}</span>
                                    <span>${(item.price * item.quantity).toFixed(2)}</span>
                                </div>
                            ))}
                        </div>

                        <div style={{ display: 'flex', justifyContent: 'flex-end', paddingTop: '1rem', borderTop: '1px solid #eee' }}>
                            <div style={{ textAlign: 'right' }}>
                                <span style={{ display: 'block', fontSize: '0.9rem', color: '#666' }}>Total Amount</span>
                                <span style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>${order.total.toFixed(2)}</span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Orders;
