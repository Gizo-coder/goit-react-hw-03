import React from 'react'
import ContactItem from '../ContactItem/ContactItem.jsx'
import styles from './ContactList.module.css'

export default function ContactList({ contacts, onDelete }) {
  if (!contacts || contacts.length === 0) {
    return <p className={styles.empty}>No contacts found.</p>
  }
  return (
    <ul className={styles.list}>
      {contacts.map(c => (
        <ContactItem key={c.id} contact={c} onDelete={() => onDelete(c.id)} />
      ))}
    </ul>
  )
}
