import { generateMultiplicationTable } from "./PrimesAlgorithm.js"
import { readInput } from "./InputReader.js"

export function isNotNumber(num) {
    const number = Number(num)

    // return (!Number.isInteger(number) || num.trim() === "" ) 
    return (!Number.isInteger(number))
}

export function readUserInput() {
    readInput.question(`Enter a number N: `, num => {

        if (isNotNumber(num)) {
            console.log("Invalid input! Please enter a whole number.")
            readInput.close()
            return
        }

        console.log(generateMultiplicationTable(num))
        readInput.close()
    })
}