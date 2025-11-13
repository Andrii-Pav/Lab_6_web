import React from 'react';
import styles from './CarCard.module.css';
import Button from '../ui-components/Button';

function CarCard({ carData }) {

    return (
        <article className={styles.card}>

            <div className={styles.cardMedia}>
                <img
                    className={styles.cardImg}
                    src={carData.img}
                    alt={carData.title}
                    onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = "https://placehold.co/400x300/e8e8e8/aaa?text=Image+Error";
                    }}
                />
            </div>

            <div className={styles.cardBody}>
                <h3 className={styles.cardTitle}>{carData.title}</h3>
                <p className={styles.cardDescription}>{carData.description}</p>

                <div className={styles.cardFooter}>
                    <span className={styles.cardPrice}>Price: ${carData.price}</span>
                    <Button variant="light" fullWidth={true}>View more</Button>
                </div>
            </div>

        </article>
    );
}

export default CarCard;