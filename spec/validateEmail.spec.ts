import { expect, it } from 'vitest';
import { validateEmail } from '../src/validateEmail';
const invalidTestSamples: string[] = [
  'invalid-email',
  '@example.com',
  'email@',
  'email@example',
  'email@example..com',
  'email@example.123',
  'email.com',
  '[EMAIL_ADDRESS]',
  ''
]
const validTestSamples: {email: string}[] = [
  {email: 'email@example.com'},
  {email: 'erick.goleiro@mail.com'}
]
it.each(invalidTestSamples)('should return false for invalid email: $0', (email) => {
  const isValid = validateEmail(email)

  expect(isValid).toBe(false)
})

it.each(validTestSamples)('should return true for valid email: $email', ({ email }) => {
  const isValid = validateEmail(email)

  expect(isValid).toBe(true)
})
