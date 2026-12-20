import { isNumberPrime } from "./IsNumberPrime.js"

let primes = []

function isNotNumber (n) {
    return typeof n !== "number"
}

function listOfPrimes(n) {
    if (isNotNumber(n)) {
        return []
    }

    let i = 0

    while (primes.length != n) {
        if (isNumberPrime(i)) {
            primes.push(i)
        } 

        i += 1
    }

    // return [0].concat(primes)
    return primes
    // generateMultiplicationTable(primes)
}

export function generateMultiplicationTable(num) {
    if (isNotNumber(num)) {
        return []
    }

    const primes = listOfPrimes(num)
    console.log(primes)
    
    if (!primes) {
        return []
    }

    // Mulitply the array elements and generate an array of size (N + 1) * 2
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
