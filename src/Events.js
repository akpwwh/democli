import React from 'react';
import styles from './Events.module.css';

const Events = () => {
  const eventList = [
    {
      title: 'Battle of the Bands',
      description: 'Witness the most epic musical showdown of the year.',
    },
    {
      title: 'Tech-A-Thon',
      description: 'The brightest minds compete to solve real-world problems.',
    },
    {
      title: 'Dance Showcase',
      description: 'A mesmerizing display of talent and creativity.',
    },
  ];

  return (
    <section className={styles.events}>
      <h2 className={styles.title}>Key Events</h2>
      <div className={styles.eventList}>
        {eventList.map((event, index) => (
          <div key={index} className={styles.event}>
            <h3 className={styles.eventTitle}>{event.title}</h3>
            <p className={styles.eventDescription}>{event.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Events;
