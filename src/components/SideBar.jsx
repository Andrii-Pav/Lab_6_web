import React from 'react';
import styles from './SideBar.module.css';
import Select from '../ui-components/Select';
// Button більше не потрібен, тому я його видалив

function SideBar() {
    const filterOptions = [
        { value: 'all', label: 'All Cars' },
        { value: 'sedan', label: 'Sedan' },
        { value: 'suv', label: 'SUV' },
    ];

    return (
        <aside className={styles.sidebar}>
            <h2 className={styles.title}>Manage cars</h2>

            <div className={styles.filterGroup}>
                <label className={styles.label}>Filter 1</label>
                <Select options={filterOptions} defaultValue="all" />
            </div>

            <div className={styles.filterGroup}>
                <label className={styles.label}>Filter 2</label>
                <Select options={filterOptions} defaultValue="all" />
            </div>

            <div className={styles.filterGroup}>
                <label className={styles.label}>Filter 3</label>
                <Select options={filterOptions} defaultValue="all" />
            </div>

        </aside>
    );
}

export default SideBar;