import React from 'react'
import styles from './SearchBox.module.css'

export default function SearchBox({ value, onChange }) {
  return (
    <div className={styles.wrapper}>
      <label className={styles.label}>
        Find contacts by name
        <input
          value={value}
          onChange={e => onChange(e.target.value)}
          className={styles.input}
          placeholder="Search..."
        />
      </label>
    </div>
  )
}
