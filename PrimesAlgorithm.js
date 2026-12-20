import { readInput } from "./InputReader.js"
import { isNumberPrime } from "./IsNumberPrime.js"

let primes = []

function listOfPrimes(n) {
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

function generateMultiplicationTable(num) {
    const primes = listOfPrimes(num)
    console.log(primes)
    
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


readInput.question(`Enter a number N: `, num => {
    // console.log(listOfPrimes(num))
    console.log(generateMultiplicationTable(num))
    readInput.close()
})
