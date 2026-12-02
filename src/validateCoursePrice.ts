export const validateCoursePrice = (price: number) => {
  if (price <= 0) {
    throw new Error('Invalid course price')
  }

  return true
}
