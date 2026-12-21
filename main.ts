const MOD = 1_000_000_007;

let res = 1;
for (let i = 1; i <= 10; i++) {
    res = (res * i) % MOD;
    console.log(`Factorial of ${i} modulo ${MOD} is:`, res);
}

console.log(`Final result after loop:`, res);
