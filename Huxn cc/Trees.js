// Trees -- Hierachical Data Strcuture; connected with data nodes and edges;

//        parent
//  children children
//   leaf      leaf

//full tree - each node exactly had either no children or 2 chilren;
// perfect tree - all nodes have same level of depth
//complete tree - last nodes are complete tree;

// Binary Search Tree - kind of tree used to organize data in sorted way , search add or remove items


class Node {
    constructor(value) {
        this.node = value;
        this.left = null;
        this.right = null
    }
}

class BST {
    constructor() {
        this.root = null
    }

    insert(value) {
        const newNode = new Node(value)
        if (!this.root) {
            this.root = newNode
            return this
        }

        let temp = this.root
        while (true) {
            if (newNode.node === temp.node) {
                return undefined
            }
            if (newNode.node < temp.node) {
                if (temp.left === null) {
                    temp.left = newNode;
                    return this
                } else {
                    temp = temp.left;
                }
            } else {

                if (temp.right === null) {
                    temp.right = newNode;
                    return this;
                } else {
                    temp = temp.right;
                }

            }
        }

    }

    includes(value) {

        if (!this.root) {
            return false
        }

        let temp = this.root
        while (temp) {
            if (value < temp.node) {
                temp = temp.left
            } else if (value > temp.node) {
                temp = temp.right
            } else if (value == temp.node) {
                return true
            } else {
                return false
            }
        }
        return false

    }
}

const tree = new BST();
tree.insert(5)
tree.insert(3)
tree.insert(2)
tree.insert(4)
tree.insert(6)
tree.insert(8)

console.log(tree.includes(1))
console.log(tree)