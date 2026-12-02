import { expect, it } from 'vitest';
import { validateCoursePrice } from '../src/validateCoursePrice';

it('should return true for prices greater than 0', () => {
  const isValid = validateCoursePrice(1)

  expect(isValid).toBe(true)
})


it('should throw an error for prices like 0 or lower', () => {
  expect(() => validateCoursePrice(0)).toThrow()
})
