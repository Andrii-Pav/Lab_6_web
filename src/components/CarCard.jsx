import React from 'react';
import { Link } from 'react-router-dom';
import styles from './CarCard.module.css';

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
                        e.target.src = "https://placehold.co/400x300/ccc/000?text=Image+Error";
                    }}
                />
            </div>

            <div className={styles.cardBody}>
                <h3 className={styles.cardTitle}>{carData.title}</h3>
                <p className={styles.cardDescription}>
                    {carData.description}
                </p>

                <div className={styles.cardFooter}>
                    <span className={styles.price}>
                        Price: ${carData.price}
                    </span>

                    <Link to={`/catalog/${carData.id}`} className={styles.viewBtnLink}>
                        <div className={styles.viewBtn}>
                            View more
                        </div>
                    </Link>
                </div>
            </div>
        </article>
    );
}

export default CarCard;