import React from 'react';
import styles from './Hero.module.css';

function Hero() {
    return (
        <section className={styles.hero}>
            <div className={styles.container}>
                <div className={styles.imagePlaceholder}>
                </div>
                <div className={styles.content}>
                    <h1 className={styles.heading}>Welcome to My Cars</h1>
                    <p className={styles.text}>
                        Find the car of your dreams in our exclusive collection.
                        We offer the best models, great prices, and premium service.
                    </p>
                </div>
            </div>
        </section>
    );
}

export default Hero;

