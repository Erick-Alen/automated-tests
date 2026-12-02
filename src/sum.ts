export const sum = (a: number, b: number) => {
  if ([a, b].some((n) => Number.isNaN(n))) {
    return 0
  }
  return a + b
}
