import { generateMultiplicationTable } from "./PrimesAlgorithm.js"
import rl from "readline-promise"

export function isNotNumber(num) {
    const number = Number(num)

    // return (!Number.isInteger(number) || num.trim() === "" ) 
    return (!Number.isInteger(number))
}

export function readUserInput() {
    const readline = rl.default

    const readInput = readline.createInterface({
        input: process.stdin,
        output: process.stdout,
    })
    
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