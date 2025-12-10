import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { useCars } from '../context/CarContext';
import { addToCart } from '../redux/actions';
import styles from './ItemPage.module.css';

function ItemPage() {
    const { id } = useParams();
    const navigate = useNavigate();
    const { cars } = useCars();
    const dispatch = useDispatch();

    const car = cars.find(c => c.id === parseInt(id));
    const [count, setCount] = useState(1);
    const [color, setColor] = useState('Black');

    const handleAddToCart = () => {
        const itemToAdd = {
            ...car,
            quantity: parseInt(count),
            selectedColor: color
        };
        dispatch(addToCart(itemToAdd));
        alert("Added to cart!");
    };

    if (!car) return <div className={styles.container}><h2>Car not found!</h2></div>;

    return (
        <div className={styles.container}>
            <div className={styles.topSection}>
                <div className={styles.imageWrapper}>
                    <img src={car.img} alt={car.title} className={styles.image} />
                </div>
                <div className={styles.infoWrapper}>
                    <div className={styles.badges}>
                        <span className={styles.badge}>{car.category}</span>
                        <span className={`${styles.badge} ${styles.badgeAccent}`}>Premium</span>
                    </div>
                    <h1 className={styles.title}>{car.title}</h1>
                    <p className={styles.description}>{car.description}</p>

                    <div className={styles.controlsGrid}>
                        <div className={styles.controlGroup}>
                            <label className={styles.label}>Duration (Days)</label>
                            <input
                                type="number"
                                min="1"
                                value={count}
                                onChange={(e) => setCount(e.target.value)}
                                className={styles.input}
                            />
                        </div>
                        <div className={styles.controlGroup}>
                            <label className={styles.label}>Select Color</label>
                            <select
                                value={color}
                                onChange={(e) => setColor(e.target.value)}
                                className={styles.select}
                            >
                                <option value="Black">Black Obsidian</option>
                                <option value="White">Alpine White</option>
                                <option value="Blue">Deep Blue</option>
                                <option value="Red">Red Multi-Coat</option>
                            </select>
                        </div>
                    </div>
                </div>
            </div>

            <div className={styles.footerBar}>
                <div className={styles.priceBlock}>
                    <span className={styles.priceLabel}>Price:</span>
                    <span className={styles.priceValue}>${car.price}</span>
                </div>
                <div className={styles.actions}>
                    <button className={styles.backBtn} onClick={() => navigate(-1)}>Go back</button>
                    <button className={styles.cartBtn} onClick={handleAddToCart}>Add to cart</button>
                </div>
            </div>
        </div>
    );
}

export default ItemPage;