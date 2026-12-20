import { displayTable } from "./PrimesAlgorithm.js"
import rl from "readline-promise"

/**
 * Checks whether a value represents a whole number.
 * @param {*} num The value to validate.
 * @returns {boolean} True when num is not a whole number; otherwise false.
 */
export function isNotNumber(num) {
    const number = Number(num)

    // return (!Number.isInteger(number) || num.trim() === "" ) 
    return (!Number.isInteger(number))
}

/**
 * Prompts the user for a number and displays its prime multiplication table.
 * @returns {void}
 */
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

        displayTable(num)
        readInput.close()
    })
}