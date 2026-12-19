import rl from "readline-promise"
const readline = rl.default

export const readInput = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
})