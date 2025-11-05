import React from 'react';
import styles from './App.module.css';
import Header from './components/Header';
import Hero from './components/Hero';
import Footer from './components/Footer';
import CarList from './components/CarList';

function App() {
    return (
        <div className={styles.app}>
            <Header />
            <Hero />

            <main className={styles.mainContent}>
                <h2>Featured Cars</h2>
                <p>Check out our finest selection of vehicles.</p>

                <CarList />

                <div className={styles.viewMoreContainer}>
                    <button className={styles.viewMoreBtn}>
                        View more
                    </button>
                </div>

            </main>

            <Footer />
        </div>
    );
}

export default App;

