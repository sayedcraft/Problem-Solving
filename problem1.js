function isPrime(n) {
    if (n <= 1) return "Not a Prime Number";
    for (let i = 2; i <= Math.sqrt(n); i++) {
        if (n % i === 0) return "Not a Prime Number";
    }
    return "Prime Number";
}

console.log("Prime:", isPrime(30));