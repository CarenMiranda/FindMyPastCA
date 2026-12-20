import { generateMultiplicationTable } from "./PrimesAlgorithm.js"
import { readInput } from "./InputReader.js"

readInput.question(`Enter a number N: `, num => {
    const number = Number(num)

    if (num.trim() === "" || !Number.isInteger(number)) {
        console.log("Invalid input! Please enter a whole number.")
        readInput.close()
        return
    }

    console.log(generateMultiplicationTable(num))
    readInput.close()
})