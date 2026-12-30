export interface Message {
  readonly name: string
  readonly email: string
  readonly subject: string
  readonly body: string
}

export type MessageErrors = Partial<Record<keyof Message, string>>

export const EMPTY_MESSAGE: Message = { name: '', email: '', subject: '', body: '' }

// Some mail clients truncate mailto links beyond roughly 2,000 characters.
export const MAX_BODY_LENGTH = 1000

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function validateMessage(message: Message): MessageErrors {
  return {
    ...(!message.name.trim() && { name: 'Enter your full name.' }),
    ...(!EMAIL_PATTERN.test(message.email.trim()) && { email: 'Enter an email address, such as name@example.com.' }),
    ...(!message.subject.trim() && { subject: 'Enter a subject.' }),
    ...(!message.body.trim() && { body: 'Enter your message.' }),
  }
}

/** Builds a mailto link so that the message can be sent without a server. */
export function buildMessageLink(recipient: string, message: Message): string {
  const body = [
    `Name: ${message.name.trim()}`,
    `Email: ${message.email.trim()}`,
    '',
    message.body.trim().slice(0, MAX_BODY_LENGTH),
  ].join('\r\n')

  return `mailto:${recipient}?subject=${encodeURIComponent(message.subject.trim())}&body=${encodeURIComponent(body)}`
}
