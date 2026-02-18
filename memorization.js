// Memorization (Performance optimization technique)

function memoize(fn) {
    const cache = {};

    return async function (n) {
        if (cache[n]) {
            console.log("Fetching from cache...");
            return cache[n];
        }

        console.log("Calculating...");
        return new Promise((resolve) => {
            setTimeout(() => {
                const result = fn(n);
                cache[n] = result;
                resolve(result);
            }, 5000);
        });
    }
}

const square = (n) => n * n;

const memorizeSquare = memoize(square);

(async () => {
    console.log(await memorizeSquare(2)); // Takes 5s, prints 4
    console.log(await memorizeSquare(2)); // Instant, prints 4 (from cache)
    console.log(await memorizeSquare(5));
    console.log(await memorizeSquare(8));
    console.log(await memorizeSquare(5));
    console.log(await memorizeSquare(2)); // Instant, prints 4 (from cache)
    console.log(await memorizeSquare(9));
})();