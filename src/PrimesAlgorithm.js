import { isNumberPrime } from "./IsNumberPrime.js"
import { isNotNumber } from "./Utilitites.js"

export function listOfPrimes(n) {
    if (isNotNumber(n)) {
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

export function generateMultiplicationTable(primes) {
    // if (isNotNumber(num)) {
    //     return []
    // }

    // const primes = listOfPrimes(num)    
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

export function displayTable(num) {
    const primes = listOfPrimes(num)    
    
    if (!primes) {
        return []
    }

    console.log([" "].concat(primes.map(prime => prime.toString())).join("|"))

    const multipliedTables = generateMultiplicationTable(primes)
    
    for (let i = 0; i < multipliedTables.length; i += 1) {
        const row = [primes[i]].concat(multipliedTables[i]).join("|")
        console.log(row)
    }
}
