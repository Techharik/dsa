// create own custom arrays ; using js 


class MyAraay {
    constructor() {
        this.length = 0;
        this.data = {}
    }

    //get 
    get(index) {

        return this.data[index]
    }

    //add at the end of the array

    push(value) {
        const pos = parseInt(this.length);    //O(1)
        this.data[pos] = value;
        this.length++;
        return this.length
    }

    //remove at the end of the array
    pop() {
        const lastIndex = this.length - 1;     //O(1)
        delete this.data[lastIndex]
        this.length--;
        return this.length
    }
    //add at the top of the array
    unshift(value) {
        //first add the 0 in temp
        let temp = this.data[0];
        //change the data in array
        this.data[0] = value;

        for (let i = 1; i <= this.length; i++) {
            // console.log(i)
            let nextTemp = this.data[i];
            this.data[i] = temp;
            temp = nextTemp;
        }

        this.length++;
        return this.length



    }

    shift() {
        for (let i = 0; i < this.length - 1; i++) {
            this.data[i] = this.data[i + 1];
        }
        delete this.data[this.length - 1]
        this.length--;
        return this.length
    }

    deleteIndex(index) {
        if (index === this.length - 1) {
            console.log('---pop')

            this.pop()

        }
        if (index === 0) {
            console.log('---shift')
            this.shift()

        }
        if (index !== 0 & index !== this.length - 1) {
            console.log('---index')

            for (let i = index; i < this.length; i++) {
                if (i === index) {
                    delete this.data[i];
                }
                this.data[i] = this.data[i + 1];

            };
            delete this.data[this.length - 1];
            this.length--;
            return this.length
        }
        return null
    }
}
const numbers = new MyAraay();
numbers.push('Hari');
numbers.unshift('Prasath');
numbers.unshift('Prasath');
numbers.unshift('Hari');
numbers.unshift('Prasath');
// numbers.push('Hari');
// numbers.shift()
// numbers.deleteIndex(4)
numbers.deleteIndex(1)
console.log(numbers)
