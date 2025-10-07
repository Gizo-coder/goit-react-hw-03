import React from 'react'
import { Formik, Form, Field, ErrorMessage } from 'formik'
import * as Yup from 'yup'
import { nanoid } from 'nanoid'
import styles from './ContactForm.module.css'

const validationSchema = Yup.object({
  name: Yup.string().required('Required').min(3, 'Too short').max(50, 'Too long'),
  number: Yup.string().required('Required').min(3, 'Too short').max(50, 'Too long')
})

export default function ContactForm({ onAdd }) {
  return (
    <div className={styles.box}>
      <h2>Add contact</h2>
      <Formik
        initialValues={{ name: '', number: '' }}
        validationSchema={validationSchema}
        onSubmit={(values, { resetForm, setSubmitting, setFieldError }) => {
          const newContact = { id: nanoid(), name: values.name.trim(), number: values.number.trim() }
          const ok = onAdd(newContact)
          if (!ok) {
            setFieldError('name', 'A contact with this name already exists.')
            setSubmitting(false)
            return
          }
          resetForm()
          setSubmitting(false)
        }}
      >
        {({ isSubmitting }) => (
          <Form className={styles.form}>
            <label className={styles.label}>
              Name
              <Field name="name" className={styles.input} />
              <div className={styles.error}><ErrorMessage name="name" /></div>
            </label>

            <label className={styles.label}>
              Number
              <Field name="number" className={styles.input} />
              <div className={styles.error}><ErrorMessage name="number" /></div>
            </label>

            <button type="submit" className={styles.button} disabled={isSubmitting}>
              Add contact
            </button>
          </Form>
        )}
      </Formik>
    </div>
  )
}
