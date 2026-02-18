/// first type of the functions

function print() {
    console.log("hello world");
}

function printName(name) {
    console.log(name);
}

// function add(a, b) {
//     return a + b;
// }

const add = (a, b) => {
    return a + b;
}

function printSum() {
    // console.log(a + b);
    return "hello world";
}

// print();
// printName("John");
// console.log(add(1, 2));

const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question('What is your favorite programming language? ', (answer) => {
    console.log(`Cool! I like ${answer} too.`);
    rl.close(); // You must close the interface
});
// console.log(add(1, 2));

// console.log(printSum());
// printSum();
// printSum(1, 2);