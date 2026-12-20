import { generateMultiplicationTable } from "./PrimesAlgorithm.js"
import { readInput } from "./InputReader.js"

readInput.question(`Enter a number N: `, num => {
    // console.log(listOfPrimes(num))
    console.log(generateMultiplicationTable(num))
    readInput.close()
})