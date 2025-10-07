import React, { useEffect, useState } from 'react'
import ContactForm from './components/ContactForm/ContactForm.jsx'
import SearchBox from './components/SearchBox/SearchBox.jsx'
import ContactList from './components/ContactList/ContactList.jsx'
import styles from './App.module.css'

const STORAGE_KEY = 'phonebook_contacts_v1'

const initialContacts = [
  { id: 'id-1', name: 'Rosie Simpson', number: '459-12-56' },
  { id: 'id-2', name: 'Hermione Kline', number: '443-89-12' },
  { id: 'id-3', name: 'Eden Clements', number: '645-17-79' },
  { id: 'id-4', name: 'Annie Copeland', number: '227-91-26' }
]

export default function App() {
  const [contacts, setContacts] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      return raw ? JSON.parse(raw) : initialContacts
    } catch {
      return initialContacts
    }
  })
  const [filter, setFilter] = useState('')

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(contacts))
    } catch (e) {}
  }, [contacts])

  const addContact = contact => {
    const exists = contacts.some(
      c => c.name.toLowerCase() === contact.name.toLowerCase()
    )
    if (exists) {
      return false
    }
    setContacts(prev => [contact, ...prev])
    return true
  }

  const removeContact = id => {
    setContacts(prev => prev.filter(c => c.id !== id))
  }

  const handleFilterChange = value => {
    setFilter(value)
  }

  const normalizedFilter = filter.trim().toLowerCase()
  const visibleContacts = contacts.filter(c =>
    c.name.toLowerCase().includes(normalizedFilter)
  )

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Phonebook</h1>
      <ContactForm onAdd={addContact} />
      <SearchBox value={filter} onChange={handleFilterChange} />
      <ContactList contacts={visibleContacts} onDelete={removeContact} />
    </div>
  )
}
