function pow(base: number, pw: number): number {
    let result = 1;

    for (let i = 0; i < pw; i++) {
        result *= base;
    }

    return result;
}

function swap(first: number, second: number): [number, number] {
    let temp = first;

    first = second;
    second = temp;

    return [first, second];
}

function findMax(numbers: number[]): number {
    let max = numbers[0];

    for (let i = 1; i < numbers.length; i++) {
        if (numbers[i] > max) {
            max = numbers[i];
        }
    }

    return max;
}

export { pow, swap, findMax };
