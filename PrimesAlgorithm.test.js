import { generateMultiplicationTable } from "./PrimesAlgorithm.js"
import { jest } from '@jest/globals';

afterEach(() => {
    jest.restoreAllMocks();
});

test('Check if the input N is a valid number', () => {
    expect(generateMultiplicationTable("a")).toEqual([])
})

test('Check if the valid input N produces the correct answer', () => {
    expect(generateMultiplicationTable(1)).toEqual([[4]])
})

test('Returns multiplication matrix for first 3 primes', () => {
    expect(generateMultiplicationTable(3)).toEqual([
        [4, 6, 10],
        [6, 9, 15],
        [10, 15, 25]
    ])
})

test('Check if large valid input N of 100 produces the correct answer', () => {
    const result = generateMultiplicationTable(100)

    expect(result).toHaveLength(100)
    
    result.forEach(row => {
        expect(row).toHaveLength(100);
    })
})