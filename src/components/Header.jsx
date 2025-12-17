import React from 'react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import styles from './Header.module.css';

function Header() {
    const { user, logout } = useAuth();

    return (
        <header className={styles.header}>
            <div className={styles.logo}>My Cars</div>

            <nav className={styles.nav}>
                {user ? (
                    <>
                        <NavLink to="/" className={({ isActive }) => isActive ? styles.active : undefined}>Home</NavLink>
                        <NavLink to="/catalog" className={({ isActive }) => isActive ? styles.active : undefined}>Catalog</NavLink>
                        <NavLink to="/cart" className={({ isActive }) => isActive ? styles.active : undefined}>Cart</NavLink>

                        <button onClick={logout} className={styles.logoutBtn}>
                            Sign Out ({user})
                        </button>
                    </>
                ) : (
                    <div className={styles.authLinks}>Please Login</div>
                )}
            </nav>
        </header>
    );
}

export default Header;