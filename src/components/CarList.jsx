import React from 'react';
import CarCard from './CarCard';
import styles from './CarList.module.css';

const hardcodedCars = [
    {
        id: 1,
        title: 'BMW 3 Series (G20)',
        description: 'A sporty and balanced premium sedan that delivers sharp handling and modern tech.',
        img: 'https://placehold.co/400x300/e8e8e8/aaa?text=Item+1',
        price: 36000
    },
    {
        id: 2,
        title: 'Mercedes-Benz A-Class (W177)',
        description: 'A compact luxury car with a high-tech interior and excellent comfort.',
        img: 'https://placehold.co/400x300/e8e8e8/aaa?text=Item+2',
        price: 30000
    },
    {
        id: 3,
        title: 'Audi Q5',
        description: 'A popular mid-size SUV with strong performance and great interior quality.',
        img: 'https://placehold.co/400x300/e8e8e8/aaa?text=Item+3',
        price: 45000
    },
    {
        id: 4,
        title: 'Porsche 911',
        description: 'An iconic sports car known for precision, power and timeless design.',
        img: 'https://placehold.co/400x300/e8e8e8/aaa?text=Item+4',
        price: 150000
    },
    {
        id: 5,
        title: 'Volkswagen Arteon',
        description: 'A stylish fastback with a premium feel and practical interior space.',
        img: 'https://placehold.co/400x300/e8e8e8/aaa?text=Item+5',
        price: 2415
    },
    {
        id: 6,
        title: 'BMW Z4 (G29)',
        description: 'A driver-focused roadster with rear-wheel drive and excellent open-top dynamics.',
        img: 'https://placehold.co/400x300/e8e8e8/aaa?text=Item+6',
        price: 50000
    },
];


function CarList({ limit }) {

    const carsToDisplay = limit ? hardcodedCars.slice(0, limit) : hardcodedCars;

    return (
        <div className={styles.carListGrid}>
            {carsToDisplay.map((car) => (
                <CarCard key={car.id} carData={car} />
            ))}
        </div>
    );
}

export default CarList;