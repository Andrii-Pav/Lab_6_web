import React, { useState } from 'react';
import CarCard from './CarCard';
import { useCars } from '../context/CarContext';
import styles from './Catalog.module.css';

function Catalog() {
    const { cars } = useCars();
    const [searchTerm, setSearchTerm] = useState('');
    const [category, setCategory] = useState('All');
    const [priceRange, setPriceRange] = useState('All');

    const filteredCars = cars.filter(car => {
        const matchesSearch = car.title.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesCategory = category === 'All' || car.category === category;

        let matchesPrice = true;
        if (priceRange === 'low') {
            matchesPrice = car.price < 50000;
        } else if (priceRange === 'mid') {
            matchesPrice = car.price >= 50000 && car.price <= 100000;
        } else if (priceRange === 'high') {
            matchesPrice = car.price > 100000;
        }

        return matchesSearch && matchesCategory && matchesPrice;
    });

    return (
        <div className={styles.container}>

            <div className={styles.filterBar}>
                <div className={styles.filtersGroup}>
                    <select
                        className={styles.select}
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                    >
                        <option value="All">All Categories</option>
                        <option value="Sedan">Sedan</option>
                        <option value="SUV">SUV</option>
                        <option value="Sportback">Sportback</option>
                    </select>

                    <select
                        className={styles.select}
                        value={priceRange}
                        onChange={(e) => setPriceRange(e.target.value)}
                    >
                        <option value="All">Any Price</option>
                        <option value="low">Under $50k</option>
                        <option value="mid">$50k - $100k</option>
                        <option value="high">Over $100k</option>
                    </select>

                    <input
                        type="text"
                        className={styles.input}
                        placeholder="Filter by name..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>

                <button className={styles.applyBtn}>
                    Apply
                </button>
            </div>

            <div className={styles.grid}>
                {filteredCars.map(car => (
                    <CarCard key={car.id} carData={car} />
                ))}
            </div>
        </div>
    );
}

export default Catalog;