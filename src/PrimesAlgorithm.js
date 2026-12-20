import { isNumberPrime } from "./IsNumberPrime.js"
import { isNotNumber } from "./Utilitites.js"

/**
 * Returns the first N prime numbers.
 * @param {number} n The number of primes to return.
 * @returns {number[]} The first N prime numbers, or an empty array for invalid input.
 */
export function listOfPrimes(n) {
    if (isNotNumber(n) || n === 0) {
        return []
    }

    let primes = []
    let i = 0

    while (primes.length != n) {
        if (isNumberPrime(i)) {
            primes.push(i)
        } 

        i += 1
    }

    return primes
}

/**
 * Builds a multiplication matrix from an array of prime numbers.
 * @param {number[]} primes The prime numbers used for rows and columns.
 * @returns {number[][]} A multiplication matrix containing each pairwise product.
 */
export function generateMultiplicationTable(primes) {  
    if (!primes) {
        return []
    }

    // Multiply each prime number with the prime numbers array to produce the table 
    let multiplicationTable = []

    for (const prime of primes) {
        let row = []
        for (const num of primes) {
            row.push(num * prime)
        }
        multiplicationTable.push(row)
    }

    return multiplicationTable
}

/**
 * Prints a pipe-separated multiplication table and returns the matrix.
 * @param {number} num The number of prime values to display.
 * @returns {number[][]} The generated multiplication matrix, or an empty array.
 */
export function displayTable(num) {
    const primes = listOfPrimes(num)    
    
    if (primes.length === 0) {
        return []
    }

    console.log([" "].concat(primes.map(prime => prime.toString())).join("|"))

    const multipliedTables = generateMultiplicationTable(primes)
    
    for (let i = 0; i < multipliedTables.length; i += 1) {
        const row = [primes[i]].concat(multipliedTables[i]).join("|")
        console.log(row)
    }

    return multipliedTables
}
