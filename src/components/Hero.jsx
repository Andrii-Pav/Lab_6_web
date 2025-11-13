import React from 'react';
import styles from './Hero.module.css';

function Hero() {
    return (
        <div className={styles.hero}>
            <div className={styles.heroImage}>
            </div>
            <div className={styles.heroText}>
                <h1 className={styles.heroTitle}>
                    Discover the Best German Cars
                </h1>
                <p className={styles.heroDescription}>
                    Find your dream car from our exclusive collection.
                    We offer the best prices, premium quality,
                    and a seamless purchasing experience.
                </p>
            </div>
        </div>
    );
}

export default Hero;