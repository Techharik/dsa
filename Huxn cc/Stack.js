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
    findMin() {
        if (this.isEmpty()) return null;

        return Math.min(...this.stack)
    }
    size() {
        return this.stack.length
    }

}

const myStack = new ArrayStack();
// myStack.push('Hello')
myStack.push(3)
myStack.push(2)
myStack.push(1)
// myStack.pop()

console.log(myStack.findMin())
// console.log(myStack.size())
// console.log(myStack.peek());



// Linked Based Stack;

class Node {
    constructor(value) {
        this.node = value;
        this.next = null
    }
}

class LinkedListStack {
    constructor() {
        this.head = null;
        this.length = 0;
    }

    push(value) {
        const newNode = new Node(value);
        newNode.next = this.head;
        this.head = newNode;
        this.length++
        return this.length

    }

    pop() {
        if (this.isEmpty()) return null;
        let temp = this.head;
        this.head = temp.next;
        temp.next = null;
        this.length--
        return temp
    }
    peek() {
        return this.isEmpty() ? null : this.head.node;
    }
    isEmpty() {
        return this.length === 0
    }
    min() {
        if (this.isEmpty()) return null;
        let start = this.head
        let minValue = this.head.node;
        while (start) {
            if (minValue > start.node) {
                minValue = start.node
            }
            start = start.next
        }
        return minValue

    }
    size() {
        return this.length
    }
}

const myLinkedStack = new LinkedListStack();
myLinkedStack.push(9);
myLinkedStack.push(10);
myLinkedStack.push(67);
// console.log(myLinkedStack.pop())
// console.log(myLinkedStack.peek(), "---")
// console.log(myLinkedStack.min(), "---")

// console.log(myLinkedStack)