import React from 'react';
import styles from './ErrorMessage.module.css';

const ErrorMessage = ({ message }) => {
    return (
        <div className={styles.errorMsg}>
            {message}
        </div>
    );
};

export default ErrorMessage;