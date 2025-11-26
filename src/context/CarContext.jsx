import React, { createContext, useState, useContext } from 'react';

const CarContext = createContext();

export const useCars = () => useContext(CarContext);

export const CarProvider = ({ children }) => {
    const [cars] = useState([
        {
            id: 1,
            title: 'BMW M5 G90',
            description: 'A high-performance sports sedan combining luxury, power, and cutting-edge technology.',
            price: 120000,
            category: 'Sedan',
            img: 'https://placehold.co/400x300/4a4a4a/ffffff?text=BMW+M5',
        },
        {
            id: 2,
            title: 'Mercedes-Benz C-Class',
            description: 'A premium compact sedan that blends elegant design and advanced comfort.',
            price: 60000,
            category: 'Sedan',
            img: 'https://placehold.co/400x300/4a4a4a/ffffff?text=Mercedes+C-Class',
        },
        {
            id: 3,
            title: 'Audi RS7',
            description: 'A dynamic grand tourer offering impressive power and refined interior.',
            price: 140000,
            category: 'Sportback',
            img: 'https://placehold.co/400x300/4a4a4a/ffffff?text=Audi+RS7',
        },
        {
            id: 4,
            title: 'BMW X5',
            description: 'A luxury SUV that delivers capability and comfort in equal measure.',
            price: 85000,
            category: 'SUV',
            img: 'https://placehold.co/400x300/4a4a4a/ffffff?text=BMW+X5',
        },
    ]);

    return (
        <CarContext.Provider value={{ cars }}>
            {children}
        </CarContext.Provider>
    );
};