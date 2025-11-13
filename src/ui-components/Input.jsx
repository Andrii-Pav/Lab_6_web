import React from 'react';
import styles from './Input.module.css';

function Input({ placeholder }) {
    return (
        <input
            type="text"
            className={styles.input}
            placeholder={placeholder}
        />
    );
}

export default Input;