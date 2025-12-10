import React from 'react';
import styles from './Header.module.css';

const Header = () => {
  return (
    <header className={styles.header}>
      <h1 className={styles.title}>Synergy 2026</h1>
      <p className={styles.date}>March 15-17, 2026</p>
    </header>
  );
};

export default Header;
