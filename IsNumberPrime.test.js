import { isNumberPrime } from "./IsNumberPrime.js"
import { jest } from '@jest/globals';

afterEach(() => {
    jest.restoreAllMocks();
});

test('Check if a valid whole number is prime', () => {
    expect(isNumberPrime(1)).toBe(false)
})

test('Check if an non-whole number is prime', () => {
    expect(isNumberPrime(-30)).toBe(false)
})

test('Check if an non-number is prime', () => {
    const consoleSpy = jest.spyOn(console, 'log')
    
    expect(isNumberPrime("Stella")).toBe(false)

    expect(consoleSpy).toHaveBeenCalled()
    expect(consoleSpy).toHaveBeenCalledWith("Invalid Input! Please enter a number.")
})