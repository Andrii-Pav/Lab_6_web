import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Provider } from 'react-redux';
import store from './redux/store';
import { CarProvider } from './context/CarContext';

import Header from './components/Header';
import Footer from './components/Footer';
import Home from './components/Home';
import Catalog from './components/Catalog';
import ItemPage from './components/ItemPage';
import Cart from './components/Cart';
import Checkout from './components/Checkout';
import Success from './components/Success';

import styles from './App.module.css';

function App() {
    return (
        <Provider store={store}>
            <CarProvider>
                <Router>
                    <div className={styles.app}>
                        <Header />

                        <Routes>
                            <Route path="/" element={<Home />} />
                            <Route path="/catalog" element={<Catalog />} />
                            <Route path="/catalog/:id" element={<ItemPage />} />
                            <Route path="/cart" element={<Cart />} />
                            <Route path="/checkout" element={<Checkout />} />
                            <Route path="/success" element={<Success />} />
                        </Routes>

                        <Footer />
                    </div>
                </Router>
            </CarProvider>
        </Provider>
    );
}

export default App;