import React from 'react';
import Navigation from './Navigation';
import styles from './Header.module.css';

function Header() {
    return (
        <header className={styles.header}>
            <div className={styles.container}>
                <div className={styles.brand}>
                    My Cars
                </div>
                <Navigation />
            </div>
        </header>
    );
}

export default Header;

