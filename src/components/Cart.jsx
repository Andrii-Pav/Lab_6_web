import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { addToCart, decreaseQuantity } from '../redux/actions';
import styles from './Cart.module.css';

function Cart() {
    const cartItems = useSelector(state => state.cartItems);
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const calculateTotal = () => {
        return cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
    };

    return (
        <div className={styles.container}>
            <h1 className={styles.title}>Shopping Cart</h1>

            {cartItems.length === 0 ? (
                <div className={styles.emptyCart}>
                    <img
                        src="https://cdn-icons-png.flaticon.com/512/11329/11329060.png"
                        alt="Empty Cart"
                        className={styles.emptyCartImg}
                    />
                    <p>Your cart is currently empty.</p>
                    <button className={styles.backBtn} onClick={() => navigate('/catalog')}>
                        Start Shopping
                    </button>
                </div>
            ) : (
                <>
                    <div className={styles.cartList}>
                        {cartItems.map(item => (
                            <div key={item.id} className={styles.cartItem}>
                                <div className={styles.imageContainer}>
                                    <img src={item.img} alt={item.title} className={styles.itemImage} />
                                </div>

                                <div className={styles.itemInfo}>
                                    <h3 className={styles.itemName}>{item.title}</h3>
                                </div>

                                <div className={styles.itemActions}>
                                    <div className={styles.quantityControl}>
                                        <button
                                            className={styles.qtyBtn}
                                            onClick={() => dispatch(decreaseQuantity(item.id))}
                                        >
                                            -
                                        </button>
                                        <span className={styles.qtyValue}>{item.quantity}</span>
                                        <button
                                            className={styles.qtyBtn}
                                            onClick={() => dispatch(addToCart({ ...item, quantity: 1 }))}
                                        >
                                            +
                                        </button>
                                    </div>

                                    <div className={styles.itemPrice}>
                                        ${item.price * item.quantity}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className={styles.totalSection}>
                        <span className={styles.totalLabel}>Total amount:</span>
                        <span className={styles.totalValue}>${calculateTotal()}</span>
                    </div>

                    <div className={styles.footerButtons}>
                        <button
                            className={styles.backToCatalogBtn}
                            onClick={() => navigate('/catalog')}
                        >
                            Back to Catalog
                        </button>

                        <button
                            className={styles.checkoutBtn}
                            onClick={() => navigate('/checkout')}
                        >
                            Checkout
                        </button>
                    </div>
                </>
            )}
        </div>
    );
}

export default Cart;