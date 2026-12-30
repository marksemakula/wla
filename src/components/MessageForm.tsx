import { useState, type ChangeEvent, type FormEvent, type ReactNode } from 'react'
import { EMAIL } from '../content/contact'
import { buildMessageLink, EMPTY_MESSAGE, MAX_BODY_LENGTH, validateMessage, type Message, type MessageErrors } from '../lib/message'

interface FieldProps {
  readonly id: keyof Message
  readonly label: string
  readonly error?: string
  readonly isWide?: boolean
  readonly children: ReactNode
}

function Field({ id, label, error, isWide = false, children }: FieldProps) {
  return (
    <div className={isWide ? 'field field-wide' : 'field'}>
      <label htmlFor={id} className="field-label">{label}</label>
      {children}
      {error && <p id={`${id}-error`} className="field-error">{error}</p>}
    </div>
  )
}

export function MessageForm() {
  const [message, setMessage] = useState<Message>(EMPTY_MESSAGE)
  const [errors, setErrors] = useState<MessageErrors>({})
  const [isPrepared, setIsPrepared] = useState(false)

  const handleChange = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = event.target
    setMessage((current) => ({ ...current, [name]: value }))
    setErrors((current) => ({ ...current, [name]: undefined }))
    setIsPrepared(false)
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const found = validateMessage(message)
    setErrors(found)
    const [firstInvalid] = Object.keys(found)
    if (firstInvalid) {
      document.getElementById(firstInvalid)?.focus()
      return
    }
    setIsPrepared(true)
    window.location.href = buildMessageLink(EMAIL, message)
  }

  const bind = (id: keyof Message) => ({
    id,
    name: id,
    value: message[id],
    onChange: handleChange,
    className: 'field-input',
    'aria-invalid': errors[id] ? true : undefined,
    'aria-describedby': errors[id] ? `${id}-error` : undefined,
  })

  return (
    <form className="message-form" noValidate onSubmit={handleSubmit}>
      <Field id="name" label="Full name" error={errors.name}>
        <input {...bind('name')} type="text" autoComplete="name" />
      </Field>
      <Field id="email" label="Email address" error={errors.email}>
        <input {...bind('email')} type="email" autoComplete="email" />
      </Field>
      <Field id="subject" label="Subject" error={errors.subject} isWide>
        <input {...bind('subject')} type="text" />
      </Field>
      <Field id="body" label="Message" error={errors.body} isWide>
        <textarea {...bind('body')} rows={6} maxLength={MAX_BODY_LENGTH} />
      </Field>
      <div className="field-wide form-actions">
        <button type="submit" className="button button-black">Prepare my message</button>
        <p className="form-note" role="status">
          {isPrepared
            ? `Your email application should now be open. If not, write to ${EMAIL}.`
            : 'This opens a completed email, ready for you to review and send.'}
        </p>
      </div>
    </form>
  )
}
