import { isNumberPrime } from "./IsNumberPrime"

test('Check if a valid whole number is prime', () => {
    expect(isNumberPrime(1)).toBe(false)
})

test('Check if an non-whole number is prime', () => {
    expect(isNumberPrime(-30)).toBe(false)
})