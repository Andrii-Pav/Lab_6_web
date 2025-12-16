import React from 'react';
import CarCard from './CarCard';
import styles from './CarList.module.css';
import { useCars } from '../context/CarContext';

function CarList({ limit }) {
    const { cars } = useCars();

    const displayCars = limit ? cars.slice(0, limit) : cars;

    return (
        <div className={styles.carListGrid}>
            {displayCars.map((car) => (
                <CarCard key={car.id} carData={car} />
            ))}
        </div>
    );
}

export default CarList;