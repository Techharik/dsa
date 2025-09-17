// What is bigO(n) - bacically the number input increase the opertation time increase propstionally.
//    example fina a item in a lint based on how many ites are there the operation may increase 
//  best cases fint in first position worst is find in last position so always the worst O(n)


const items = ['bread', "milk", 'Jam'];

// find a item 

function findItem(array, item) {
    for (i = 0; i < array.length; i++) {     // n operation O(n)  what we did here is a linear search algorithm
        if (item === array[i]) {
            return [item, i]
        }
    }

    for (j = 0; j < array.length; j++) {     // n operation O(n)  what we did here is a linear search algorithm
        if (item === array[j]) {
            return [item, i]
        }
    }

    return -1;                               // n+n 2n - n remove the constant
}
console.log(findItem(items, 'Jam'))

// Here in the function we have  O(n+n) - the constant is always not taken into consideration .



// what is O(1) - baically the operation time static a constant one.

// find value in the index

// we have index find value in the index

function findValueOf(array, index) {
    return array[index]                  // always constant worst and best cases o(1)
}

console.log(findValueOf(items, 2))

// what is O(n^2) - the input size increase the operation is Quadratically  of the inputs

// example we have a box of item we need to compare them let say the sum of 2 number is 10

const numbers = [2, 3, 4, 5, 5, 7];
const target = 10
function sumOfArray(numbers, target) {
    const pairs = [];

    for (i = 0; i < numbers.length; i++) {
        for (j = i + 1; j < numbers.length; j++) {
            const result = numbers[i] + numbers[j];

            if (result === target) {                                       // here we we have a n inside a n n*n n^2
                pairs.push([numbers[i], numbers[j]])
            }
        }

    }
    return pairs;
}

console.log(sumOfArray(numbers, target))

// what is O(nlogn) - the input size increase  the operation increase in logargrithmatically ( the time taken  increase slowley) example
//? will see this Later after shorting algo



