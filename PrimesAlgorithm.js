import { isNumberPrime } from "./IsNumberPrime.js"
import { isNotNumber } from "./Utilitites.js"

function listOfPrimes(n) {
    let primes = []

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

    return primes
}

export function generateMultiplicationTable(num) {
    if (isNotNumber(num)) {
        return []
    }

    const primes = listOfPrimes(num)
    // console.log(primes)
    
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
