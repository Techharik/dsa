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
    return -1;
}
console.log(findItem(items, 'Jam'))

// Here in the function we have 2 O(n) - the constant is always not taken into consideration .



// what is O(1) - baically the operation time static a constant one.
// what is O(n^2) - the input size increase the operation is double or squre of the inputs
// what is O(nlogn) - the input size increase  the operation increase in log argrithmatically example




