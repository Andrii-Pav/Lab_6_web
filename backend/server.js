const express = require('express');
const cors = require('cors');
const fs = require('fs').promises;
const path = require('path');

const app = express();
const PORT = 5000;

async function loadCars() {
    try {
        const filePath = path.join(__dirname, 'db.json');
        const rawData = await fs.readFile(filePath, 'utf8');
        const data = JSON.parse(rawData);
        return data.cars || [];
    } catch (err) {
        console.error('Помилка при читанні db.json:', err.message);
        return [];
    }
}

app.use(cors());
app.use(express.json());

app.get('/cars', async (req, res) => {
    const cars = await loadCars();
    const filters = req.query;

    if (!filters || Object.keys(filters).length === 0) {
        return res.json(cars);
    }

    const filteredCars = cars.filter(car => {
        let isValid = true;
        if (filters.category && filters.category !== 'All') {
            if (car.category !== filters.category) isValid = false;
        }
        return isValid;
    });

    res.json(filteredCars);
});

app.get('/cars/:id', async (req, res) => {
    const cars = await loadCars();
    const id = parseInt(req.params.id, 10);
    const car = cars.find(c => c.id === id);

    if (!car) {
        return res.status(404).json({ message: 'Car not found' });
    }
    res.json(car);
});

app.listen(PORT, () => {
    console.log(`СЕРВЕР (Express) ПРАЦЮЄ на порту ${PORT}`);
});