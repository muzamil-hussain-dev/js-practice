class Stack {

    #name;
    #age;

    constructor() {
    }

    getName() {
        return this.#name;
    }

    getAge() {
        return this.#age;
    }

    setName(name) {
        this.#name = name;
    }

    setAge(age) {
        this.#age = age;
    }

}


const stack = new Stack();
const stack2 = new Stack();

stack.setName("Ahmed");
stack.setAge(25);

stack2.setName("Ali");
stack2.setAge(22);

console.log(stack.getName());
console.log(stack.getAge());
console.log(stack2.getName());
console.log(stack2.getAge());
