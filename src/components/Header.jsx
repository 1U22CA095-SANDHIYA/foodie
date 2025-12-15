import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { FaShoppingBag, FaSearch, FaUser, FaSignOutAlt } from 'react-icons/fa';
import './Header.css';

const Header = () => {
    const { cartCount } = useCart();
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    return (
        <header className="header">
            <div className="container header-container">
                <Link to="/" className="logo">
                    Food<span>ie</span>.
                </Link>

                <div className="search-bar">
                    <FaSearch className="search-icon" />
                    <input type="text" placeholder="Search for food..." />
                </div>

                <nav className="nav-items">
                    <Link to="/" className="nav-link">Home</Link>
                    <Link to="/orders" className="nav-link">Orders</Link>

                    <div className="cart-icon-wrapper">
                        <Link to="/cart">
                            <FaShoppingBag className="icon" />
                            {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
                        </Link>
                    </div>

                    {user ? (
                        <div className="user-menu" style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                            <img src={user.avatar} alt={user.name} style={{ width: '35px', height: '35px', borderRadius: '50%' }} />
                            <span style={{ fontWeight: 600 }}>{user.name}</span>
                            <button onClick={handleLogout} className="btn-icon-only" style={{ background: 'transparent', color: 'var(--text-light)', fontSize: '1.2rem', marginLeft: '5px' }}>
                                <FaSignOutAlt />
                            </button>
                        </div>
                    ) : (
                        <Link to="/login">
                            <button className="btn btn-primary login-btn">
                                <FaUser className="btn-icon" /> Login
                            </button>
                        </Link>
                    )}
                </nav>
            </div>
        </header>
    );
};

export default Header;
