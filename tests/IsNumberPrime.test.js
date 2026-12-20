import { isNumberPrime } from "../src/IsNumberPrime.js"
import { jest } from '@jest/globals';

/** Restores console spies after each prime validation test. */
afterEach(() => {
    jest.restoreAllMocks();
})

test('Check if a valid whole number is prime', () => {
    expect(isNumberPrime(79)).toBe(true)
})

test('Check if an non-whole number is prime', () => {
    expect(isNumberPrime(-30)).toBe(false)
})

test('Check if an invalid input like a letter is prime', () => {
    const consoleSpy = jest.spyOn(console, 'log')

    expect(isNumberPrime("Stella")).toBe(false)

    expect(consoleSpy).toHaveBeenCalled()
    expect(consoleSpy).toHaveBeenCalledWith("Invalid Input! Please enter a number.")
})

test('Check if a large input is prime' , () => {
    expect(isNumberPrime(1093575670)).toBe(false)
})