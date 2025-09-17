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

