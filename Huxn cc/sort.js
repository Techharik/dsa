//shorting - bubblle sort

let arr = [2, 4, 3, 6, 1]  // [1,2,3,4,6]
function BubbleSort(arr) {
    //iternation;
    for (let i = 0; i < arr.length; i++) {
        for (let n = 0; n < arr.length; n++) {
            if (arr[n] > arr[n + 1]) {
                let temp = arr[n];
                arr[n] = arr[n + 1];
                arr[n + 1] = temp
            }
        }
    }
    return arr
}

// console.log(BubbleSort(arr))


// Selection sort;
function SelectionSort(arr) {
    for (let i = 0; i < arr.length; i++) {
        let minIndex = i
        for (let j = i + 1; j < arr.length; j++) {
            if (arr[j] < arr[minIndex]) {
                minIndex = j
            }
        }

        if (i !== minIndex) {
            let temp = arr[i];
            arr[i] = arr[minIndex];
            arr[minIndex] = temp
        }

    }
    return arr
}


console.log(SelectionSort(arr))

//what is selection sort
//iteration loop 
// we have a min value as i 
// have a array loop
// if the array value is less than arr[minvalue] then min value is array value;
//once first literation complete
// if i not min value means if the minvalue is upated then swap the value index value goes to the j position and i postion comes to min



function selection(arr) {
    for (let i = 0; i < arr.length; i++) {
        let minvalue = i;
        for (let j = i + 1; j < arr.length; j++) {
            if (arr[j] < arr[minvalue]) {
                minvalue = j
            }
        }

        if (i !== minvalue) {
            let temp = arr[i];
            arr[i] = arr[minvalue];
            arr[minvalue] = temp
        }
    }
    return arr
}
console.log(selection(arr), 'jjj')


// Insertion sort.

