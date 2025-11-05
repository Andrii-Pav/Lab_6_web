import React from 'react';
import CarCard from './CarCard';
import styles from './CarList.module.css';

const hardcodedCars = [
    {
        id: 1,
        title: 'BMW M5 G90',
        description: 'A high-performance sports sedan combining luxury, power, and cutting-edge technology for an exceptional driving experience.',
        img: 'https://placehold.co/400x300/4a4a4a/ffffff?text=BMW+M5',
    },
    {
        id: 2,
        title: 'Mercedes-Benz C-Class',
        description: 'A premium compact sedan that blends elegant design, advanced comfort features, and outstanding performance.',
        img: 'https://placehold.co/400x300/4a4a4a/ffffff?text=Mercedes+C-Class',
    },
    {
        id: 3,
        title: 'Audi RS7',
        description: 'A dynamic grand tourer offering impressive power, refined interior, and modern technologies for an ultimate driving thrill.',
        img: 'https://placehold.co/400x300/4a4a4a/ffffff?text=Audi+RS7',
    },
];



function CarList() {
    return (
        <div className={styles.carListGrid}>
            {hardcodedCars.map((car) => (
                <CarCard key={car.id} carData={car} />
            ))}
        </div>
    );
}

export default CarList;

