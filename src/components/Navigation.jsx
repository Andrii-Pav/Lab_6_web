import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import styles from './Navigation.module.css';

function Navigation() {
    const location = useLocation();

    return (
        <nav>
            <ul className={styles.navList}>
                <li>
                    <Link
                        to="/"
                        className={`${styles.navLink} ${location.pathname === '/' ? styles.active : ''}`}
                    >
                        Home
                    </Link>
                </li>
                <li>
                    <Link
                        to="/catalog"
                        className={`${styles.navLink} ${location.pathname === '/catalog' ? styles.active : ''}`}
                    >
                        Catalog
                    </Link>
                </li>
                <li>
                    <Link
                        to="/cart"
                        className={`${styles.navLink} ${location.pathname === '/cart' ? styles.active : ''}`}
                    >
                        Cart
                    </Link>
                </li>
            </ul>
        </nav>
    );
}

export default Navigation;