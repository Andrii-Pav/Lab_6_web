import React from 'react';
import styles from './Hero.module.css';

function Hero() {
    return (
        <section className={styles.hero}>
            <div className={styles.container}>
                <div className={styles.imageWrapper}>
                    <img
                        src="https://images.unsplash.com/photo-1494976388531-d1058494cdd8?q=80&w=1000&auto=format&fit=crop"
                        alt="Luxury Car"
                        className={styles.heroImage}
                    />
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