// stack ;

// stack - abstract level - LIFO

// ---------
// 1  - Last In first Out
// 2
// 3
// 4
// 1  - Fist In Last Out
// ---------;


// Array Based Stack : push , pop , peek , size , isempty;


class ArrayStack {
    constructor() {
        this.stack = [];
    }

    push(value) {
        return this.stack.push(value);
    }

    pop() {
        if (this.isEmpty()) return null;
        return this.stack.pop()
    }

    peek() {
        return this.isEmpty() ? null : this.stack[this.stack.length - 1];
    }
    isEmpty() {
        return this.stack.length === 0
    }
    size() {
        return this.stack.length
    }

}

const myStack = new ArrayStack();
myStack.push('Hello')
myStack.push('3')
myStack.push('2')
myStack.push('1')
myStack.pop()

console.log(myStack)
console.log(myStack.size())
console.log(myStack.peek())