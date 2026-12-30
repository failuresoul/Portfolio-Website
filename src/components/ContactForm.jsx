import { useRef, useState } from 'react'
import Button from './Button'
import styles from './ContactForm.module.css'

// Netlify only finds forms in static HTML, so index.html has a hidden copy of this one.
// Keep the form name and the field names the same in both places.
const FORM_NAME = 'contact'
const TIMEOUT_MS = 15_000

const fields = [
  { name: 'name', label: 'Name', type: 'text', autoComplete: 'name', maxLength: 100, missing: 'Enter your name.' },
  { name: 'email', label: 'Email', type: 'email', autoComplete: 'email', maxLength: 200, missing: 'Enter your email address.' },
  { name: 'message', label: 'Message', multiline: true, maxLength: 5000, missing: 'Write a message.' },
]

function validate(data) {
  const errors = {}
  for (const field of fields) {
    if (!data.get(field.name).trim()) errors[field.name] = field.missing
  }
  if (!errors.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.get('email').trim())) {
    errors.email = 'Enter an email address like name@example.com.'
  }
  return errors
}

async function send(data) {
  if (import.meta.env.DEV) {
    // The dev server has no Netlify Forms, so pretend that sending worked
    await new Promise((resolve) => setTimeout(resolve, 800))
    return
  }
  const response = await fetch('/', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams(data).toString(),
    signal: AbortSignal.timeout(TIMEOUT_MS),
  })
  if (!response.ok) throw new Error(`HTTP ${response.status}`)
}

export default function ContactForm({ email }) {
  const [status, setStatus] = useState('idle') // idle | sending | sent | error
  const [errors, setErrors] = useState({})
  const formRef = useRef(null)

  const onSubmit = async (event) => {
    event.preventDefault()
    if (status === 'sending') return
    const data = new FormData(formRef.current)
    const found = validate(data)
    setErrors(found)
    const firstInvalid = fields.find((field) => found[field.name])
    if (firstInvalid) {
      setStatus('idle')
      formRef.current.elements[firstInvalid.name].focus()
      return
    }

    setStatus('sending')
    try {
      await send(data)
      formRef.current.reset()
      setStatus('sent')
    } catch {
      setStatus('error') // the fields keep their text, so nothing is lost
    }
  }

  const clearError = (name) => {
    if (errors[name]) setErrors({ ...errors, [name]: undefined })
  }

  return (
    <form
      ref={formRef}
      className={styles.form}
      name={FORM_NAME}
      method="POST"
      action="/"
      data-netlify="true"
      netlify-honeypot="bot-field"
      noValidate
      onSubmit={onSubmit}
    >
      <input type="hidden" name="form-name" value={FORM_NAME} />
      <p className={styles.trap} aria-hidden="true">
        <label>
          Leave this field empty <input name="bot-field" tabIndex={-1} autoComplete="off" />
        </label>
      </p>

      {fields.map(({ name, label, multiline, missing: _missing, ...props }) => {
        const Field = multiline ? 'textarea' : 'input'
        const error = errors[name]
        return (
          <div key={name} className={styles.field}>
            <label htmlFor={`contact-${name}`}>{label}</label>
            <Field
              id={`contact-${name}`}
              name={name}
              required
              rows={multiline ? 6 : undefined}
              aria-invalid={error ? 'true' : undefined}
              aria-describedby={error ? `contact-${name}-error` : undefined}
              onChange={() => clearError(name)}
              {...props}
            />
            {error && <p id={`contact-${name}-error`} className={styles.fieldError}>{error}</p>}
          </div>
        )
      })}

      <div className={styles.actions}>
        <Button type="submit" disabled={status === 'sending'}>
          {status === 'sending' ? 'Sending' : 'Send message'}
        </Button>
      </div>

      <div aria-live="polite">
        {status === 'sent' && <p className={styles.sent}>Thank you. Your message was sent.</p>}
        {status === 'error' && (
          <p className={styles.fieldError}>
            Your message was not sent. Please try again, or email me at <a href={`mailto:${email}`}>{email}</a>.
          </p>
        )}
      </div>
    </form>
  )
}
