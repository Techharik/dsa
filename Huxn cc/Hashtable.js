// Hash tabele - Key value pairs -- hash functions

class HashTable {
    constructor(size = 5) {
        this.keyMap = new Array(size)
    }

    __hashfunction(key) {

        let hashValue = 0;
        for (let char of key) {
            hashValue += char.charCodeAt(0); // sum ASCII codes
        }
        return hashValue % this.keyMap.length; // map to array index 0-4

    }

    set(key, value) {
        const index = this.__hashfunction(key);

        if (!this.keyMap[index]) this.keyMap[index] = [];

        this.keyMap[index].push([key, value])
        return this
    }
    get(key) {
        const index = this.__hashfunction(key);
        const table = this.keyMap[index];
        if (!table) return null
        for (let con of table) {
            if (con[0] === key) {
                return {
                    value: con[1],
                    hashtable: index,
                    key
                }
            }

        }
        return null
    }

    getAllValue() {
        const size = this.keyMap.length;
        let count = 0;
        let values = []
        while (count < size) {
            const table = this.keyMap[count];

            if (table) {
                for (let con of table) {
                    values.push(con[1])
                }
            }

            count++
        }
        return values
    }
    getAllKey() {
        const size = this.keyMap.length;
        let count = 0;
        let values = []
        while (count < size) {
            const table = this.keyMap[count];

            if (table) {
                for (let con of table) {
                    values.push(con[0])
                }
            }

            count++
        }
        return values
    }
}

const hashTable = new HashTable();
hashTable.set("hari", "1222234")
hashTable.set("irah", "1222734")
hashTable.set("irah", "1222734")
hashTable.set("sabari", "12222safd4334")
// hashTable.get("hari")
console.log(hashTable)
console.log(hashTable.get("sabari"))
console.log(hashTable.get("irah"))
console.log(hashTable.get("hari"))
console.log(hashTable.getAllValue())
console.log(hashTable.getAllKey())
