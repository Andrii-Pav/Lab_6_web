import React from 'react';
import styles from './Footer.module.css';

function Footer() {
    return (
        <footer className={styles.footer}>
            <div className={styles.footerContent}>
                <div>
                    <h3 className={styles.brand}>My Cars</h3>
                    <p className={styles.tagline}>© 2025 My Cars. All rights reserved.</p>
                </div>
                <div className={styles.socials}>
                    <div className={styles.socialIcon}>FB</div>
                    <div className={styles.socialIcon}>TW</div>
                    <div className={styles.socialIcon}>IN</div>
                    <div className={styles.socialIcon}>G+</div>
                </div>
            </div>
        </footer>
    );
}

export default Footer;