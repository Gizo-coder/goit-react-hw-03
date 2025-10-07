import React from 'react'
import styles from './ContactItem.module.css'

export default function ContactItem({ contact, onDelete }) {
  return (
    <li className={styles.item}>
      <div>
        <div className={styles.name}>{contact.name}</div>
        <div className={styles.number}>{contact.number}</div>
      </div>
      <button className={styles.btn} onClick={onDelete} aria-label={`Delete ${contact.name}`}>
        Delete
      </button>
    </li>
  )
}
