import { useState } from 'react';
import FoodCard from '../components/FoodCard';
import { foodItems, categories } from '../data/foodData';
import './Home.css';

const Home = () => {
    const [activeCategory, setActiveCategory] = useState('All');

    const filteredFood = activeCategory === 'All'
        ? foodItems
        : foodItems.filter(item => item.category === activeCategory);

    return (
        <div className="home-page">
            {/* Hero Section */}
            <section className="hero">
                <div className="container hero-container">
                    <div className="hero-content">
                        <h1>Fastest <br /><span>Delivery</span> & <br />Easy <span>Pickup</span></h1>
                        <p>Best cooks and best delivery guys all at your service. Hot tasty food will reach you in 20mins.</p>
                        <button className="btn btn-primary">Discover Menu</button>
                    </div>
                    <div className="hero-image">
                        <img src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80" alt="Hero Food" className="hero-img-main" />
                    </div>
                </div>
            </section>

            {/* Category Filter */}
            <section className="container categories-section">
                <div className="categories-wrapper">
                    <div
                        className={`category-item ${activeCategory === 'All' ? 'active' : ''}`}
                        onClick={() => setActiveCategory('All')}
                    >
                        <div className="cat-icon">🍽️</div>
                        <span>All</span>
                    </div>
                    {categories.map(cat => (
                        <div
                            key={cat.id}
                            className={`category-item ${activeCategory === cat.name ? 'active' : ''}`}
                            onClick={() => setActiveCategory(cat.name)}
                        >
                            <div className="cat-icon">{cat.icon}</div>
                            <span>{cat.name}</span>
                        </div>
                    ))}
                </div>
            </section>

            {/* Food Grid */}
            <section className="container food-section">
                <h2 className="section-title">Popular Dishes</h2>
                <div className="food-grid">
                    {filteredFood.map(item => (
                        <FoodCard key={item.id} food={item} />
                    ))}
                </div>
            </section>
        </div>
    );
};

export default Home;
