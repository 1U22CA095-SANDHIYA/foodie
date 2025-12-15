import { FaStar, FaPlus } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import './FoodCard.css';

const FoodCard = ({ food }) => {
    const { addToCart } = useCart();

    return (
        <div className="food-card">
            <div className="food-img-wrapper">
                <Link to={`/food/${food.id}`}>
                    <img src={food.image} alt={food.name} className="food-img" />
                </Link>
                <div className="rating">
                    <FaStar className="star-icon" />
                    <span>{food.rating}</span>
                </div>
            </div>

            <div className="food-content">
                <div className="food-info">
                    <Link to={`/food/${food.id}`}>
                        <h3 className="food-title">{food.name}</h3>
                    </Link>
                    <span className="food-category">{food.category}</span>
                </div>

                <p className="food-desc">{food.description.substring(0, 50)}...</p>

                <div className="food-footer">
                    <span className="food-price">${food.price}</span>
                    <button className="add-btn" onClick={() => addToCart(food)}>
                        <FaPlus />
                    </button>
                </div>
            </div>
        </div>
    );
};

export default FoodCard;
