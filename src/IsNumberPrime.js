import { isNotNumber } from "./Utilitites.js"

/**
 * Determines whether a value is a prime number.
 * Invalid, negative, zero, and one values are considered not prime.
 * @param {*} n The value to check.
 * @returns {boolean} True when n is a prime number; otherwise false.
 */
export function isNumberPrime(n){
    if (isNotNumber(n)) {
        console.log("Invalid Input! Please enter a number.")
        return false
    }
    if (n < 0) {
        console.log("Invalid Input! Please enter a whole number rather than an integer.")
        return false
    }

    if (n == 0 || n == 1) {
        return false
    } else if (n == 2) {
        return true
    } else {
        // When n is greater than 3, check every possible remainder for all numbers from 1 to n inclusive
        for (let i = 1; i < n; i += 1) {
            if (n % i == 0 && i !== 1 && n !== i) {
                return false
            }
        }
        return true
    }
}