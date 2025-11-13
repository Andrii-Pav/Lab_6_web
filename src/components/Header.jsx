import React from 'react';
import Navigation from './Navigation';
import styles from './Header.module.css';
import { Link } from 'react-router-dom';

function Header() {
    return (
        <header className={styles.header}>
            <div className={styles.container}>
                <Link to="/" className={styles.brand}>
                    My Cars
                </Link>
                <Navigation />
            </div>
        </header>
    );
}

export default Header;