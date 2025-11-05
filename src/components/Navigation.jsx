import React from 'react';
import styles from './Navigation.module.css';

function Navigation() {
    return (
        <nav>
            <ul className={styles.navList}>
                <li>
                    <a href="#" className={`${styles.navLink} ${styles.active}`}>
                        Home
                    </a>
                </li>
                <li>
                    <a href="#" className={styles.navLink}>
                        Catalog
                    </a>
                </li>
                <li>
                    <a href="#" className={styles.navLink}>
                        Cart
                    </a>
                </li>
            </ul>
        </nav>
    );
}

export default Navigation;

