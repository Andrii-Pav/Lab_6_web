import React from 'react';
import { NavLink } from 'react-router-dom';
import styles from './Navigation.module.css';
import Input from '../ui-components/Input';

function Navigation() {
    return (
        <nav className={styles.nav}>
            <ul className={styles.navList}>
                <li>
                    <NavLink
                        to="/"
                        className={({ isActive }) => isActive ? `${styles.navLink} ${styles.active}` : styles.navLink}
                        end
                    >
                        Home
                    </NavLink>
                </li>
                <li>
                    <NavLink
                        to="/catalog"
                        className={({ isActive }) => isActive ? `${styles.navLink} ${styles.active}` : styles.navLink}
                    >
                        Catalog
                    </NavLink>
                </li>
                <li>
                    <NavLink
                        to="/cart"
                        className={({ isActive }) => isActive ? `${styles.navLink} ${styles.active}` : styles.navLink}
                    >
                        Cart
                    </NavLink>
                </li>
            </ul>
            <div className={styles.search}>
                <Input placeholder="Search..." />
            </div>
        </nav>
    );
}

export default Navigation;