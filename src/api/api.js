import axios from 'axios';

const API_URL = 'http://localhost:5000';

export const fetchCars = async (filters) => {
    const params = {};
    if (filters) {
        if (filters.category && filters.category !== 'All') {
            params.category = filters.category;
        }
    }
    const response = await axios.get(`${API_URL}/cars`, { params });
    return response.data;
};

export const fetchCarById = async (id) => {
    const response = await axios.get(`${API_URL}/cars/${id}`);
    return response.data;
};