// Doubly Linked List property ;

// same like singly Linked List Property has both next and prev


class Node {
    constructor(value) {
        this.node = value;
        this.next = null;
        this.prev = null;
    }
}

class DoublyLinkedList {
    constructor(value) {
        if (value !== undefined) {
            const newNode = new Node(value);
            this.head = newNode;
            this.tail = newNode;
            this.length = 1;
        } else {
            this.head = null;
            this.tail = null;
            this.length = 0;
        }
    }

    push(value) {
        const newNode = new Node(value);
        if (!this.head) {
            this.head = newNode;
            this.tail = newNode;
            this.length++
            return this.length
        }
        let temp = this.tail
        this.tail.next = newNode;
        this.tail = newNode;
        this.tail.prev = temp
        //    this.tail.next = newNode;
        // newNode.prev = this.tail;
        // this.tail = newNode;
        this.length++
        return this.length
    }
    pop() {
        if (this.length === 0) return null;
        let removedTail = this.tail

        if (this.length === 1) {
            this.head = null;
            this.tail = null
        } else {
            this.tail = removedTail.prev;
            this.tail.next = null
            removedTail.prev = null

        }
        this.length--
        return removedTail
    }
    unshift(value) {
        const newNode = new Node(value)
        if (this.length === 0) {
            this.head = newNode;
            this.tail = newNode
        } else {
            this.head.prev = newNode;
            newNode.next = this.head;
            this.head = newNode
        }
        newNode.prev = null;
        this.length++
        return this.length
    }
    shift() {
        if (this.length === 0) return null;
        let removedHead = this.head
        if (this.length === 1) {
            this.head = null;
            this.tail = null
        } else {
            this.head = removedHead.next
            this.head.prev = null
            removedHead.next = null
        }
        this.length--
        return this.length
    }
}

const mylist = new DoublyLinkedList('Hello');
mylist.push('bye')
mylist.push('hi')
mylist.pop()
mylist.unshift('today')
mylist.shift()
console.log(mylist)