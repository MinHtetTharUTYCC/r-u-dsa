function twoSumNums(nums: number[], target: number): number[] {
    const map = new Map<number, number>();

    for (let i = 0; i < nums.length; i++) {
        const complement = target - nums[i];

        if (map.has(complement)) {
            return [map.get(complement)!, i];
        }

        map.set(nums[i], i);
        console.log('map after iteration: ', i, map);
    }
    return [];
}

function toSumStrings(words: string[], target: string): number[] {
    const map = new Map<string, number>();

    for (let i = 0; i < words.length; i++) {
        const current = words[i];

        if (target.startsWith(current)) {
            const neededSuffix = target.slice(current.length);
            if (map.has(neededSuffix)) {
                return [i, map.get(neededSuffix)!];
            }
        }

        if (target.endsWith(current)) {
            const neededPrefix = target.slice(0, target.length - current.length);
            if (map.has(neededPrefix)) {
                return [map.get(neededPrefix)!, i];
            }
        }
        map.set(current, i);
    }
    return [];
}

console.log(twoSumNums([40, 20, 40, 50, 70], 90));
console.log(toSumStrings(['yoo', 'world', 'hello'], 'helloworld'));
