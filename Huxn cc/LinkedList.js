// LinkedList:
// What is a Linked List 0 on one

// Linked list a linear data structure - where each elements is called as Nodes that contains the reference of the
// next node (not a contiguous like array) ,

// example 1-->2--->3--> 4---> null
// data 1 is node and arrow let say reference for next one
// first element in the node is called head and last one is tail

// create a linkedList

class Node {
    constructor(value) {
        this.data = value,
            this.next = null
    }

}

class LinkedList {
    constructor(value) {
        this.head = new Node(value);
        this.tail = this.head;
        this.length = 1
    }

    push(value) {
        let newNode = new Node(value);

        if (!this.head) {
            this.head = newNode;
            this.tail = newNode
        }

        this.tail.next = newNode;
        this.tail = newNode;
        this.length++;

    }
    pop() {
        if (!this.head) {
            return undefined
        }



        let temp = this.head;
        let prev = this.head;

        while (temp.next) {
            prev = temp;
            temp = prev.next;
        }


        this.tail = prev;
        this.tail.next = null
        this.length--
    }

    unshift(value) {
        const newNode = new Node(value);

        if (this.length === 0) {
            this.head = null;
            this.tail = null
        }

        newNode.next = this.head;
        this.head = newNode;
        this.length++
        return this.length
    }

    shift() {
        if (this.length === 0) {
            return null
        }
        let temp = this.head
        this.head = this.head.next;
        temp.next = null
        this.length--
        return this.length
    }

    getfirst() {

        return this.head
    }
    getLast() {

        return this.tail
    }

    getValue(inp) {
        let start = this.head
        while (start) {
            if (start.data === inp) {
                return start
            }
            start = start.next
        }
    }

    getByIndex(index) {
        let count = 0;
        let temp = this.head;
        if (index < 0 || index >= this.length) {
            return null
        }

        while (temp) {
            if (index === count) {
                return temp
            }
            temp = temp.next;
            count++
        }
    }


    set(value, index) {
        let node = this.getByIndex(index);
        if (node) {
            node.data = value
            return true
        }
        return false
    }

    insert(value, index) {
        if (index < 0 || index >= this.length) {
            return null
        }

        if (index === 0) {
            this.unshift(value);
            return true
        }
        if (index === this.length) {
            this.push(value)
            return true
        }

        let Prenode = this.getByIndex(index - 1);
        let newNode = new Node(value);

        console.log(Prenode)
        newNode.next = Prenode.next
        Prenode.next = newNode
        this.length++
        return true
    }
    size() {
        return this.length
    }
    clear() {
        this.head = null;
        this.tail = null;
    }

    reverse() {
        if (this.length === 0) return null;
        if (this.length === 1) return this.length
        let temp = this.head;
        this.head = this.tail;
        this.tail = temp;
        let prev = null
        let next = temp;

        for (let i = 0; i < this.length; i++) {
            next = temp.next
            temp.next = prev;
            prev = temp;
            temp = next;
        }
        return this
    }
}

const list = new LinkedList(0);
list.push(1)
list.push(2)
list.push(3)
list.push(4)
// list.set(0,2)
// list.push('good')
// list.set('lusu', 0)
// list.insert('badu', 1)
// list.insert('madu', 1)
// list.push('bad')
// list.push('strong')

// console.log(list)
// list.pop()
// list.unshift('hari')
list.reverse()
console.log(list)
// list.shift()
// console.log(list.getfirst())
// console.log(list.getLast())
// console.log(list.getByIndex(3), "----")
// console.log(list.getValue("good"));


//reverse Linked List
