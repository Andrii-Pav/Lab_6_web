import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { CarProvider } from './context/CarContext';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './components/Home';
import Catalog from './components/Catalog';
import ItemPage from './components/ItemPage';
import styles from './App.module.css';
import Cart from './components/Cart';

function App() {
    return (
        <CarProvider>
            <Router>
                <div className={styles.app}>
                    <Header />

                    <Routes>
                        <Route path="/cart" element={<Cart />} />
                        <Route path="/" element={<Home />} />
                        <Route path="/catalog" element={<Catalog />} />
                        <Route path="/catalog/:id" element={<ItemPage />} />
                    </Routes>

                    <Footer />
                </div>
            </Router>
        </CarProvider>
    );
}

export default App;