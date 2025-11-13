import React from 'react';
import SideBar from '../components/SideBar';
import CarList from '../components/CarList';
import styles from './CatalogPage.module.css';

function CatalogPage() {
    return (
        <div className={styles.catalogLayout}>
            <SideBar />
            <main className={styles.listContainer}>
                <CarList />
            </main>
        </div>
    );
}

export default CatalogPage;
