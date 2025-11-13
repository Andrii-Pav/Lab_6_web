import React from 'react';
import Hero from '../components/Hero';
import CarList from '../components/CarList';
import Button from '../ui-components/Button';
import styles from './HomePage.module.css';

function HomePage() {
    return (
        <div className={styles.homePage}>
            <Hero />
            <h2 className={styles.featuredTitle}>Featured Cars</h2>
            <p className={styles.featuredSubtitle}>
                Check out our finest selection of vehicles.
            </p>

            <CarList limit={3} />

            <div className={styles.viewMoreContainer}>
                <Button variant="dark">View more</Button>
            </div>
        </div>
    );
}

export default HomePage;