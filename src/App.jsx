import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Provider } from 'react-redux';
import store from './redux/store';
import { CarProvider } from './context/CarContext';
import { AuthProvider } from './context/AuthContext';

import Header from './components/Header';
import Footer from './components/Footer';
import Home from './components/Home';
import Catalog from './components/Catalog';
import ItemPage from './components/ItemPage';
import Cart from './components/Cart';
import Checkout from './components/Checkout';
import Success from './components/Success';
import Login from './components/Login';
import SignUp from './components/SignUp';
import { ProtectedRoute } from './components/ProtectedRoute';

import styles from './App.module.css';

function App() {
    return (
        <Provider store={store}>
            <CarProvider>
                <AuthProvider>
                    <Router>
                        <div className={styles.app}>
                            <Header />

                            <Routes>
                                <Route path="/login" element={<Login />} />
                                <Route path="/register" element={<SignUp />} />

                                <Route path="/" element={
                                    <ProtectedRoute><Home /></ProtectedRoute>
                                } />
                                <Route path="/catalog" element={
                                    <ProtectedRoute><Catalog /></ProtectedRoute>
                                } />
                                <Route path="/catalog/:id" element={
                                    <ProtectedRoute><ItemPage /></ProtectedRoute>
                                } />
                                <Route path="/cart" element={
                                    <ProtectedRoute><Cart /></ProtectedRoute>
                                } />
                                <Route path="/checkout" element={
                                    <ProtectedRoute><Checkout /></ProtectedRoute>
                                } />
                                <Route path="/success" element={
                                    <ProtectedRoute><Success /></ProtectedRoute>
                                } />

                                <Route path="*" element={<Navigate to="/" />} />
                            </Routes>

                            <Footer />
                        </div>
                    </Router>
                </AuthProvider>
            </CarProvider>
        </Provider>
    );
}

export default App;