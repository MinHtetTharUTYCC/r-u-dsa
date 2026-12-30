import { findMax, pow, swap } from './lol';

describe('pow', () => {
    it('raises a base to a non-negative integer power', () => {
        expect(pow(2, 3)).toBe(8);
        expect(pow(-2, 3)).toBe(-8);
    });

    it('returns 1 for a power of zero', () => {
        expect(pow(10, 0)).toBe(1);
    });
});

describe('swap', () => {
    it('returns the two numbers in reverse order', () => {
        expect(swap(3, 7)).toEqual([7, 3]);
    });

    it('also handles equal and negative numbers', () => {
        expect(swap(-4, -4)).toEqual([-4, -4]);
        expect(swap(-2, 5)).toEqual([5, -2]);
    });
});

describe('findMax', () => {
    it('returns the largest number in an unsorted array', () => {
        expect(findMax([3, 9, 1, 7])).toBe(9);
    });

    it('handles negative numbers and a single-item array', () => {
        expect(findMax([-8, -3, -12])).toBe(-3);
        expect(findMax([4])).toBe(4);
    });
});
