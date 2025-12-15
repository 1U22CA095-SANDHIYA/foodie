import { useParams } from 'react-router-dom';
import { foodItems } from '../data/foodData';
import { useCart } from '../context/CartContext';

const FoodDetails = () => {
    const { id } = useParams();
    const { addToCart } = useCart();
    const food = foodItems.find(item => item.id === parseInt(id));

    if (!food) return <div className="container">Food not found</div>;

    return (
        <div className="container" style={{ padding: '4rem 0', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'center' }}>
            <div className="img-wrapper" style={{ borderRadius: '30px', overflow: 'hidden', boxShadow: '0 20px 40px rgba(0,0,0,0.1)' }}>
                <img src={food.image} alt={food.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </div>

            <div className="details-content">
                <span style={{ color: 'var(--primary)', fontWeight: 'bold', textTransform: 'uppercase' }}>{food.category}</span>
                <h1 style={{ fontSize: '3rem', margin: '10px 0' }}>{food.name}</h1>
                <div style={{ fontSize: '2rem', fontWeight: 'bold', margin: '1rem 0' }}>${food.price}</div>
                <p style={{ color: '#666', fontSize: '1.1rem', marginBottom: '2rem' }}>{food.description}</p>

                <div style={{ marginBottom: '2rem' }}>
                    <h3>Ingredients</h3>
                    <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginTop: '10px' }}>
                        {food.ingredients.map((ing, index) => (
                            <span key={index} style={{ background: '#f0f0f0', padding: '5px 15px', borderRadius: '20px', fontSize: '0.9rem' }}>{ing}</span>
                        ))}
                    </div>
                </div>

                <button className="btn btn-primary" style={{ padding: '15px 40px', fontSize: '1.1rem' }} onClick={() => addToCart(food)}>
                    Add to Cart
                </button>
            </div>
        </div>
    );
};

export default FoodDetails;
