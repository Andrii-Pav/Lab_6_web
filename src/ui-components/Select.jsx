import React from 'react';
import styles from './Select.module.css';

function Select({ options = [], defaultValue, id }) {
    return (
        <select id={id} className={styles.select} defaultValue={defaultValue}>
            {options.map((opt) => (
                <option key={opt.value} value={opt.value}>
                    {opt.label}
                </option>
            ))}
        </select>
    );
}

export default Select;