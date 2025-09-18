/*

Why the constant are not taken into consideration ine time complexity ? 

*/

const isValidParanthesis = (str) => {
    const stack = []
    const matches = {
        "{": "}",
        "[": "]",
        "(": ")"
    }

    for (let char of str) {
        if (matches[char]) {
            stack.push(char)
        } else {
            const top = stack.pop()
            if (!top || matches[top] !== char) {
                return false;
            }
        }
    }
    return stack.length === 0
}

console.log(isValidParanthesis("()"))
console.log(isValidParanthesis("(){)"))

function reverseString(str) {
    const stack = [];

    for (let char of str) {
        stack.push(char)
    }

    let reverseStr = ''
    while (stack.length > 0) {
        reverseStr += stack.pop()
    }
    return reverseStr;
}

console.log(reverseString('Hello world'));

const text = "Hello  my name name name is hari and is huxn";

function wordCount(str) {
    let lowertext = str.toLowerCase();

    const wordMap = {}

    const arr = lowertext.split(" ");
    for (let word of arr) {
        if (word in wordMap) {
            wordMap[word] = wordMap[word] + 1
        } else {
            wordMap[word] = 1
        }
    }
    return wordMap
}

console.log(wordCount(text))

var isPalindrome = function (s) {
    const str = s.toLowerCase().replace(/,/g, "").replace(/:/g, "").replace(/\s+/g, "")
    const reverse = str.toLowerCase().split("").reverse().join("");
    console.log(reverse)
    console.log(str)
    return str === reverse;
};

console.log(isPalindrome("A man, a plan, a canal: Panama"))