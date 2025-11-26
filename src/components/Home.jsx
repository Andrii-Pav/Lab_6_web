import React, { useState } from 'react';
import Hero from './Hero';
import CarList from './CarList';
import styles from '../App.module.css';

function Home() {
    const [showMoreText, setShowMoreText] = useState(false);

    return (
        <>
            <Hero />
            <main className={styles.mainContent}>
                <h2>Featured Cars</h2>
                <CarList limit={2} />

                <div className={styles.viewMoreContainer}>
                    <button
                        className={styles.viewMoreBtn}
                        onClick={() => setShowMoreText(!showMoreText)}
                    >
                        {showMoreText ? 'Hide Info' : 'View More Info'}
                    </button>

                    {showMoreText && (
                        <div style={{ marginTop: '24px', textAlign: 'left' }}>
                            <h3>Why You choose our company?</h3>
                            <p>We provide the best warranty and 24/7 support for all our customers,
                                ensuring that every client receives reliable protection,
                                immediate assistance, and complete peace of mind at every stage of using our products and services.</p>
                        </div>
                    )}
                </div>
            </main>
        </>
    );
}

export default Home;