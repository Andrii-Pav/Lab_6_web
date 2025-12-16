import React from 'react';
import { useNavigate } from 'react-router-dom';
import styles from './Success.module.css';

function Success() {
    const navigate = useNavigate();

    return (
        <div className={styles.container}>
            <div className={styles.card}>
                <div className={styles.icon}>🎉</div>
                <h1>Success!</h1>
                <p>Your order has been successfully placed.</p>
                <button className={styles.homeBtn} onClick={() => navigate('/')}>
                    Go to Home
                </button>
            </div>
        </div>
    );
}

export default Success;