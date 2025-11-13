import React from 'react';
import { Routes, Route, Outlet } from 'react-router-dom';
import styles from './App.module.css';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import CatalogPage from './pages/CatalogPage';

function App() {
    return (
        <div className={styles.appContainer}>
            <Routes>
                <Route path="/" element={<Layout />}>
                    <Route index element={<HomePage />} />
                    <Route path="catalog" element={<CatalogPage />} />
                </Route>
            </Routes>
        </div>
    );
}

function Layout() {
    return (
        <>
            <Header />
            <main className={styles.mainContent}>
                <Outlet />
            </main>
            <Footer />
        </>
    );
}

export default App;