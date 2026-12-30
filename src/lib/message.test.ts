import { describe, expect, test } from 'vitest'
import { buildMessageLink, EMPTY_MESSAGE, MAX_BODY_LENGTH, validateMessage, type Message } from './message'

const complete: Message = { name: 'Amina Okello', email: 'amina@example.com', subject: 'Partnership & training', body: 'We would like to meet.' }

describe('validateMessage', () => {
  test('reports every field when the form is empty', () => {
    expect(Object.keys(validateMessage(EMPTY_MESSAGE))).toEqual(['name', 'email', 'subject', 'body'])
  })

  test('accepts a complete message', () => {
    expect(validateMessage(complete)).toEqual({})
  })

  test.each(['amina', 'amina@', 'amina@example', 'a b@example.com'])('rejects the malformed address %s', (email) => {
    expect(validateMessage({ ...complete, email })).toHaveProperty('email')
  })
})

describe('buildMessageLink', () => {
  test('encodes user text so that it cannot add mail headers', () => {
    const link = buildMessageLink('info@example.com', { ...complete, subject: 'X&bcc=evil@example.com' })
    const query = new URLSearchParams(link.split('?')[1])
    expect([...query.keys()]).toEqual(['subject', 'body'])
    expect(query.get('subject')).toBe('X&bcc=evil@example.com')
  })

  test('limits the message length', () => {
    const link = buildMessageLink('info@example.com', { ...complete, body: 'z'.repeat(5000) })
    expect(link.match(/z/g)).toHaveLength(MAX_BODY_LENGTH)
  })
})
