import React from 'react';
import styles from './Hero.module.css';

const Hero = () => {
  return (
    <div className={styles.hero}>
      <div className={styles.heroContent}>
        <h2 className={styles.tagline}>Experience the Future of Innovation</h2>
        <button className={styles.registerButton}>Register Now</button>
      </div>
    </div>
  );
};

export default Hero;
