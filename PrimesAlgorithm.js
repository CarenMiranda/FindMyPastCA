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

    return primes
}

readInput.question(`Enter a number N: `, num => {
    console.log(listOfPrimes(num))
    readInput.close()
})
