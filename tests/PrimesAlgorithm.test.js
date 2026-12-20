import { listOfPrimes, generateMultiplicationTable, displayTable } from "../src/PrimesAlgorithm.js"
import { jest } from "@jest/globals"

/** Restores Jest spies after each prime algorithm test. */
afterEach(() => {
    jest.restoreAllMocks()
})

test('Returns empty array when the input N is not a number', () => {
    expect(listOfPrimes("a")).toEqual([])
})

test('A valid input N produces the correct array size, N = 1', () => {
    expect(listOfPrimes(1)).toEqual([2])
})

test('A valid input N produces the correct array size, N = 3', () => {
    expect(listOfPrimes(3)).toEqual([2, 3, 5])
})

test('A valid input array of N elements produces the correct multiplied output', () => {
    expect(generateMultiplicationTable([2])).toEqual([[4]])
})

test('Returns multiplication matrix for first 3 primes', () => {
    expect(generateMultiplicationTable([2,3,5])).toEqual([
        [4, 6, 10],
        [6, 9, 15],
        [10, 15, 25]
    ])
})

test('Check if large valid input N of 100 produces an array of size 100', () => {
    const result = listOfPrimes(100)
    expect(result).toHaveLength(100)
})

test('Check if large valid input N of 100 produces the correct array', () => {
    const primes = listOfPrimes(100)
    expect(primes).toHaveLength(100)

    const multiplicationTable = generateMultiplicationTable(primes)

    expect(multiplicationTable).toHaveLength(100)
    expect(primes[0]).toBe(2)
    expect(primes[99]).toBe(541)
    expect(multiplicationTable[0][0]).toBe(4)
    expect(multiplicationTable[0][99]).toBe(1082)
    expect(multiplicationTable[99][99]).toBe(292681)

    multiplicationTable.forEach((row, rowIndex) => {
        expect(row).toHaveLength(100)
        row.forEach((value, columnIndex) => {
            expect(value).toBe(primes[rowIndex] * primes[columnIndex])
        })
    })
})

test('displayTable returns an empty array for invalid input', () => {
    const consoleSpy = jest.spyOn(console, "log")

    expect(displayTable("a")).toEqual([])
    expect(consoleSpy).not.toHaveBeenCalled()
})

test('displayTable returns an empty array when N is zero', () => {
    const consoleSpy = jest.spyOn(console, "log")

    expect(displayTable(0)).toEqual([])
    expect(consoleSpy).not.toHaveBeenCalled()
})

test('displayTable prints the formatted multiplication table', () => {
    const consoleSpy = jest.spyOn(console, "log")

    expect(displayTable(3)).toEqual([
        [4, 6, 10],
        [6, 9, 15],
        [10, 15, 25]
    ])
    
    expect(consoleSpy.mock.calls).toEqual([
        [" |2|3|5"],
        ["2|4|6|10"],
        ["3|6|9|15"],
        ["5|10|15|25"]
    ])
})

