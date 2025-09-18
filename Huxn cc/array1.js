// string  problems;

// reverse a string ;

let str = "Hello";
let reverseString = ''

for (let i = str.length - 1; i >= 0; i--) {
    console.log(str[i])
    reverseString += str[i]
};
console.log(reverseString)

// 

console.log(str.split("").reverse().join(""))


//Find a Palindrome ;

// amma - amma;

function findPalidrome(str) {
    const reverseString = str.toLowerCase().split("").reverse().join("");

    return str.toLowerCase() === reverseString

};

console.log(findPalidrome("appa"))

// reverse a int
// 123 - 321
function reverseInt(int) {
    let revInt = 0;
    let num = Math.abs(int);

    while (num > 0) {
        const digit = num % 10;
        revInt = revInt * 10 + digit;
        num = Math.floor(num / 10)
    }

    return int < 0 ? -revInt : revInt
}
console.log(reverseInt(676799992431))


// Capitalize the first sentance:

function WordCapitalize(str) {
    const firstLetter = str[0].toUpperCase();
    const removeFirst = firstLetter + str.slice(1);
    return removeFirst
}
function SentanceCapitalize(str) {
    const firstLetter = str.split(" ").map((word) => word[0].toUpperCase() + word.slice(1));
    return firstLetter

}

console.log(WordCapitalize('hari'))
console.log(WordCapitalize('hari Prasath i was a good character'));


function fizzbuzz(int) {
    if (int % 5 === 0 && int % 3 === 0) {
        return "FizzBuzz"
    } else if (int % 5 === 0) {
        return "Buzz"
    } else if (int % 3 === 0) {
        return "Fizz"
    } else {
        return int
    }
};

console.log(fizzbuzz(7));

// find a max profit in a array
const profitss = [13, 2, 3, 6, 7, 12]
// max -  1 ,12 - 11profit


//O(n) - brut force algo
function maxProfit(arr) {
    let leastBuy = [];
    let maxProfit = 0;
    for (let i = 0; i < arr.length; i++) {

        for (j = i + 1; j < arr.length; j++) {      //O(n2)

            let profit = arr[j] - arr[i]
            if (profit > maxProfit) {
                maxProfit = profit
                bestPair = [arr[i], arr[j]];
            }
        }
    }
    return [leastBuy, maxProfit]
}
console.log(maxProfit(profitss));


//Greedy single-pass algo
// [2,4,5,67,2]
function findMaxProfits(arr) {
    let minPrice = arr[0];
    let maxProfit = 0;
    let bestPair = [arr[0], arr[1]]

    for (let i = 1; i < arr.length; i++) {
        if (arr[i] - minPrice > maxProfit) {
            maxProfit = arr[i] - minPrice;
            bestPair = [minPrice, arr[i]]
        }

        if (arr[i] < minPrice) {
            minPrice = arr[i]
        }

    }
    return [bestPair, maxProfit]
};
// console.log(findMaxProfits([2, 4, 5, 67, 2]))

// array chucks [2,3,4,56,7,3] 3

function arraychuncks(arr, size) {

    let result = [];

    for (let i = 0; i < arr.length; i += size) {
        result.push(arr.slice(i, i + size))
    }
    return result
}

console.log(arraychuncks([2, 3, 3245, 35, 4, 4, 5546], 2));


// 2 pointer add 2 number retrun target

function pointer(arr, target) {
    // const arr = new Set(arrs);

    const pairs = []
    for (let i = 0; i < arr.length; i++) {
        for (let j = i + 1; j < arr.length; j++) {
            result = arr[i] + arr[j];
            if (result == target) {
                pairs.push([arr[i], arr[j]])
            }
        }
    }
    return pairs
}

//
function TwoPointer(arr, target) {
    arr.sort((a, b) => a - b); // Must sort first
    let left = 0;
    let right = arr.length - 1;
    let pairs = [];

    while (left < right) {
        const sum = arr[left] + arr[right];

        if (sum === target) {
            pairs.push([arr[left], arr[right]]);
            left++;
            right--;
        } else if (sum < target) {
            left++;
        } else {
            right--;
        }
    }

    return pairs;
}


//find the index
function TwoPointerHash(arr, target) {
    const newMapHash = {}
    for (let i = 0; i < arr.length; i++) {
        const complements = target - arr[i];
        if (complements in newMapHash && newMapHash[complements] !== i) {
            return [newMapHash[complements], i]
        }
        newMapHash[arr[i]] = i;
    }
    return []
}


// console.log(TwoPointer([2, 2, 4, 9, 3, 1, 26, 25], 4));
console.log(TwoPointerHash([2, 3, 1, 9, 3, 1, 26, 25], 10));
