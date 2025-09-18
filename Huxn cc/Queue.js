// Queue

// Queue - abstarct DS FIFO first in first out

// -----
// 3 - Last In Last Out
// 2
// 1
// 0 - Fisrst In Fast Out
// ----

// Array based Queue

class ArrayQueues {
    constructor() {
        this.queue = []
    }

    enqueue(value) {
        return this.queue.push(value)
    }

    dequeue() {
        if (this.isEmpty()) return null;
        return this.queue.shift()
    }
    peek() {
        if (this.isEmpty()) return null;
        return this.queue[0]
    }
    isEmpty() {
        return this.queue.length === 0
    }

    size() {
        return this.queue.length
    }
}

const queue = new ArrayQueues();
queue.enqueue(1)
queue.enqueue(2)
queue.enqueue(3)
queue.dequeue();
// console.log(queue.peek())
// console.log(queue)

class Node {
    constructor(value) {
        this.node = value;
        this.next = null
    }
}



class LinkedListQueue {
    constructor() {
        this.head = null;
        this.tail = null;
        this.length = 0
    }

    enqueue(value) {
        let newNode = new Node(value);
        if (this.isEmpty()) {
            this.head = newNode
            this.tail = newNode
            this.length++
            return this.length
        }
        this.tail.next = newNode;
        this.tail = newNode;
        this.length++
        return this.length
    }

    dequeue() {
        if (this.isEmpty()) return null;
        if (this.length === 1) {
            this.head = null;
            this.tail = null
        }
        let temp = this.head;
        this.head = this.head.next;
        temp.next = null;
        this.length--;
        return temp
    }
    peek() {
        return this.isEmpty() ? null : this.head.node
    }

    isEmpty() {
        return this.length === 0
    }

    size() {
        return this.length
    }


}

const myLinkedQueue = new LinkedListQueue();
myLinkedQueue.enqueue(0)
myLinkedQueue.enqueue(1)
myLinkedQueue.enqueue(2)
myLinkedQueue.enqueue(3)
myLinkedQueue.dequeue()
console.log(myLinkedQueue.peek())
console.log(myLinkedQueue)