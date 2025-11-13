import React from 'react';
import styles from './Button.module.css';

function Button({ children, variant = 'light', fullWidth = false }) {

    const buttonClass = variant === 'dark' ? styles.btnDark : styles.btnLight;

    const widthClass = fullWidth ? styles.fullWidth : '';

    return (
        <button className={`${styles.btn} ${buttonClass} ${widthClass}`}>
            {children}
        </button>
    );
}

export default Button;