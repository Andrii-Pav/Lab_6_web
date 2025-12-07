import React, { createContext, useState, useContext, useEffect, useCallback } from 'react';
import { fetchCars } from '../api/api';

const CarContext = createContext();

export const useCars = () => useContext(CarContext);

export const CarProvider = ({ children }) => {
    const [cars, setCars] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const loadCars = useCallback(async (filters = {}) => {
        setLoading(true);
        try {
            const data = await fetchCars(filters);
            setCars(data);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        loadCars();
    }, [loadCars]);

    return (
        <CarContext.Provider value={{ cars, loading, error, loadCars }}>
            {children}
        </CarContext.Provider>
    );
};