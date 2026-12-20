import { generateMultiplicationTable } from "./PrimesAlgorithm"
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